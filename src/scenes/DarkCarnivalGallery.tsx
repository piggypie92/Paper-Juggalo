import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, VolumeX, Sliders, ArrowRight, Eye, MessageCircle, BookOpen, Pause, Repeat, ChevronLeft, ChevronRight, ArrowUp, Axe, Sparkles } from 'lucide-react';
import type { RigRegistryMap } from '../assets/rigs/rigRegistry';
import mechanicsData from '../data/paperMarioMechanics.json';
import {
  PROTAGONIST_ROSTER,
  createFaygoProjectile,
  createInitialGalleryFieldObjects,
  getFollowingProtagonistId,
  getProtagonistSpec,
  resolveHatchetSwing,
  stepFaygoProjectile,
  type FaygoProjectileState,
  type GalleryFieldObject,
  type ProtagonistId,
} from '../utils/partySystem';
import type {
  CustomizationConfig,
  DialogueEntry,
  JokerCardId,
  JokerCardSpirit,
  PaperMarioMechanicsConfig,
  RigAnimationState,
} from '../types/game';
import {
  createInitialGalleryPhysicsState,
  resetGalleryAccumulator,
  stepGallerySimulation,
} from '../utils/galleryPhysics';
import { findNearestGalleryTarget } from '../utils/galleryProximity';
import {
  createTouchInputState,
  getTouchMovementVector,
  pressTouchControl,
  releaseAllTouchControls,
  releaseTouchControl,
  type TouchDirection,
} from '../utils/touchControls';
import { soundEngine } from '../utils/soundEngine';
import { PaperDollRig } from '../components/PaperDollRig';
import { JeckelBrothersTandem } from '../components/JeckelBrothersTandem';
import { StarPowerCardModal } from '../components/StarPowerCardModal';
import { CarnivalStageBackdrop } from '../components/CarnivalStageBackdrop';
import {
  BootPuntBurstVfx,
  CrateSplinterVfx,
  FaygoProjectileSprite,
  GalleryFieldProp,
  HatchetArcVfx,
  SodaSplashBurstVfx,
  type SprayDropVisual,
} from '../components/GalleryFieldProps';
import { CARNIVAL_ASSETS } from '../data/carnivalAssetManifest';

const mechanics = mechanicsData as PaperMarioMechanicsConfig;

interface DarkCarnivalGalleryProps {
  cards: JokerCardSpirit[];
  rigs: RigRegistryMap;
  config: CustomizationConfig;
  activeLeadId: ProtagonistId;
  discoveredCards: Set<JokerCardId>;
  inputBlocked: boolean;
  isPaused?: boolean;
  hideHud?: boolean;
  onOpenDialogue: (
    dialogueId: string,
    discoveredCardId?: JokerCardId,
    customEntry?: DialogueEntry
  ) => void;
  onSwitchLead: () => void;
  onSelectLead: (id: ProtagonistId) => void;
  onEnterMidwayStage: () => void;
  onOpenCustomization: () => void;
  onToggleMute: () => void;
  onOpenPause: () => void;
}

export const DarkCarnivalGallery: React.FC<DarkCarnivalGalleryProps> = ({
  cards,
  rigs,
  config,
  activeLeadId,
  discoveredCards,
  inputBlocked,
  isPaused = false,
  hideHud = false,
  onOpenDialogue,
  onSwitchLead,
  onSelectLead,
  onEnterMidwayStage,
  onOpenCustomization,
  onToggleMute,
  onOpenPause,
}) => {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const worldRef = useRef<HTMLDivElement | null>(null);
  const playerContainerRef = useRef<HTMLDivElement | null>(null);
  const playerSpriteRef = useRef<HTMLDivElement | null>(null);
  const playerShadowRef = useRef<HTMLDivElement | null>(null);
  const partnerContainerRef = useRef<HTMLDivElement | null>(null);

  // Fixed-timestep physics state kept in refs to avoid 60Hz React re-renders
  const physRef = useRef(createInitialGalleryPhysicsState());

  const keysRef = useRef<Set<string>>(new Set());
  const touchRef = useRef(createTouchInputState());
  const jumpQueuedRef = useRef(false);

  // Discrete React state updated only on meaningful transitions
  const [playerAnim, setPlayerAnim] = useState<RigAnimationState>('idle');
  const [playerFacing, setPlayerFacing] = useState<'left' | 'right'>('right');
  const [partnerAnim, setPartnerAnim] = useState<RigAnimationState>('idle');
  const [partnerFacing, setPartnerFacing] = useState<'left' | 'right'>('right');
  const [nearestCardId, setNearestCardId] = useState<JokerCardId | null>(cards[0]?.id ?? null);
  const [nearArchway, setNearArchway] = useState(false);
  const [inspectCard, setInspectCard] = useState<JokerCardSpirit | null>(null);

  // Bug Fables Overworld Field Obstacles, Projectiles & Action VFX
  const [fieldObjects, setFieldObjects] = useState<GalleryFieldObject[]>(() =>
    createInitialGalleryFieldObjects()
  );
  const fieldObjectsRef = useRef(fieldObjects);
  fieldObjectsRef.current = fieldObjects;

  const [nearbyFieldObjectId, setNearbyFieldObjectId] = useState<string | null>(null);
  const nearbyFieldObjectIdRef = useRef<string | null>(null);

  const [hatchetArc, setHatchetArc] = useState<{
    x: number;
    z: number;
    facing: 'left' | 'right';
  } | null>(null);
  const [bootPuntBurst, setBootPuntBurst] = useState<{
    id: number;
    x: number;
    z: number;
    dir: 1 | -1;
  } | null>(null);
  const [sodaSplash, setSodaSplash] = useState<{ id: number; x: number; z: number } | null>(null);
  const [crateSplinter, setCrateSplinter] = useState<{ id: number; x: number; z: number } | null>(null);
  const [renderedProjectiles, setRenderedProjectiles] = useState<
    Array<{
      id: number;
      x: number;
      y: number;
      z: number;
      dir: 1 | -1;
      rotationDeg: number;
      sprayDrops: SprayDropVisual[];
    }>
  >([]);
  const projectilesRef = useRef<FaygoProjectileState[]>([]);
  const nextProjIdRef = useRef(1);
  const galleryKickRef = useRef<{ offsetX: number; offsetY: number }>({ offsetX: 0, offsetY: 0 });

  const [fieldBanner, setFieldBanner] = useState<{ text: string; color: string } | null>(null);
  const fieldBannerTimerRef = useRef<number | null>(null);
  const actionAnimUntilRef = useRef<number>(0);
  const lastFieldActionAtRef = useRef<number>(0);

  const playerAnimRef = useRef<RigAnimationState>('idle');
  const partnerAnimRef = useRef<RigAnimationState>('idle');
  const nearestCardIdRef = useRef<JokerCardId | null>(cards[0]?.id ?? null);
  const nearArchwayRef = useRef(false);

  const presetSpeedMult = mechanics.presets[config.paperMarioPreset]?.walkSpeedMultiplier ?? 1;
  const speedMultRef = useRef(presetSpeedMult);
  speedMultRef.current = presetSpeedMult;

  const inputBlockedRef = useRef(inputBlocked || Boolean(inspectCard));
  inputBlockedRef.current = inputBlocked || Boolean(inspectCard);

  const isPausedRef = useRef(isPaused || Boolean(inspectCard));
  isPausedRef.current = isPaused || Boolean(inspectCard);

  const activeLead = useMemo(() => getProtagonistSpec(activeLeadId), [activeLeadId]);
  const followerId = useMemo(() => getFollowingProtagonistId(activeLeadId), [activeLeadId]);
  const activeLeadRef = useRef(activeLead);
  activeLeadRef.current = activeLead;

  const solvedFieldCount = useMemo(
    () => fieldObjects.filter((o) => o.activated).length,
    [fieldObjects]
  );

  const nearestCard = useMemo(
    () => cards.find((c) => c.id === nearestCardId) ?? null,
    [cards, nearestCardId]
  );

  const showFieldBanner = useCallback((text: string, color: string) => {
    setFieldBanner({ text, color });
    if (fieldBannerTimerRef.current !== null) {
      window.clearTimeout(fieldBannerTimerRef.current);
    }
    fieldBannerTimerRef.current = window.setTimeout(() => {
      setFieldBanner(null);
      fieldBannerTimerRef.current = null;
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (fieldBannerTimerRef.current !== null) {
        window.clearTimeout(fieldBannerTimerRef.current);
      }
    };
  }, []);

  const triggerFieldAbility = useCallback(() => {
    const now = performance.now();
    const lead = activeLeadRef.current;
    if (now - lastFieldActionAtRef.current < lead.fieldAbility.cooldownMs) return;
    lastFieldActionAtRef.current = now;
    actionAnimUntilRef.current = now + (lead.fieldAbility.kind === 'hatchet-swing' ? 400 : 580);

    playerAnimRef.current = 'attack';
    setPlayerAnim('attack');

    const p = physRef.current;

    if (lead.fieldAbility.kind === 'hatchet-swing') {
      // Violent J: Heavy Hammer-like Rusty Hatchet Swing
      setHatchetArc({ x: p.x, z: p.z, facing: p.facing });
      window.setTimeout(() => setHatchetArc(null), 320);

      const res = resolveHatchetSwing(
        p.x,
        p.facing,
        fieldObjectsRef.current,
        lead.fieldAbility.rangePx
      );

      if (res.outcome === 'smashed' && res.hitObjectId) {
        soundEngine.playHatchetSwing(true);
        const hitObj = fieldObjectsRef.current.find((o) => o.id === res.hitObjectId);
        if (hitObj) {
          const burstId = nextProjIdRef.current++;
          setCrateSplinter({ id: burstId, x: hitObj.x, z: hitObj.z });
          window.setTimeout(() => setCrateSplinter((cur) => (cur?.id === burstId ? null : cur)), 460);
        }
        galleryKickRef.current = { offsetX: (p.facing === 'right' ? 1 : -1) * 7, offsetY: 5 };
        setFieldObjects((prev) =>
          prev.map((obj) => (obj.id === res.hitObjectId ? { ...obj, activated: true } : obj))
        );
        showFieldBanner(res.feedbackText, '#fbbf24');
      } else if (res.outcome === 'wrong-ability') {
        soundEngine.playHatchetSwing(false);
        showFieldBanner(res.feedbackText, '#a3e635');
      } else {
        soundEngine.playHatchetSwing(false);
      }
      return;
    }

    // Shaggy 2 Dope: True Open-Bottle Boot Punt (drop open bottle -> boot contact at 155ms -> parabolic spray launch!)
    const launchFacing = p.facing;
    const dir: 1 | -1 = launchFacing === 'right' ? 1 : -1;
    const rangePx = lead.fieldAbility.rangePx;

    window.setTimeout(() => {
      const curP = physRef.current;
      soundEngine.playFaygoPunt(false);

      const bootBurstId = nextProjIdRef.current++;
      setBootPuntBurst({ id: bootBurstId, x: curP.x + dir * 38, z: curP.z + 52, dir });
      window.setTimeout(
        () => setBootPuntBurst((cur) => (cur?.id === bootBurstId ? null : cur)),
        330
      );
      galleryKickRef.current = { offsetX: -dir * 5, offsetY: -3 };

      const proj = createFaygoProjectile(
        nextProjIdRef.current++,
        curP.x,
        curP.z,
        launchFacing,
        rangePx
      );
      projectilesRef.current.push(proj);
      setRenderedProjectiles(
        projectilesRef.current.map((item) => ({
          id: item.id,
          x: item.x,
          y: item.y,
          z: item.z,
          dir: item.dir,
          rotationDeg: item.rotationDeg,
          sprayDrops: item.sprayDrops.map((d) => ({ ...d })),
        }))
      );
    }, 155);
  }, [showFieldBanner]);

  const triggerTalk = useCallback(() => {
    if (nearArchwayRef.current) {
      soundEngine.playDoorTransition();
      onEnterMidwayStage();
      return;
    }
    const card = cards.find((c) => c.id === nearestCardIdRef.current);
    if (card) {
      onOpenDialogue(`greet-${card.id}`, card.id);
    }
  }, [cards, onEnterMidwayStage, onOpenDialogue]);

  const triggerTattle = useCallback(() => {
    const card = cards.find((c) => c.id === nearestCardIdRef.current);
    if (!card) return;
    if (activeLeadId === 'partner-shaggy-2-dope') {
      onOpenDialogue(`shaggy-tattle-${card.id}`, card.id, {
        id: `shaggy-tattle-${card.id}`,
        label: `Shaggy Tattle: ${card.title}`,
        lines: [
          {
            speaker: 'Shaggy 2 Dope',
            speakerRole: 'partner',
            portraitRigId: 'partner-shaggy-2-dope',
            accentColor: '#a3e635',
            text: `Yo, that's Card #${card.order} — [color=${card.accentColor}]${card.title}[/color] (${card.releaseYear})! ${card.loreSummary}`,
          },
          {
            speaker: 'Shaggy 2 Dope',
            speakerRole: 'partner',
            portraitRigId: 'partner-shaggy-2-dope',
            accentColor: '#a3e635',
            text: `Drop [wave]${card.starPower.name}[/wave] (${card.starPower.cpCost} CP) on the Midway Stage: ${card.starPower.description}`,
          },
        ],
      });
      return;
    }
    onOpenDialogue(`tattle-${card.id}`, card.id);
  }, [activeLeadId, cards, onOpenDialogue]);

  const triggerInspect = useCallback(() => {
    const card = cards.find((c) => c.id === nearestCardIdRef.current);
    if (card) {
      setInspectCard(card);
    }
  }, [cards]);

  const handleTouchPress = useCallback((dir: TouchDirection) => {
    if (inputBlockedRef.current) return;
    touchRef.current = pressTouchControl(touchRef.current, dir);
  }, []);

  const handleTouchRelease = useCallback((dir: TouchDirection) => {
    touchRef.current = releaseTouchControl(touchRef.current, dir);
  }, []);

  const handleTouchJump = useCallback(() => {
    if (inputBlockedRef.current) return;
    jumpQueuedRef.current = true;
  }, []);

  // Unified keyboard listeners with focus-loss release
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (inputBlockedRef.current) return;

      const key = e.key.toLowerCase();
      if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown', 'w', 'a', 's', 'd'].includes(key)) {
        keysRef.current.add(key);
        if (key.startsWith('arrow')) e.preventDefault();
      } else if (e.code === 'Space') {
        e.preventDefault();
        if (!e.repeat) {
          jumpQueuedRef.current = true;
        }
      } else if (key === 'f' && !e.repeat) {
        e.preventDefault();
        triggerFieldAbility();
      } else if (key === 'e' && !e.repeat) {
        e.preventDefault();
        triggerTalk();
      } else if (key === 't' && !e.repeat) {
        e.preventDefault();
        triggerTattle();
      } else if (key === 'i' && !e.repeat) {
        e.preventDefault();
        triggerInspect();
      } else if ((key === 'q' || e.key === 'Tab') && !e.repeat) {
        e.preventDefault();
        onSwitchLead();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase());
    };

    const clearInputs = () => {
      keysRef.current.clear();
      touchRef.current = releaseAllTouchControls();
      jumpQueuedRef.current = false;
      resetGalleryAccumulator(physRef.current);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearInputs);
    document.addEventListener('visibilitychange', clearInputs);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearInputs);
      document.removeEventListener('visibilitychange', clearInputs);
    };
  }, [triggerFieldAbility, triggerTalk, triggerTattle, triggerInspect, onSwitchLead]);

  // Clear held keys & zero accumulator immediately whenever an overlay/pause opens
  useEffect(() => {
    if (inputBlocked || inspectCard || isPaused) {
      keysRef.current.clear();
      touchRef.current = releaseAllTouchControls();
      jumpQueuedRef.current = false;
      resetGalleryAccumulator(physRef.current);
    }
  }, [inputBlocked, inspectCard, isPaused]);

  // 60 FPS decoupled simulation loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const applyDomTransforms = () => {
      const p = physRef.current;
      const viewportW = viewportRef.current?.clientWidth || 1280;
      const maxCam = Math.max(0, mechanics.movement.galleryWidthPx - viewportW);
      const targetCam = Math.max(0, Math.min(maxCam, p.x - viewportW * 0.42));
      p.cameraX += (targetCam - p.cameraX) * 0.14;

      galleryKickRef.current.offsetX *= 0.78;
      galleryKickRef.current.offsetY *= 0.78;
      if (Math.abs(galleryKickRef.current.offsetX) < 0.25) galleryKickRef.current.offsetX = 0;
      if (Math.abs(galleryKickRef.current.offsetY) < 0.25) galleryKickRef.current.offsetY = 0;

      if (worldRef.current) {
        worldRef.current.style.transform = `translate3d(${Math.round(-p.cameraX + galleryKickRef.current.offsetX)}px, ${Math.round(galleryKickRef.current.offsetY)}px, 0)`;
      }

      if (playerContainerRef.current) {
        const playerZIndex = 40 + Math.round(p.z + 70);
        playerContainerRef.current.style.transform = `translate3d(${Math.round(p.x - 56)}px, ${Math.round(p.z)}px, 0)`;
        playerContainerRef.current.style.zIndex = String(playerZIndex);
      }

      if (playerSpriteRef.current) {
        playerSpriteRef.current.style.transform = `translate3d(0, ${-Math.round(p.y)}px, 0)`;
      }

      if (playerShadowRef.current) {
        const shadowScale = Math.max(0.45, 1 - p.y / 210);
        playerShadowRef.current.style.transform = `scale(${shadowScale.toFixed(3)})`;
        playerShadowRef.current.style.opacity = String(Math.max(0.28, 0.72 * shadowScale));
      }

      if (partnerContainerRef.current) {
        const partnerZIndex = 40 + Math.round(p.partnerZ + 70);
        partnerContainerRef.current.style.transform = `translate3d(${Math.round(p.partnerX - 56)}px, ${Math.round(p.partnerZ)}px, 0)`;
        partnerContainerRef.current.style.zIndex = String(partnerZIndex);
      }
    };

    // Initial placement
    applyDomTransforms();

    const step = (now: number) => {
      const rawDtSec = Math.max(0, (now - lastTime) / 1000);
      lastTime = now;

      if (isPausedRef.current || document.hidden) {
        resetGalleryAccumulator(physRef.current);
        rafId = window.requestAnimationFrame(step);
        return;
      }

      const p = physRef.current;
      const keys = keysRef.current;
      const touchVec = getTouchMovementVector(touchRef.current);

      let moveX = touchVec.moveX;
      let moveZ = touchVec.moveZ;

      if (!inputBlockedRef.current) {
        if (keys.has('a') || keys.has('arrowleft')) moveX -= 1;
        if (keys.has('d') || keys.has('arrowright')) moveX += 1;
        if (keys.has('w') || keys.has('arrowup')) moveZ -= 1;
        if (keys.has('s') || keys.has('arrowdown')) moveZ += 1;
      } else {
        moveX = 0;
        moveZ = 0;
      }
      moveX = Math.max(-1, Math.min(1, moveX));
      moveZ = Math.max(-1, Math.min(1, moveZ));

      const jumpPressed = jumpQueuedRef.current;
      const events = stepGallerySimulation(
        p,
        rawDtSec,
        {
          moveX,
          moveZ,
          jumpPressed,
          speedMultiplier: speedMultRef.current,
        },
        mechanics.movement
      );
      if (events.substepsExecuted > 0) {
        jumpQueuedRef.current = false;
      }

      if (events.flippedFacing) {
        setPlayerFacing(p.facing);
        soundEngine.playPaperFlip();
      }
      if (events.jumped) {
        soundEngine.playJump();
      }
      if (events.partnerFlippedFacing) {
        setPartnerFacing(p.partnerFacing);
      }

      // Step any active Shaggy Faygo Punt projectiles
      if (projectilesRef.current.length > 0) {
        const clampedStepDt = Math.min(rawDtSec, 0.05);
        for (const proj of projectilesRef.current) {
          const hitRes = stepFaygoProjectile(proj, clampedStepDt, fieldObjectsRef.current);
          if (hitRes.outcome === 'activated-switch' && hitRes.hitObjectId) {
            soundEngine.playFaygoPunt(true);
            const splashId = nextProjIdRef.current++;
            setSodaSplash({ id: splashId, x: proj.x, z: proj.z + proj.y });
            window.setTimeout(
              () => setSodaSplash((cur) => (cur?.id === splashId ? null : cur)),
              480
            );
            galleryKickRef.current = { offsetX: proj.dir * 5, offsetY: -4 };
            setFieldObjects((prev) =>
              prev.map((obj) =>
                obj.id === hitRes.hitObjectId ? { ...obj, activated: true } : obj
              )
            );
            if (hitRes.feedbackText) showFieldBanner(hitRes.feedbackText, '#4ade80');
          } else if (hitRes.outcome === 'wrong-ability' && hitRes.feedbackText) {
            soundEngine.playGuardBlock();
            const splashId = nextProjIdRef.current++;
            setSodaSplash({ id: splashId, x: proj.x, z: proj.z + proj.y + 12 });
            window.setTimeout(
              () => setSodaSplash((cur) => (cur?.id === splashId ? null : cur)),
              480
            );
            showFieldBanner(hitRes.feedbackText, '#f87171');
          }
        }
        projectilesRef.current = projectilesRef.current.filter((item) => item.active);
        setRenderedProjectiles(
          projectilesRef.current.map((item) => ({
            id: item.id,
            x: item.x,
            y: item.y,
            z: item.z,
            dir: item.dir,
            rotationDeg: item.rotationDeg,
            sprayDrops: item.sprayDrops.map((d) => ({ ...d })),
          }))
        );
      }

      // Update discrete animation state only when changed (preserve brief attack swing/punt)
      const inFieldAttack = now < actionAnimUntilRef.current;
      const nextPlayerAnim: RigAnimationState = inFieldAttack
        ? 'attack'
        : p.y > 2
          ? 'jump'
          : events.isMoving
            ? 'walk'
            : 'idle';
      if (nextPlayerAnim !== playerAnimRef.current) {
        playerAnimRef.current = nextPlayerAnim;
        setPlayerAnim(nextPlayerAnim);
      }

      const nextPartnerAnim: RigAnimationState = events.partnerWalking ? 'walk' : 'idle';
      if (nextPartnerAnim !== partnerAnimRef.current) {
        partnerAnimRef.current = nextPartnerAnim;
        setPartnerAnim(nextPartnerAnim);
      }

      // Proximity checks for 7 Joker's Card shrines, Midway Stage archway & Field Obstacles
      const prox = findNearestGalleryTarget(
        p.x,
        cards,
        mechanics.movement.archwayX,
        mechanics.movement.interactRadiusPx
      );
      const nextCardId = prox.nearestCard?.id ?? null;
      if (nextCardId !== nearestCardIdRef.current) {
        nearestCardIdRef.current = nextCardId;
        setNearestCardId(nextCardId);
      }
      if (prox.nearArchway !== nearArchwayRef.current) {
        nearArchwayRef.current = prox.nearArchway;
        setNearArchway(prox.nearArchway);
      }

      let closestFieldId: string | null = null;
      let closestFieldDist = 230;
      for (const obj of fieldObjectsRef.current) {
        if (obj.activated) continue;
        const dist = Math.abs(obj.x - p.x);
        if (dist < closestFieldDist) {
          closestFieldDist = dist;
          closestFieldId = obj.id;
        }
      }
      if (closestFieldId !== nearbyFieldObjectIdRef.current) {
        nearbyFieldObjectIdRef.current = closestFieldId;
        setNearbyFieldObjectId(closestFieldId);
      }

      applyDomTransforms();
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [cards, showFieldBanner]);

  const leadRig = rigs[activeLeadId] ?? rigs['partner-violent-j'];
  const followerRig = rigs[followerId] ?? rigs['partner-shaggy-2-dope'];

  return (
    <div
      ref={viewportRef}
      className="relative w-screen h-screen overflow-hidden bg-[#100a1a] select-none"
      data-testid="gallery-scene"
    >
      {/* === TOP GAME HUD (Compact Corner Clusters — >85% Clear Playfield) === */}
      {!hideHud && (
      <div className="fixed inset-x-0 top-0 z-40 p-4 flex items-start justify-between pointer-events-none">
        {/* Top-Left: Room Plaque & Discovery Progress */}
        <div className="pointer-events-auto paper-card-panel rounded-lg px-4 py-2.5 bg-[#191128]/95 flex items-center gap-4">
          <div>
            <p className="text-[11px] font-bold tracking-wider uppercase text-amber-400">
              Room 1 · The Dark Carnival Gallery
            </p>
            <div className="flex items-baseline gap-2.5">
              <span className="font-display font-extrabold text-xl text-stone-100 font-mono-num">
                {discoveredCards.size} / {cards.length}
              </span>
              <span className="text-xs font-medium text-stone-400">
                Spirits · Secrets {solvedFieldCount}/{fieldObjects.length}
              </span>
            </div>
          </div>

          {/* 7 Mini Spirit Sockets */}
          <div className="hidden sm:flex items-center gap-1.5 pl-3 border-l border-stone-800">
            {cards.map((card) => {
              const found = discoveredCards.has(card.id);
              return (
                <button
                  key={card.id}
                  type="button"
                  title={`${card.order}. ${card.title}${found ? ' (Discovered)' : ''}`}
                  aria-label={`Inspect ${card.title}`}
                  onClick={() => setInspectCard(card)}
                  className="w-6 h-7 rounded-sm border-2 border-stone-950 transition-transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center text-[10px] font-mono-num font-bold"
                  style={{
                    backgroundColor: found ? card.accentColor : '#241a35',
                    color: found ? '#09090b' : '#78716c',
                  }}
                >
                  {card.order}
                </button>
              );
            })}
          </div>
        </div>

        {/* Top-Right: Bug Fables Party Lead Selector & Utility Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          <div
            className="paper-card-panel rounded-lg p-1 bg-[#191128]/95 flex items-center gap-1"
            role="group"
            aria-label="Active Lead Protagonist"
            data-testid="party-lead-switcher"
          >
            {PROTAGONIST_ROSTER.map((hero) => {
              const isLead = hero.id === activeLeadId;
              return (
                <button
                  key={hero.id}
                  type="button"
                  onClick={(e) => {
                    e.currentTarget.blur();
                    onSelectLead(hero.id);
                  }}
                  aria-pressed={isLead}
                  aria-label={`Lead as ${hero.name} (${hero.fieldAbility.name})`}
                  className={`px-2.5 py-1 rounded-md font-display font-bold text-xs flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isLead
                      ? 'bg-amber-400 text-stone-950 border-2 border-stone-950'
                      : 'text-stone-300 hover:text-stone-100 hover:bg-stone-800/70'
                  }`}
                >
                  {hero.fieldAbility.kind === 'hatchet-swing' ? (
                    <Axe className="w-3.5 h-3.5" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                  <span>{hero.shortName}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={(e) => {
                e.currentTarget.blur();
                onSwitchLead();
              }}
              aria-label={`Switch active lead (current: ${activeLead.name})`}
              title="Switch Lead Protagonist [Q]"
              className="px-1.5 py-1 rounded text-[11px] font-mono-num font-bold text-stone-400 hover:text-amber-300 cursor-pointer"
            >
              [Q]
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.currentTarget.blur();
              soundEngine.playDoorTransition();
              onEnterMidwayStage();
            }}
            className="paper-btn px-3.5 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-stone-50 font-display font-bold text-xs md:text-sm flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Midway Stage</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.currentTarget.blur();
              onOpenCustomization();
            }}
            aria-label="Open Customization Studio"
            className="paper-btn px-3 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 font-display font-bold text-xs md:text-sm flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sliders className="w-4 h-4" />
            <span className="hidden sm:inline">Customize [C]</span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleMute();
            }}
            aria-label={config.sfxEnabled ? 'Mute sound effects' : 'Unmute sound effects'}
            className="paper-btn w-9 h-9 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-200 flex items-center justify-center cursor-pointer"
          >
            {config.sfxEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onOpenPause();
            }}
            aria-label="Pause game"
            className="paper-btn w-9 h-9 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-200 flex items-center justify-center cursor-pointer"
          >
            <Pause className="w-4 h-4" />
          </button>
        </div>
      </div>
      )}

      {/* === 2.5D SCROLLING HALLWAY WORLD === */}
      <div
        ref={worldRef}
        className="absolute inset-y-0 left-0 will-change-transform"
        style={{ width: mechanics.movement.galleryWidthPx }}
      >
        {/* Back Wall & Atmospheric Dark Carnival Horizon */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[56%] z-0 overflow-hidden">
          <CarnivalStageBackdrop variant="gallery" />
        </div>

        {/* Floor: 2.5D Checkered Dark Marble Hallway with Dithered Print Grain */}
        <div
          className="absolute inset-x-0 top-[56%] bottom-0"
          style={{
            backgroundColor: '#171123',
            backgroundImage:
              'linear-gradient(45deg, #231936 25%, transparent 25%), linear-gradient(-45deg, #231936 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #231936 75%), linear-gradient(-45deg, transparent 75%, #231936 75%)',
            backgroundSize: '64px 44px',
            backgroundPosition: '0 0, 0 22px, 32px -22px, -32px 0',
          }}
        >
          {/* Subtle CC0 Dither Floor Grain */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
            style={{
              backgroundImage: `url(${CARNIVAL_ASSETS.overlays.dither1})`,
              backgroundRepeat: 'repeat',
              backgroundSize: '96px 96px',
            }}
          />
          {/* Crimson Velvet Runner Down Center of Hallway */}
          <div className="absolute inset-x-0 top-[24%] h-[42%] bg-gradient-to-b from-[#4f0d17] via-[#7f1d1d] to-[#4f0d17] border-y-4 border-amber-400/75 shadow-[inset_0_0_24px_rgba(0,0,0,0.55)] opacity-95" />
        </div>

        {/* === THE 7 FIRST DECK JOKER'S CARD SHRINE PEDESTALS === */}
        {cards.map((card) => {
          const isNearest = nearestCardId === card.id;
          const isDiscovered = discoveredCards.has(card.id);

          return (
            <div
              key={card.id}
              className="absolute top-[11%]"
              style={{
                left: card.pedestalX - 96,
                width: 192,
                zIndex: 25,
              }}
            >
              {/* Wrought-Iron Gothic Shrine Arch Frame Behind Pedestal */}
              <svg
                aria-hidden="true"
                viewBox="0 0 192 220"
                className="pointer-events-none absolute -top-2 left-0 w-48 h-[220px] opacity-85"
              >
                <path
                  d="M22 216 L22 72 Q22 18 96 10 Q170 18 170 72 L170 216"
                  fill="rgba(10,6,18,0.48)"
                  stroke="#09090b"
                  strokeWidth="8"
                />
                <path
                  d="M22 216 L22 72 Q22 18 96 10 Q170 18 170 72 L170 216"
                  fill="none"
                  stroke={isNearest ? card.accentColor : '#57466b'}
                  strokeWidth="2.5"
                  strokeOpacity={isNearest ? 0.9 : 0.6}
                />
                {/* Gothic finial spikes */}
                <path d="M96 2 L92 14 L100 14 Z" fill={card.accentColor} stroke="#09090b" strokeWidth="1.5" />
                <circle cx="22" cy="72" r="4" fill="#fbbf24" stroke="#09090b" strokeWidth="1.5" />
                <circle cx="170" cy="72" r="4" fill="#fbbf24" stroke="#09090b" strokeWidth="1.5" />
              </svg>

              {/* Overhead Golden Spotlight Cone */}
              <div
                className="pointer-events-none mx-auto w-44 h-[330px] -mb-[300px] transition-opacity duration-200"
                style={{
                  clipPath: 'polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)',
                  background: `linear-gradient(180deg, ${card.accentColor}44 0%, ${card.secondaryColor}18 60%, transparent 100%)`,
                  opacity: isNearest ? 0.95 : 0.48,
                }}
              />

              {/* Debug Hitbox Ring if toggled in Studio */}
              {config.showDebugHitboxes && (
                <div
                  className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 rounded-full border-2 border-dashed border-amber-400/80"
                  style={{
                    width: mechanics.movement.interactRadiusPx * 2,
                    height: 60,
                  }}
                />
              )}

              {/* Floating Spirit Rig(s) — Live Cross-Brother Juggling Tandem for Jeckel Brothers! */}
              <div className="relative h-[168px] flex items-end justify-center gap-0 overflow-visible">
                {card.isDualSpirit &&
                rigs[card.spiritRigIds[0]] &&
                rigs[card.spiritRigIds[1]] ? (
                  <JeckelBrothersTandem
                    jakeRig={rigs[card.spiritRigIds[0]]}
                    jackRig={rigs[card.spiritRigIds[1]]}
                    width={216}
                    height={140}
                    animation="float"
                    animationDelayMs={card.order * 180}
                    strokeWidthOverride={config.rigVisualOverrides.strokeWidth}
                    stickerBorderOverride={config.rigVisualOverrides.stickerBorderWidth}
                    flipDurationMs={config.rigVisualOverrides.flipDurationMs}
                  />
                ) : (
                  card.spiritRigIds.map((rigId, idx) => {
                    const rig = rigs[rigId];
                    if (!rig) return null;
                    return (
                      <div key={rigId}>
                        <PaperDollRig
                          rig={rig}
                          animation="float"
                          width={122}
                          height={144}
                          animationDelayMs={card.order * 180 + idx * 460}
                          strokeWidthOverride={config.rigVisualOverrides.strokeWidth}
                          stickerBorderOverride={config.rigVisualOverrides.stickerBorderWidth}
                          flipDurationMs={config.rigVisualOverrides.flipDurationMs}
                        />
                      </div>
                    );
                  })
                )}
              </div>

              {/* Stone & Gold Pedestal Base */}
              <div className="mx-auto w-36 mt-1">
                <div
                  className="h-3 rounded-t border-[2.5px] border-stone-950"
                  style={{ backgroundColor: card.accentColor }}
                />
                <div className="bg-[#241b35] border-x-[2.5px] border-b-[3px] border-stone-950 px-2 py-2.5 text-center shadow-[0_6px_0_rgba(9,9,11,0.75)]">
                  <div className="font-mono-num text-[10px] font-bold text-stone-400">
                    CARD #{card.order} · {card.releaseYear}
                  </div>
                  <div className="font-display font-extrabold text-xs text-stone-100 leading-tight mt-0.5">
                    {card.title}
                  </div>
                  <div
                    className="mt-1 text-[10px] font-semibold"
                    style={{ color: isDiscovered ? '#4ade80' : '#a8a29e' }}
                  >
                    {isDiscovered ? 'Discovered' : 'Unvisited'}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* === FAR-RIGHT MIDWAY STAGE ARCHWAY (x = 2490) === */}
        <div
          className="absolute top-[18%] flex flex-col items-center"
          style={{ left: mechanics.movement.archwayX - 110, width: 220, zIndex: 28 }}
        >
          {/* Neon-Gold Marquee Sign with Lit Carnival Bulbs */}
          <div className="paper-card-panel px-4 py-2 rounded-lg bg-[#7f1d1d] border-amber-400 text-center mb-2 relative">
            <div className="pointer-events-none flex items-center justify-between gap-2 mb-1 px-0.5">
              {Array.from({ length: 7 }).map((_, i) => (
                <span
                  key={i}
                  className="pm-marquee-bulb w-2 h-2 rounded-full bg-amber-300 shadow-[0_0_6px_#fde047]"
                />
              ))}
            </div>
            <p className="font-marquee text-[11px] text-amber-300 tracking-wide leading-tight">
              MIDWAY STAGE
            </p>
            <p className="text-[10px] font-semibold text-stone-200 mt-0.5">
              Room 2 · Combat Practice
            </p>
          </div>

          {/* Arched Red Velvet Curtain Doorway */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playDoorTransition();
              onEnterMidwayStage();
            }}
            aria-label="Enter Midway Battle Stage"
            className={`relative w-44 h-56 rounded-t-full border-4 border-stone-950 bg-[#07040c] overflow-hidden shadow-2xl transition-transform cursor-pointer ${
              nearArchway ? 'scale-[1.03] ring-4 ring-amber-400' : ''
            }`}
          >
            {/* Left & Right Velvet Drapes */}
            <div className="absolute inset-y-0 left-0 w-11 bg-gradient-to-r from-[#7f1d1d] to-[#991b1b] border-r-2 border-stone-950" />
            <div className="absolute inset-y-0 right-0 w-11 bg-gradient-to-l from-[#7f1d1d] to-[#991b1b] border-l-2 border-stone-950" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <span className="font-marquee text-sm text-amber-300 paper-text-stroke">
                ENTER
              </span>
              <span className="mt-1.5 text-xs font-bold text-stone-200">Press [E]</span>
            </div>
          </button>
        </div>

        {/* === BUG FABLES OVERWORLD FIELD OBSTACLES (CRATES FOR J · GONGS FOR SHAGGY) === */}
        {fieldObjects.map((obj) => (
          <GalleryFieldProp
            key={obj.id}
            obj={obj}
            isNearby={nearbyFieldObjectId === obj.id}
          />
        ))}

        {/* === FIELD ABILITY VFX (HATCHET SWING ARC, BOOT PUNT, SPLASHES & OPEN FAYGO BOTTLES) === */}
        {hatchetArc && (
          <HatchetArcVfx x={hatchetArc.x} z={hatchetArc.z} facing={hatchetArc.facing} />
        )}
        {crateSplinter && <CrateSplinterVfx x={crateSplinter.x} z={crateSplinter.z} />}
        {bootPuntBurst && (
          <BootPuntBurstVfx
            x={bootPuntBurst.x}
            y={bootPuntBurst.z}
            dir={bootPuntBurst.dir}
            mode="gallery"
          />
        )}
        {sodaSplash && <SodaSplashBurstVfx x={sodaSplash.x} y={sodaSplash.z} mode="gallery" />}
        {renderedProjectiles.map((proj) => (
          <FaygoProjectileSprite
            key={proj.id}
            x={proj.x}
            y={proj.y}
            z={proj.z}
            dir={proj.dir}
            rotationDeg={proj.rotationDeg}
            sprayDrops={proj.sprayDrops}
          />
        ))}

        {/* === FOLLOWING CO-PROTAGONIST (Time-Indexed Trail Actor) === */}
        <div
          ref={partnerContainerRef}
          data-follower-hero={followerId}
          className="absolute top-[55%] left-0 pointer-events-none will-change-transform"
        >
          {/* Ground Shadow */}
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-16 h-4 rounded-full bg-black/60" />
          {followerRig && (
            <PaperDollRig
              rig={followerRig}
              facing={partnerFacing}
              animation={partnerAnim}
              width={112}
              height={132}
              strokeWidthOverride={config.rigVisualOverrides.strokeWidth}
              stickerBorderOverride={config.rigVisualOverrides.stickerBorderWidth}
              flipDurationMs={config.rigVisualOverrides.flipDurationMs}
            />
          )}
        </div>

        {/* === ACTIVE LEAD PROTAGONIST (VIOLENT J OR SHAGGY 2 DOPE) === */}
        <div
          ref={playerContainerRef}
          data-lead-hero={activeLeadId}
          className="absolute top-[55%] left-0 pointer-events-none will-change-transform"
        >
          {/* Dynamic Jump-Scaled Ground Shadow */}
          <div
            ref={playerShadowRef}
            className="absolute bottom-1 left-1/2 -translate-x-1/2 w-16 h-4 rounded-full bg-black/70"
          />
          <div ref={playerSpriteRef} className="will-change-transform">
            {leadRig && (
              <PaperDollRig
                rig={leadRig}
                facing={playerFacing}
                animation={playerAnim}
                width={114}
                height={134}
                strokeWidthOverride={config.rigVisualOverrides.strokeWidth}
                stickerBorderOverride={config.rigVisualOverrides.stickerBorderWidth}
                flipDurationMs={config.rigVisualOverrides.flipDurationMs}
                hidePartIds={
                  activeLeadId === 'partner-shaggy-2-dope' && renderedProjectiles.length > 0
                    ? ['frontProp']
                    : undefined
                }
              />
            )}
          </div>
        </div>
      </div>

      {/* === FIELD ABILITY FEEDBACK BANNER === */}
      {fieldBanner && !hideHud && (
        <div
          role="status"
          data-testid="field-ability-banner"
          className="pointer-events-none fixed inset-x-0 top-20 z-40 flex justify-center px-4"
        >
          <div
            className="paper-card-panel rounded-lg px-4 py-2 bg-[#160e24]/95 font-display font-extrabold text-sm tracking-wide shadow-lg"
            style={{ color: fieldBanner.color }}
          >
            {fieldBanner.text}
          </div>
        </div>
      )}

      {/* === CONTEXTUAL INTERACTION & FIELD ABILITY DOCK (Bottom Center) === */}
      {!inputBlocked && !inspectCard && (
        <div className="fixed inset-x-0 bottom-4 z-40 flex flex-col items-center gap-2 px-4 pointer-events-none">
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2.5">
            {/* Active Lead Signature Field Action ([F]) */}
            <button
              type="button"
              onClick={(e) => {
                e.currentTarget.blur();
                triggerFieldAbility();
              }}
              data-testid="gallery-field-action-btn"
              title={activeLead.fieldAbility.roleHint}
              className="paper-btn px-3.5 py-2 rounded-xl font-display font-extrabold text-xs sm:text-sm flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              style={{
                backgroundColor: activeLead.fieldAbility.accentColor,
                color: activeLead.fieldAbility.kind === 'faygo-punt' ? '#09090b' : '#fafaf9',
              }}
            >
              {activeLead.fieldAbility.kind === 'hatchet-swing' ? (
                <Axe className="w-4 h-4" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              <span>
                {activeLead.shortName}: {activeLead.fieldAbility.name} [F]
              </span>
            </button>

            {nearArchway ? (
              <div className="paper-card-panel rounded-xl px-4 py-2 bg-[#1b112b]/95 flex items-center gap-3">
                <span className="font-display font-bold text-sm text-amber-300">
                  Midway Battle Stage Archway
                </span>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playDoorTransition();
                    onEnterMidwayStage();
                  }}
                  className="paper-btn px-3.5 py-1.5 rounded-md bg-red-600 hover:bg-red-500 text-stone-50 font-display font-bold text-xs whitespace-nowrap cursor-pointer"
                >
                  Enter Stage [E]
                </button>
              </div>
            ) : nearestCard ? (
              <div className="paper-card-panel rounded-xl px-4 py-2 bg-[#1b112b]/95 flex flex-wrap items-center justify-center gap-2">
                <span className="font-display font-bold text-sm text-stone-100 pr-2 border-r border-stone-700">
                  #{nearestCard.order} {nearestCard.title}
                </span>
                <button
                  type="button"
                  onClick={triggerTalk}
                  className="paper-btn px-3 py-1.5 rounded-md bg-amber-400 hover:bg-amber-300 text-stone-950 font-display font-bold text-xs flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Talk [E]</span>
                </button>
                <button
                  type="button"
                  onClick={triggerTattle}
                  className="paper-btn px-3 py-1.5 rounded-md bg-purple-600 hover:bg-purple-50 text-stone-50 hover:text-stone-950 font-display font-bold text-xs flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{activeLead.shortName} Tattle [T]</span>
                </button>
                <button
                  type="button"
                  onClick={triggerInspect}
                  className="paper-btn px-3 py-1.5 rounded-md bg-stone-800 hover:bg-stone-700 text-stone-100 font-display font-bold text-xs flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect Card [I]</span>
                </button>
              </div>
            ) : null}
          </div>

          {/* Responsive Touch / Pointer Movement & Action Controls (>= 44px targets, mobile/compact viewports) */}
          <div
            data-testid="gallery-touch-controls"
            className="w-full flex md:hidden items-center justify-between gap-3 pt-1 pb-[env(safe-area-inset-bottom)] pointer-events-none"
          >
            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                aria-label="Move Left"
                onPointerDown={() => handleTouchPress('left')}
                onPointerUp={() => handleTouchRelease('left')}
                onPointerCancel={() => handleTouchRelease('left')}
                onPointerLeave={() => handleTouchRelease('left')}
                className="paper-btn min-w-[48px] min-h-[48px] rounded-xl bg-[#1b112b]/95 text-stone-100 flex items-center justify-center touch-none select-none cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                aria-label="Move Right"
                onPointerDown={() => handleTouchPress('right')}
                onPointerUp={() => handleTouchRelease('right')}
                onPointerCancel={() => handleTouchRelease('right')}
                onPointerLeave={() => handleTouchRelease('right')}
                className="paper-btn min-w-[48px] min-h-[48px] rounded-xl bg-[#1b112b]/95 text-stone-100 flex items-center justify-center touch-none select-none cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                aria-label="Switch Lead"
                onClick={onSwitchLead}
                className="paper-btn min-w-[48px] min-h-[48px] px-3 rounded-xl bg-purple-700 text-stone-50 font-display font-bold text-xs flex items-center justify-center touch-none cursor-pointer"
              >
                <Repeat className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Use Field Ability"
                onClick={triggerFieldAbility}
                className="paper-btn min-w-[48px] min-h-[48px] px-3 rounded-xl bg-red-600 text-stone-50 font-display font-bold text-xs flex items-center justify-center touch-none cursor-pointer"
              >
                {activeLead.fieldAbility.kind === 'hatchet-swing' ? (
                  <Axe className="w-5 h-5" />
                ) : (
                  <Sparkles className="w-5 h-5" />
                )}
              </button>
              <button
                type="button"
                aria-label="Jump"
                onPointerDown={handleTouchJump}
                className="paper-btn min-w-[52px] min-h-[48px] px-3 rounded-xl bg-amber-400 text-stone-950 font-display font-extrabold text-xs flex items-center justify-center gap-1 touch-none cursor-pointer"
              >
                <ArrowUp className="w-5 h-5" />
                <span>Jump</span>
              </button>
            </div>
          </div>

          {/* Quiet Flat Bottom Control Hint */}
          <div className="hidden md:block text-xs font-medium text-stone-300/80 tracking-wide">
            WASD / Arrows Move · Space Jump · F {activeLead.fieldAbility.name} · Q/Tab Switch Lead · E Talk · T {activeLead.shortName} Tattle · I Inspect
          </div>
        </div>
      )}

      {/* === CARD INSPECTOR MODAL === */}
      {inspectCard && (
        <StarPowerCardModal
          card={inspectCard}
          rigs={rigs}
          visualOverrides={config.rigVisualOverrides}
          onClose={() => setInspectCard(null)}
        />
      )}
    </div>
  );
};
