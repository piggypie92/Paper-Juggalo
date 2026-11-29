import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, VolumeX, Sliders, ArrowRight, Eye, MessageCircle, BookOpen, Pause } from 'lucide-react';
import type { RigRegistryMap } from '../assets/rigs/rigRegistry';
import mechanicsData from '../data/paperMarioMechanics.json';
import type {
  CustomizationConfig,
  JokerCardId,
  JokerCardSpirit,
  PaperMarioMechanicsConfig,
  RigAnimationState,
} from '../types/game';
import { findNearestGalleryTarget } from '../utils/galleryProximity';
import { soundEngine } from '../utils/soundEngine';
import { PaperDollRig } from '../components/PaperDollRig';
import { JeckelBrothersTandem } from '../components/JeckelBrothersTandem';
import { StarPowerCardModal } from '../components/StarPowerCardModal';
import { CarnivalStageBackdrop } from '../components/CarnivalStageBackdrop';
import { CARNIVAL_ASSETS } from '../data/carnivalAssetManifest';

const mechanics = mechanicsData as PaperMarioMechanicsConfig;

interface DarkCarnivalGalleryProps {
  cards: JokerCardSpirit[];
  rigs: RigRegistryMap;
  config: CustomizationConfig;
  discoveredCards: Set<JokerCardId>;
  inputBlocked: boolean;
  hideHud?: boolean;
  onOpenDialogue: (dialogueId: string, discoveredCardId?: JokerCardId) => void;
  onEnterMidwayStage: () => void;
  onOpenCustomization: () => void;
  onToggleMute: () => void;
  onOpenPause: () => void;
}

interface BreadcrumbSample {
  x: number;
  z: number;
  facing: 'left' | 'right';
}

export const DarkCarnivalGallery: React.FC<DarkCarnivalGalleryProps> = ({
  cards,
  rigs,
  config,
  discoveredCards,
  inputBlocked,
  hideHud = false,
  onOpenDialogue,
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

  // Physics state kept in refs to avoid 60Hz React re-renders
  const physRef = useRef({
    x: 210,
    z: 18,
    y: 0,
    vy: 0,
    facing: 'right' as 'left' | 'right',
    partnerX: 126,
    partnerZ: 12,
    partnerFacing: 'right' as 'left' | 'right',
    cameraX: 0,
    breadcrumbs: [] as BreadcrumbSample[],
  });

  const keysRef = useRef<Set<string>>(new Set());
  const jumpQueuedRef = useRef(false);

  // Discrete React state updated only on meaningful transitions
  const [playerAnim, setPlayerAnim] = useState<RigAnimationState>('idle');
  const [playerFacing, setPlayerFacing] = useState<'left' | 'right'>('right');
  const [partnerAnim, setPartnerAnim] = useState<RigAnimationState>('idle');
  const [partnerFacing, setPartnerFacing] = useState<'left' | 'right'>('right');
  const [nearestCardId, setNearestCardId] = useState<JokerCardId | null>(cards[0]?.id ?? null);
  const [nearArchway, setNearArchway] = useState(false);
  const [inspectCard, setInspectCard] = useState<JokerCardSpirit | null>(null);

  const playerAnimRef = useRef<RigAnimationState>('idle');
  const partnerAnimRef = useRef<RigAnimationState>('idle');
  const nearestCardIdRef = useRef<JokerCardId | null>(cards[0]?.id ?? null);
  const nearArchwayRef = useRef(false);

  const presetSpeedMult = mechanics.presets[config.paperMarioPreset]?.walkSpeedMultiplier ?? 1;
  const speedMultRef = useRef(presetSpeedMult);
  speedMultRef.current = presetSpeedMult;

  const inputBlockedRef = useRef(inputBlocked || Boolean(inspectCard));
  inputBlockedRef.current = inputBlocked || Boolean(inspectCard);

  const nearestCard = useMemo(
    () => cards.find((c) => c.id === nearestCardId) ?? null,
    [cards, nearestCardId]
  );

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
    if (card) {
      onOpenDialogue(`tattle-${card.id}`, card.id);
    }
  }, [cards, onOpenDialogue]);

  const triggerInspect = useCallback(() => {
    const card = cards.find((c) => c.id === nearestCardIdRef.current);
    if (card) {
      setInspectCard(card);
    }
  }, [cards]);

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
      } else if (key === 'e' && !e.repeat) {
        e.preventDefault();
        triggerTalk();
      } else if (key === 't' && !e.repeat) {
        e.preventDefault();
        triggerTattle();
      } else if (key === 'i' && !e.repeat) {
        e.preventDefault();
        triggerInspect();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase());
    };

    const clearKeys = () => {
      keysRef.current.clear();
      jumpQueuedRef.current = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearKeys);
    document.addEventListener('visibilitychange', clearKeys);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearKeys);
      document.removeEventListener('visibilitychange', clearKeys);
    };
  }, [triggerTalk, triggerTattle, triggerInspect]);

  // Clear held keys immediately whenever an overlay opens
  useEffect(() => {
    if (inputBlocked || inspectCard) {
      keysRef.current.clear();
      jumpQueuedRef.current = false;
    }
  }, [inputBlocked, inspectCard]);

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

      if (worldRef.current) {
        worldRef.current.style.transform = `translate3d(${-Math.round(p.cameraX)}px, 0, 0)`;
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
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const p = physRef.current;
      const keys = keysRef.current;

      let moveX = 0;
      let moveZ = 0;

      if (!inputBlockedRef.current) {
        if (keys.has('a') || keys.has('arrowleft')) moveX -= 1;
        if (keys.has('d') || keys.has('arrowright')) moveX += 1;
        if (keys.has('w') || keys.has('arrowup')) moveZ -= 1;
        if (keys.has('s') || keys.has('arrowdown')) moveZ += 1;
      }

      const speed = mechanics.movement.walkSpeedPxPerSec * speedMultRef.current;
      if (moveX !== 0 || moveZ !== 0) {
        const mag = Math.hypot(moveX, moveZ) || 1;
        p.x += (moveX / mag) * speed * dt;
        p.z += (moveZ / mag) * (speed * 0.56) * dt;
      }

      // Clamp hallway bounds
      p.x = Math.max(84, Math.min(mechanics.movement.galleryWidthPx - 90, p.x));
      p.z = Math.max(mechanics.movement.depthMinZ, Math.min(mechanics.movement.depthMaxZ, p.z));

      // Facing flip
      if (moveX < 0 && p.facing !== 'left') {
        p.facing = 'left';
        setPlayerFacing('left');
        soundEngine.playPaperFlip();
      } else if (moveX > 0 && p.facing !== 'right') {
        p.facing = 'right';
        setPlayerFacing('right');
        soundEngine.playPaperFlip();
      }

      // Jump physics
      if (jumpQueuedRef.current && p.y <= 0.1) {
        p.vy = mechanics.movement.jumpVelocity;
        jumpQueuedRef.current = false;
        soundEngine.playJump();
      } else {
        jumpQueuedRef.current = false;
      }

      if (p.y > 0 || p.vy > 0) {
        p.y += p.vy * dt;
        p.vy -= mechanics.movement.gravity * dt;
        if (p.y <= 0) {
          p.y = 0;
          p.vy = 0;
        }
      }

      // Partner breadcrumb trail
      const isMoving = Math.abs(moveX) > 0.01 || Math.abs(moveZ) > 0.01;
      if (isMoving) {
        p.breadcrumbs.push({ x: p.x, z: p.z, facing: p.facing });
        const maxTrail = mechanics.movement.partnerFollowDelayFrames + 8;
        if (p.breadcrumbs.length > maxTrail) {
          p.breadcrumbs.shift();
        }
      }

      const desiredPartnerX =
        p.breadcrumbs.length >= mechanics.movement.partnerFollowDelayFrames
          ? p.breadcrumbs[0].x + (p.facing === 'right' ? -72 : 72)
          : p.x + (p.facing === 'right' ? -84 : 84);
      const desiredPartnerZ =
        p.breadcrumbs.length >= mechanics.movement.partnerFollowDelayFrames
          ? p.breadcrumbs[0].z - 6
          : p.z - 6;

      const dxPartner = desiredPartnerX - p.partnerX;
      const dzPartner = desiredPartnerZ - p.partnerZ;
      p.partnerX += dxPartner * Math.min(1, dt * 6.5);
      p.partnerZ += dzPartner * Math.min(1, dt * 6.5);

      const partnerWalking = Math.hypot(dxPartner, dzPartner) > 6;
      const nextPartnerFacing =
        Math.abs(dxPartner) > 4 ? (dxPartner >= 0 ? 'right' : 'left') : p.facing;
      if (nextPartnerFacing !== p.partnerFacing) {
        p.partnerFacing = nextPartnerFacing;
        setPartnerFacing(nextPartnerFacing);
      }

      // Update discrete animation state only when changed
      const nextPlayerAnim: RigAnimationState =
        p.y > 2 ? 'jump' : isMoving ? 'walk' : 'idle';
      if (nextPlayerAnim !== playerAnimRef.current) {
        playerAnimRef.current = nextPlayerAnim;
        setPlayerAnim(nextPlayerAnim);
      }

      const nextPartnerAnim: RigAnimationState = partnerWalking ? 'walk' : 'idle';
      if (nextPartnerAnim !== partnerAnimRef.current) {
        partnerAnimRef.current = nextPartnerAnim;
        setPartnerAnim(nextPartnerAnim);
      }

      // Proximity checks for 7 Joker's Card shrines & Midway Stage archway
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

      applyDomTransforms();
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [cards]);

  const protagonistRig = rigs['protagonist-juggalo'];
  const violentJRig = rigs['partner-violent-j'];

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
                First Deck Spirits Discovered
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

        {/* Top-Right: Utility & Quick-Warp Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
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

        {/* === PARTNER: MILENKO-ERA VIOLENT J (Trailing Breadcrumb Actor) === */}
        <div
          ref={partnerContainerRef}
          className="absolute top-[55%] left-0 pointer-events-none will-change-transform"
        >
          {/* Ground Shadow */}
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-16 h-4 rounded-full bg-black/60" />
          {violentJRig && (
            <PaperDollRig
              rig={violentJRig}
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

        {/* === PROTAGONIST: CUSTOMIZABLE JUGGALO SOUL === */}
        <div
          ref={playerContainerRef}
          className="absolute top-[55%] left-0 pointer-events-none will-change-transform"
        >
          {/* Dynamic Jump-Scaled Ground Shadow */}
          <div
            ref={playerShadowRef}
            className="absolute bottom-1 left-1/2 -translate-x-1/2 w-16 h-4 rounded-full bg-black/70"
          />
          <div ref={playerSpriteRef} className="will-change-transform">
            {protagonistRig && (
              <PaperDollRig
                rig={protagonistRig}
                facing={playerFacing}
                animation={playerAnim}
                width={112}
                height={132}
                strokeWidthOverride={config.rigVisualOverrides.strokeWidth}
                stickerBorderOverride={config.rigVisualOverrides.stickerBorderWidth}
                flipDurationMs={config.rigVisualOverrides.flipDurationMs}
              />
            )}
          </div>
        </div>
      </div>

      {/* === CONTEXTUAL INTERACTION PROMPT DOCK (Bottom Center) === */}
      {!inputBlocked && !inspectCard && (
        <div className="fixed inset-x-0 bottom-4 z-40 flex flex-col items-center gap-2 px-4 pointer-events-none">
          {nearArchway ? (
            <div className="pointer-events-auto paper-card-panel rounded-xl px-4 py-2.5 bg-[#1b112b]/95 flex items-center gap-3">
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
            <div className="pointer-events-auto paper-card-panel rounded-xl px-4 py-2.5 bg-[#1b112b]/95 flex flex-wrap items-center justify-center gap-2.5">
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
                className="paper-btn px-3 py-1.5 rounded-md bg-purple-600 hover:bg-purple-500 text-stone-50 font-display font-bold text-xs flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Violent J Tattle [T]</span>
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

          {/* Quiet Flat Bottom Control Hint */}
          <div className="text-xs font-medium text-stone-300/80 tracking-wide">
            WASD / Arrows Move · Space Jump · E Talk · T Violent J Tattle · I Inspect · C Customize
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
