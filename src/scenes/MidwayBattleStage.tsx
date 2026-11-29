import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Forward,
  RefreshCw,
  Repeat,
  Shield,
  Sliders,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
  BookOpen,
  Pause,
  Flame,
} from 'lucide-react';
import type { RigRegistryMap } from '../assets/rigs/rigRegistry';
import enemiesFile from '../data/enemies.json';
import mechanicsData from '../data/paperMarioMechanics.json';
import type {
  CustomizationConfig,
  DialogueEntry,
  EnemyId,
  EnemySpec,
  JokerCardSpirit,
  PaperMarioMechanicsConfig,
  RigAnimationState,
} from '../types/game';
import {
  applyBurnTick,
  calculateEnemyAttackDamage,
  evaluateGuardTiming,
  resolveSpiritPower,
} from '../utils/battleMath';
import {
  PROTAGONIST_ROSTER,
  calculateProtagonistMoveDamage,
  completeHeroTurn,
  createInitialPartyBattleState,
  getFollowingProtagonistId,
  getFormationAttackBonus,
  getProtagonistSpec,
  isPartyDefeated,
  pickEnemyTargetHeroId,
  relayHeroTurn,
  resetPartyRoundTurns,
  rotateBattleFormation,
  type PartyBattleFormation,
  type ProtagonistId,
} from '../utils/partySystem';
import {
  GAME_FEEL_TIERS,
  addTrauma,
  canTriggerFlash,
  createFlashLimiterState,
  createHitStopState,
  createTraumaState,
  stepHitStop,
  stepTrauma,
  triggerHitStop,
  type GameFeelTier,
} from '../utils/gameFeel';
import { PausableScheduler } from '../utils/pausableScheduler';
import {
  computeEnemyKnockback,
  computeEnemyLunge,
  computeShaggyBattlePuntPose,
  computeViolentJBattleLunge,
  createBattleFaygoArc,
  stepBattleFaygoArc,
  type BattleFaygoArcState,
} from '../utils/attackPhysics';
import { soundEngine } from '../utils/soundEngine';
import { JeckelBrothersTandem } from '../components/JeckelBrothersTandem';
import { PaperDollRig } from '../components/PaperDollRig';
import { CarnivalStageBackdrop } from '../components/CarnivalStageBackdrop';
import { MacabreAudienceRow, type AudienceMood } from '../components/MacabreAudienceRow';
import { CutoutSpriteActor } from '../components/CutoutSpriteActor';
import {
  BootPuntBurstVfx,
  OpenFaygoBottleSvg,
  SodaSplashBurstVfx,
  type SprayDropVisual,
} from '../components/GalleryFieldProps';
import { CARNIVAL_ASSETS } from '../data/carnivalAssetManifest';

const mechanics = mechanicsData as PaperMarioMechanicsConfig;
const ENEMY_SPECS = enemiesFile.enemies as EnemySpec[];

interface DarkCarnivalCutoutSpec extends EnemySpec {
  cutoutSrc: string;
}

const DARK_CARNIVAL_WAVE_SPECS: DarkCarnivalCutoutSpec[] = [
  {
    id: 'chicken',
    name: 'Phantom Mask',
    archetypeLabel: 'Dark Carnival Cutout',
    rigId: 'enemy-chicken',
    maxHp: 11,
    atk: 3,
    def: 0,
    loreSource: 'Haunted Midway Sideshow',
    tattleDialogueId: 'tattle-enemy-chicken',
    attackName: 'Hollow Gaze Slash',
    attackWarningText: 'Phantom Mask lunges from the shadows — GUARD!',
    weaknessTag: 'Frail paper mask — hits hard with Jump Stomp!',
    accentColor: '#c084fc',
    cutoutSrc: CARNIVAL_ASSETS.mp1Enemies.mask,
  },
  {
    id: 'richie',
    name: 'Midway Switcharms',
    archetypeLabel: 'Dark Carnival Cutout',
    rigId: 'enemy-richie',
    maxHp: 13,
    atk: 4,
    def: 1,
    loreSource: 'Backstage Marionette Rack',
    tattleDialogueId: 'tattle-enemy-richie',
    attackName: 'Blade Marionette Swipe',
    attackWarningText: 'Midway Switcharms winds up a twin swipe — GUARD!',
    weaknessTag: 'DEF 1 — Faygo Toss pierces its wooden armor!',
    accentColor: '#f59e0b',
    cutoutSrc: CARNIVAL_ASSETS.mp1Enemies.switcharms,
  },
  {
    id: 'piggie',
    name: 'Cackling Skull',
    archetypeLabel: 'Dark Carnival Cutout',
    rigId: 'enemy-piggie',
    maxHp: 10,
    atk: 4,
    def: 0,
    loreSource: 'Cemetery Midway Lantern',
    tattleDialogueId: 'tattle-enemy-piggie',
    attackName: 'Spectral Divebomb',
    attackWarningText: 'Cackling Skull dives through the fog — SUPERGUARD!',
    weaknessTag: 'Fast flyer — Multi-target Joker Spirits wreck it!',
    accentColor: '#f43f5e',
    cutoutSrc: CARNIVAL_ASSETS.mp1Enemies.flyingSkull,
  },
];

interface ActiveEnemy {
  instanceId: string;
  spec: EnemySpec;
  cutoutSrc?: string;
  hp: number;
  maxHp: number;
  defDebuff: number;
  defDebuffTurns: number;
  burnTurns: number;
  burnDamage: number;
  stunnedTurns: number;
  tattled: boolean;
  anim: RigAnimationState;
}

interface FloatingPopup {
  id: number;
  target: 'party' | ProtagonistId | string; // 'party', protagonistId, or enemy instanceId
  text: string;
  color: string;
}

interface ActionCommandState {
  actorId: ProtagonistId;
  moveSlot: 'primary' | 'skill';
  targetId: string;
  progress: number; // 0..1
  sweetStart: number;
  sweetEnd: number;
}

interface GuardPromptState {
  enemyId: string;
  enemyName: string;
  targetHeroId: ProtagonistId;
  warningText: string;
  durationMs: number;
  elapsedMs: number;
  guardStartRatio: number;
  superguardStartRatio: number;
  pressedOutcome: 'pending' | 'none' | 'guard' | 'superguard';
}

interface SpiritFlashState {
  card: JokerCardSpirit;
  summary: string;
}

interface MidwayBattleStageProps {
  cards: JokerCardSpirit[];
  rigs: RigRegistryMap;
  config: CustomizationConfig;
  activeLeadId: ProtagonistId;
  inputBlocked: boolean;
  isPaused?: boolean;
  onSwitchLead: () => void;
  onBackToGallery: () => void;
  onOpenDialogue: (dialogueId: string, customEntry?: DialogueEntry) => void;
  onOpenCustomization: () => void;
  onToggleMute: () => void;
  onOpenPause: () => void;
}

type BattlePhase =
  | 'player-turn'
  | 'action-command'
  | 'animating'
  | 'enemy-telegraph'
  | 'victory'
  | 'defeat';

function spawnEnemyInstance(spec: EnemySpec, suffix: string, cutoutSrc?: string): ActiveEnemy {
  return {
    instanceId: `${spec.id}-${suffix}`,
    spec,
    cutoutSrc,
    hp: spec.maxHp,
    maxHp: spec.maxHp,
    defDebuff: 0,
    defDebuffTurns: 0,
    burnTurns: 0,
    burnDamage: 2,
    stunnedTurns: 0,
    tattled: false,
    anim: 'idle',
  };
}

export const MidwayBattleStage: React.FC<MidwayBattleStageProps> = ({
  cards,
  rigs,
  config,
  activeLeadId,
  inputBlocked,
  isPaused = false,
  onSwitchLead,
  onBackToGallery,
  onOpenDialogue,
  onOpenCustomization,
  onToggleMute,
  onOpenPause,
}) => {
  const maxFp = mechanics.pillars.pm64.startingFp;
  const maxCp = mechanics.combat.maxCarnivalPower;

  const [partyFormation, setPartyFormation] = useState<PartyBattleFormation>(() =>
    createInitialPartyBattleState(activeLeadId)
  );
  const [fp, setFp] = useState(maxFp);
  const [cp, setCp] = useState(mechanics.combat.startingCarnivalPower);
  const [partyShield, setPartyShield] = useState(0);
  const [partyShieldTurns, setPartyShieldTurns] = useState(0);

  const [enemies, setEnemies] = useState<ActiveEnemy[]>(() => [
    spawnEnemyInstance(ENEMY_SPECS[0], 'init'),
  ]);
  const [selectedEnemyId, setSelectedEnemyId] = useState<string>('chicken-init');
  const [phase, setPhase] = useState<BattlePhase>('player-turn');
  const [battleBanner, setBattleBanner] = useState<string>(() => {
    const lead = getProtagonistSpec(activeLeadId);
    return `${lead.name} is up Front (+1 ATK)! Both protagonists act each round — Attack, Rotate Front [Q], or Relay Turn.`;
  });

  const [heroAnims, setHeroAnims] = useState<Record<ProtagonistId, RigAnimationState>>({
    'partner-violent-j': 'idle',
    'partner-shaggy-2-dope': 'idle',
  });
  const [spotlightSide, setSpotlightSide] = useState<'party' | 'enemies' | 'center'>('party');
  const [audienceMood, setAudienceMood] = useState<AudienceMood>('idle');
  const [glitchPulseKey, setGlitchPulseKey] = useState(0);
  const [softTintActive, setSoftTintActive] = useState(false);

  const [actionCmd, setActionCmd] = useState<ActionCommandState | null>(null);
  const [guardPrompt, setGuardPrompt] = useState<GuardPromptState | null>(null);
  const [spiritFlash, setSpiritFlash] = useState<SpiritFlashState | null>(null);
  const [popups, setPopups] = useState<FloatingPopup[]>([]);

  const popupIdRef = useRef(1);
  const schedulerRef = useRef<PausableScheduler>(new PausableScheduler());
  const traumaRef = useRef(createTraumaState());
  const hitStopRef = useRef(createHitStopState());
  const flashLimiterRef = useRef(createFlashLimiterState());
  const stageShakeRef = useRef<HTMLElement | null>(null);
  const stageActorsRef = useRef<HTMLDivElement | null>(null);
  const heroWrapRefs = useRef<Record<ProtagonistId, HTMLDivElement | null>>({
    'partner-violent-j': null,
    'partner-shaggy-2-dope': null,
  });
  const enemyWrapRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Real-time 60fps battle choreography & parabolic projectile refs
  const heroMotionRef = useRef<{
    actorId: ProtagonistId;
    kind: 'violent-j-lunge' | 'shaggy-punt';
    elapsedSec: number;
    durationSec: number;
    distancePx: number;
  } | null>(null);
  const enemyKnockbacksRef = useRef<
    Record<string, { elapsedSec: number; durationSec: number; dir: 1 | -1 }>
  >({});
  const enemyLungeRef = useRef<{
    enemyId: string;
    elapsedSec: number;
    durationSec: number;
    distancePx: number;
  } | null>(null);
  const battleArcRef = useRef<BattleFaygoArcState | null>(null);
  const vfxIdRef = useRef(1);

  const [stageBootBurst, setStageBootBurst] = useState<{ id: number; x: number; y: number } | null>(
    null
  );
  const [stageCleaveVfx, setStageCleaveVfx] = useState<{ id: number; x: number; y: number } | null>(
    null
  );
  const [stageSplashes, setStageSplashes] = useState<Array<{ id: number; x: number; y: number }>>(
    []
  );
  const [renderedBattleArc, setRenderedBattleArc] = useState<{
    id: number;
    x: number;
    y: number;
    rotationDeg: number;
    impacted: boolean;
    sprayDrops: SprayDropVisual[];
  } | null>(null);

  const isPausedRef = useRef(isPaused);
  isPausedRef.current = isPaused;
  const shakeStrengthRef = useRef(config.shakeStrength ?? 1);
  shakeStrengthRef.current = config.shakeStrength ?? 1;
  const reduceFlashingRef = useRef(Boolean(config.reduceFlashing));
  reduceFlashingRef.current = Boolean(config.reduceFlashing);

  const enemiesRef = useRef(enemies);
  enemiesRef.current = enemies;
  const partyFormationRef = useRef(partyFormation);
  partyFormationRef.current = partyFormation;
  const partyShieldRef = useRef(partyShield);
  partyShieldRef.current = partyShield;

  const setHeroAnim = useCallback((id: ProtagonistId, anim: RigAnimationState) => {
    setHeroAnims((prev) => ({ ...prev, [id]: anim }));
  }, []);

  const setAllHeroAnims = useCallback((anim: RigAnimationState) => {
    setHeroAnims({
      'partner-violent-j': anim,
      'partner-shaggy-2-dope': anim,
    });
  }, []);

  // Keep formation Front hero synced if lead changes externally
  useEffect(() => {
    setPartyFormation((prev) => {
      if (prev.order[0] === activeLeadId) return prev;
      return rotateBattleFormation(prev);
    });
  }, [activeLeadId]);

  const presetAcWindowMs =
    mechanics.presets[config.paperMarioPreset]?.actionCommandWindowMs ??
    mechanics.combat.actionCommandWindowMs;

  const clearScheduledTimers = useCallback(() => {
    schedulerRef.current.clear();
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    return schedulerRef.current.schedule(fn, ms);
  }, []);

  // Master pausable battle simulation + trauma screen shake + hitstop rAF loop
  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const loop = (now: number) => {
      const rawDtMs = Math.max(0, Math.min(now - last, 50));
      last = now;
      const realDtSec = rawDtMs / 1000;
      const paused = isPausedRef.current || document.hidden;

      // Advance pausable combat scheduler scaled by hit-stop timeScale
      if (!paused) {
        const timeScale = stepHitStop(hitStopRef.current, realDtSec);
        const scaledDtSec = realDtSec * timeScale;
        schedulerRef.current.advance(rawDtMs * timeScale, false);

        // 1. Hero physical choreography (Violent J dash-cleave / Shaggy step-in punt)
        const hm = heroMotionRef.current;
        if (hm) {
          hm.elapsedSec += scaledDtSec;
          const progress = Math.min(1, hm.elapsedSec / hm.durationSec);
          const pose =
            hm.kind === 'violent-j-lunge'
              ? computeViolentJBattleLunge(progress, hm.distancePx)
              : computeShaggyBattlePuntPose(progress);
          const el = heroWrapRefs.current[hm.actorId];
          if (el) {
            if (progress >= 1) {
              el.style.transform = '';
            } else {
              el.style.transform = `translate3d(${pose.offsetX.toFixed(1)}px, ${pose.offsetY.toFixed(1)}px, 0) rotate(${pose.rotateDeg.toFixed(1)}deg) scale(${pose.scaleX.toFixed(3)}, ${pose.scaleY.toFixed(3)})`;
            }
          }
          if (progress >= 1) {
            heroMotionRef.current = null;
          }
        }

        // 2. Enemy attack lunge & directional knockback recoil
        const activeLunge = enemyLungeRef.current;
        if (activeLunge) {
          activeLunge.elapsedSec += scaledDtSec;
          const lp = Math.min(1, activeLunge.elapsedSec / activeLunge.durationSec);
          const lunge = computeEnemyLunge(lp, activeLunge.distancePx);
          const el = enemyWrapRefs.current[activeLunge.enemyId];
          if (el) {
            el.style.transform =
              lp >= 1
                ? ''
                : `translate3d(${lunge.offsetX.toFixed(1)}px, ${lunge.offsetY.toFixed(1)}px, 0) rotate(${lunge.rotateDeg.toFixed(1)}deg)`;
          }
          if (lp >= 1) {
            enemyLungeRef.current = null;
          }
        }

        const kbs = enemyKnockbacksRef.current;
        for (const enemyId of Object.keys(kbs)) {
          const kb = kbs[enemyId];
          kb.elapsedSec += scaledDtSec;
          const el = enemyWrapRefs.current[enemyId];
          if (kb.elapsedSec >= kb.durationSec) {
            if (el) el.style.transform = '';
            delete kbs[enemyId];
          } else if (el) {
            const tr = computeEnemyKnockback(kb.elapsedSec, kb.durationSec, kb.dir);
            el.style.transform = `translate3d(${tr.offsetX.toFixed(1)}px, ${tr.offsetY.toFixed(1)}px, 0) rotate(${tr.rotateDeg.toFixed(1)}deg) scale(${tr.scaleX.toFixed(3)}, ${tr.scaleY.toFixed(3)})`;
          }
        }

        // 3. Parabolic open-bottle Faygo punt arc with live spraying droplets
        const arc = battleArcRef.current;
        if (arc) {
          const stepRes = stepBattleFaygoArc(arc, scaledDtSec);
          if (stepRes.finished) {
            battleArcRef.current = null;
            setRenderedBattleArc(null);
          } else {
            setRenderedBattleArc({
              id: arc.id,
              x: arc.x,
              y: arc.y,
              rotationDeg: arc.rotationDeg,
              impacted: arc.impacted,
              sprayDrops: arc.sprayDrops.map((d) => ({ ...d })),
            });
          }
        }
      }

      // Apply smooth trauma^2 summed-sine camera shake to stage wrapper
      const shake = stepTrauma(traumaRef.current, paused ? 0 : realDtSec, {
        strength: shakeStrengthRef.current,
        maxOffsetPx: 14,
        maxRotationDeg: 1.6,
        decayRate: 2.1,
      });
      if (stageShakeRef.current) {
        stageShakeRef.current.style.transform =
          shake.offsetX === 0 && shake.offsetY === 0 && shake.rotationDeg === 0
            ? ''
            : `translate3d(${shake.offsetX}px, ${shake.offsetY}px, 0) rotate(${shake.rotationDeg}deg)`;
      }

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => {
      window.cancelAnimationFrame(rafId);
      clearScheduledTimers();
    };
  }, [clearScheduledTimers]);

  const pushPopup = useCallback(
    (target: 'party' | string, text: string, color: string) => {
      const id = popupIdRef.current++;
      setPopups((prev) => [...prev, { id, target, text, color }]);
      schedule(() => {
        setPopups((prev) => prev.filter((p) => p.id !== id));
      }, 980);
    },
    [schedule]
  );

  const livingEnemies = useMemo(() => enemies.filter((e) => e.hp > 0), [enemies]);

  // Keep selected enemy pointing to a living enemy
  useEffect(() => {
    if (livingEnemies.length > 0 && !livingEnemies.some((e) => e.instanceId === selectedEnemyId)) {
      setSelectedEnemyId(livingEnemies[0].instanceId);
    }
  }, [livingEnemies, selectedEnemyId]);

  const triggerAudienceMood = useCallback(
    (mood: AudienceMood, holdMs = 1100) => {
      setAudienceMood(mood);
      if (mood !== 'idle' && holdMs > 0) {
        schedule(() => setAudienceMood('idle'), holdMs);
      }
    },
    [schedule]
  );

  const triggerGlitchPulse = useCallback(() => {
    const mode = canTriggerFlash(
      flashLimiterRef.current,
      performance.now(),
      reduceFlashingRef.current
    );
    if (mode === 'flash') {
      setGlitchPulseKey((k) => k + 1);
    } else if (mode === 'tint') {
      setSoftTintActive(true);
      schedule(() => setSoftTintActive(false), 260);
    }
  }, [schedule]);

  const triggerImpactFeel = useCallback((tier: GameFeelTier) => {
    const spec = GAME_FEEL_TIERS[tier];
    addTrauma(traumaRef.current, spec.trauma);
    triggerHitStop(hitStopRef.current, spec.hitStopSec, spec.slowScale);
  }, []);

  const restorePartyForFreshWave = useCallback(() => {
    setPartyFormation((prev) => {
      if (isPartyDefeated(prev)) {
        return createInitialPartyBattleState(prev.order[0]);
      }
      return resetPartyRoundTurns(prev);
    });
  }, []);

  const spawnSingleEnemy = useCallback(
    (enemyId: EnemyId) => {
      clearScheduledTimers();
      const spec = ENEMY_SPECS.find((e) => e.id === enemyId) ?? ENEMY_SPECS[0];
      const next = spawnEnemyInstance(spec, String(Date.now()));
      setEnemies([next]);
      setSelectedEnemyId(next.instanceId);
      setActionCmd(null);
      setGuardPrompt(null);
      setSpiritFlash(null);
      setAllHeroAnims('idle');
      setAudienceMood('idle');
      setSpotlightSide('party');
      setPhase('player-turn');
      restorePartyForFreshWave();
      setBattleBanner(`Spawned ${spec.name} (${spec.maxHp} HP). Both protagonists are ready!`);
    },
    [clearScheduledTimers, restorePartyForFreshWave, setAllHeroAnims]
  );

  const spawnTrioWave = useCallback(() => {
    clearScheduledTimers();
    const stamp = String(Date.now());
    const wave = ENEMY_SPECS.map((spec, idx) => spawnEnemyInstance(spec, `${stamp}-${idx}`));
    setEnemies(wave);
    setSelectedEnemyId(wave[0].instanceId);
    setActionCmd(null);
    setGuardPrompt(null);
    setSpiritFlash(null);
    setAllHeroAnims('idle');
    setAudienceMood('idle');
    setSpotlightSide('party');
    setPhase('player-turn');
    restorePartyForFreshWave();
    setBattleBanner('Trio Wave Ready! Rotate Front (+1 ATK) or Relay Turns between Violent J & Shaggy!');
  }, [clearScheduledTimers, restorePartyForFreshWave, setAllHeroAnims]);

  const spawnDarkCarnivalWave = useCallback(() => {
    clearScheduledTimers();
    const stamp = String(Date.now());
    const wave = DARK_CARNIVAL_WAVE_SPECS.map((spec, idx) =>
      spawnEnemyInstance(spec, `dark-${stamp}-${idx}`, spec.cutoutSrc)
    );
    setEnemies(wave);
    setSelectedEnemyId(wave[0].instanceId);
    setActionCmd(null);
    setGuardPrompt(null);
    setSpiritFlash(null);
    setAllHeroAnims('idle');
    setAudienceMood('hype');
    schedule(() => setAudienceMood('idle'), 950);
    setSpotlightSide('party');
    setPhase('player-turn');
    restorePartyForFreshWave();
    setBattleBanner('Dark Carnival Wave! Phantom Mask, Switcharms & Cackling Skull take the stage!');
  }, [clearScheduledTimers, restorePartyForFreshWave, schedule, setAllHeroAnims]);

  const refillSandbox = useCallback(() => {
    setPartyFormation((prev) => {
      const healed = createInitialPartyBattleState(prev.order[0]);
      return healed;
    });
    setFp(maxFp);
    setCp(maxCp);
    setPartyShield(0);
    setPartyShieldTurns(0);
    if (phase === 'defeat') {
      setPhase('player-turn');
      setAllHeroAnims('idle');
      setAudienceMood('idle');
    }
    soundEngine.playActionNice();
    pushPopup('party', 'MAX HP · FP · 700 CP!', '#fbbf24');
    setBattleBanner('Sandbox refilled! Violent J & Shaggy restored to Full HP, Full FP, and 700 CP!');
  }, [maxFp, maxCp, phase, pushPopup, setAllHeroAnims]);

  // === END-OF-ROUND STATUS TICKS & ENEMY TURN SEQUENCER ===
  const finishEnemyPhase = useCallback(() => {
    setPartyShieldTurns((prev) => {
      if (prev <= 1) {
        setPartyShield(0);
        return 0;
      }
      return prev - 1;
    });

    const burnPopups: { id: string; dmg: number }[] = [];
    setEnemies((prev) =>
      prev.map((enemy) => {
        if (enemy.hp <= 0) return enemy;
        const burn = applyBurnTick(enemy.hp, enemy.burnTurns, enemy.burnDamage);
        if (burn.damageDealt > 0) {
          burnPopups.push({ id: enemy.instanceId, dmg: burn.damageDealt });
        }
        const nextDefTurns = Math.max(0, enemy.defDebuffTurns - 1);
        return {
          ...enemy,
          hp: burn.nextHp,
          burnTurns: burn.nextBurnTurns,
          defDebuffTurns: nextDefTurns,
          defDebuff: nextDefTurns === 0 ? 0 : enemy.defDebuff,
          stunnedTurns: Math.max(0, enemy.stunnedTurns - 1),
          anim: burn.damageDealt > 0 ? 'hurt' : 'idle',
        };
      })
    );

    burnPopups.forEach(({ id, dmg }) => {
      pushPopup(id, `BURN -${dmg}!`, '#fb923c');
    });

    schedule(() => {
      setEnemies((prev) => prev.map((e) => ({ ...e, anim: 'idle' })));
      if (isPartyDefeated(partyFormationRef.current)) {
        setPhase('defeat');
        setAllHeroAnims('hurt');
        setAudienceMood('gasp');
        setBattleBanner('Curtain Call — Both protagonists fell! Refill Sandbox to jump right back in.');
        return;
      }
      const anyAlive = enemiesRef.current.some((e) => e.hp > 0);
      if (!anyAlive) {
        setPhase('victory');
        setAllHeroAnims('celebrate');
        setAudienceMood('cheer');
        soundEngine.playActionNice();
        setBattleBanner('Stage Cleared! Spawn another enemy, Trio Wave, or Dark Carnival Wave.');
        return;
      }
      const resetFormation = resetPartyRoundTurns(partyFormationRef.current);
      setPartyFormation(resetFormation);
      const firstHero = getProtagonistSpec(resetFormation.activeActorId);
      setSpotlightSide('party');
      setAllHeroAnims('idle');
      setPhase('player-turn');
      setBattleBanner(`New Round! ${firstHero.name} leads off — Attack, Rotate Front [Q], or Relay Turn.`);
    }, burnPopups.length > 0 ? 620 : 180);
  }, [pushPopup, schedule, setAllHeroAnims]);

  const runEnemyQueue = useCallback(
    (queueIds: string[], index: number) => {
      if (isPartyDefeated(partyFormationRef.current)) {
        finishEnemyPhase();
        return;
      }
      if (index >= queueIds.length) {
        finishEnemyPhase();
        return;
      }

      const enemy = enemiesRef.current.find((e) => e.instanceId === queueIds[index]);
      if (!enemy || enemy.hp <= 0) {
        runEnemyQueue(queueIds, index + 1);
        return;
      }

      if (enemy.stunnedTurns > 0) {
        pushPopup(enemy.instanceId, 'STUNNED!', '#4ade80');
        setBattleBanner(`${enemy.spec.name} is stunned from the Riddle Box and skips its turn!`);
        schedule(() => runEnemyQueue(queueIds, index + 1), 650);
        return;
      }

      const targetHeroId = pickEnemyTargetHeroId(partyFormationRef.current);
      if (!targetHeroId) {
        finishEnemyPhase();
        return;
      }
      const targetHeroSpec = getProtagonistSpec(targetHeroId);

      // Launch 1100ms telegraph with Guard / Superguard window at the end
      const durationMs = 1100;
      const guardRatio = 1 - mechanics.pillars.ttyd.guardTimingWindowMs / durationMs;
      const superRatio = 1 - mechanics.pillars.ttyd.superguardTimingWindowMs / durationMs;

      setSpotlightSide('enemies');
      setPhase('enemy-telegraph');
      const targetedWarning = `${enemy.spec.name} targets ${targetHeroSpec.shortName}! ${enemy.spec.attackWarningText}`;
      setBattleBanner(targetedWarning);
      setEnemies((prev) =>
        prev.map((e) => (e.instanceId === enemy.instanceId ? { ...e, anim: 'attack' } : e))
      );
      enemyLungeRef.current = {
        enemyId: enemy.instanceId,
        elapsedSec: 0,
        durationSec: 1.05,
        distancePx: 92,
      };

      setGuardPrompt({
        enemyId: enemy.instanceId,
        enemyName: enemy.spec.name,
        targetHeroId,
        warningText: targetedWarning,
        durationMs,
        elapsedMs: 0,
        guardStartRatio: guardRatio,
        superguardStartRatio: superRatio,
        pressedOutcome: 'pending',
      });
    },
    [finishEnemyPhase, pushPopup, schedule]
  );

  // Keep queue reference for enemy turn progression
  const enemyQueueRef = useRef<{ ids: string[]; index: number }>({ ids: [], index: 0 });

  const startEnemyPhase = useCallback(() => {
    const aliveIds = enemiesRef.current.filter((e) => e.hp > 0).map((e) => e.instanceId);
    if (aliveIds.length === 0) {
      setPhase('victory');
      setAllHeroAnims('celebrate');
      setAudienceMood('cheer');
      soundEngine.playActionNice();
      setBattleBanner('Stage Cleared! Spawn another enemy, Trio Wave, or Dark Carnival Wave.');
      return;
    }
    enemyQueueRef.current = { ids: aliveIds, index: 0 };
    runEnemyQueue(aliveIds, 0);
  }, [runEnemyQueue, setAllHeroAnims]);

  const advanceAfterHeroAction = useCallback(
    (actorId: ProtagonistId) => {
      const anyEnemyAlive = enemiesRef.current.some((e) => e.hp > 0);
      if (!anyEnemyAlive) {
        setPhase('victory');
        setAllHeroAnims('celebrate');
        setAudienceMood('cheer');
        soundEngine.playActionNice();
        setBattleBanner('Stage Cleared! Spawn another enemy, Trio Wave, or Dark Carnival Wave.');
        return;
      }

      const { nextFormation, roundComplete } = completeHeroTurn(partyFormationRef.current, actorId);
      partyFormationRef.current = nextFormation;
      setPartyFormation(nextFormation);

      if (roundComplete) {
        startEnemyPhase();
      } else {
        const nextSpec = getProtagonistSpec(nextFormation.activeActorId);
        setSpotlightSide('party');
        setPhase('player-turn');
        setBattleBanner(
          `${nextSpec.name}'s turn! Choose ${nextSpec.primaryMove.name}, ${nextSpec.skillMove.name}, Rotate Front [Q], or Relay Turn.`
        );
      }
    },
    [setAllHeroAnims, startEnemyPhase]
  );

  // === RESOLVE GUARD TELEGRAPH TICK ===
  const resolveGuardImpact = useCallback(
    (prompt: GuardPromptState, outcome: 'none' | 'guard' | 'superguard') => {
      setGuardPrompt(null);
      const attacker = enemiesRef.current.find((e) => e.instanceId === prompt.enemyId);
      if (!attacker) {
        enemyQueueRef.current.index += 1;
        runEnemyQueue(enemyQueueRef.current.ids, enemyQueueRef.current.index);
        return;
      }

      const targetHeroId = prompt.targetHeroId;
      const targetHeroSpec = getProtagonistSpec(targetHeroId);
      const calc = calculateEnemyAttackDamage({
        enemyAtk: attacker.spec.atk,
        guardOutcome: outcome,
        partyShieldBonus: partyShieldRef.current,
        combat: mechanics.combat,
      });

      const applyDamageToHero = (dmg: number) => {
        if (dmg <= 0) return;
        setPartyFormation((prev) => {
          const hero = prev.heroes[targetHeroId];
          const nextHp = Math.max(0, hero.hp - dmg);
          const next: PartyBattleFormation = {
            ...prev,
            heroes: {
              ...prev.heroes,
              [targetHeroId]: {
                ...hero,
                hp: nextHp,
                hasActed: nextHp <= 0 ? true : hero.hasActed,
              },
            },
          };
          partyFormationRef.current = next;
          return next;
        });
      };

      if (calc.guardOutcome === 'superguard') {
        soundEngine.playActionNice();
        triggerImpactFeel('medium');
        setHeroAnim(targetHeroId, 'guard');
        triggerAudienceMood('cheer', 1100);
        pushPopup(targetHeroId, 'SUPERGUARD!', '#38bdf8');
        pushPopup(attacker.instanceId, `-${calc.counterDamage} COUNTER!`, '#fbbf24');
        setCp((c) => Math.min(maxCp, c + 75));
        setEnemies((prev) =>
          prev.map((e) =>
            e.instanceId === attacker.instanceId
              ? { ...e, hp: Math.max(0, e.hp - calc.counterDamage), anim: 'hurt' }
              : e
          )
        );
        setBattleBanner(
          `${targetHeroSpec.name} SUPERGUARDED ${attacker.spec.name}'s ${attacker.spec.attackName} and countered for ${calc.counterDamage}!`
        );
      } else if (calc.guardOutcome === 'guard') {
        soundEngine.playGuardBlock();
        triggerImpactFeel('small');
        setHeroAnim(targetHeroId, 'guard');
        triggerAudienceMood('cheer', 750);
        pushPopup(
          targetHeroId,
          calc.damageTaken > 0 ? `GUARD -${calc.damageTaken}` : 'GUARD BLOCKED!',
          '#4ade80'
        );
        applyDamageToHero(calc.damageTaken);
        setBattleBanner(
          `${targetHeroSpec.name} GUARDED! Reduced ${attacker.spec.name}'s attack to ${calc.damageTaken} damage.`
        );
      } else {
        soundEngine.playHit();
        triggerImpactFeel('medium');
        setHeroAnim(targetHeroId, 'hurt');
        triggerAudienceMood('gasp', 950);
        triggerGlitchPulse();
        pushPopup(
          targetHeroId,
          calc.damageTaken > 0 ? `-${calc.damageTaken} HP` : 'SHIELDED!',
          '#ef4444'
        );
        applyDamageToHero(calc.damageTaken);
        setBattleBanner(
          `${attacker.spec.name} hit ${targetHeroSpec.name} with ${attacker.spec.attackName} for ${calc.damageTaken} damage!`
        );
      }

      schedule(() => {
        setHeroAnim(targetHeroId, 'idle');
        setEnemies((prev) => prev.map((e) => ({ ...e, anim: 'idle' })));
        enemyQueueRef.current.index += 1;
        runEnemyQueue(enemyQueueRef.current.ids, enemyQueueRef.current.index);
      }, 620);
    },
    [
      maxCp,
      pushPopup,
      runEnemyQueue,
      schedule,
      setHeroAnim,
      triggerAudienceMood,
      triggerGlitchPulse,
      triggerImpactFeel,
    ]
  );

  // Drive Guard Telegraph Bar via pausable rAF
  const guardPromptRef = useRef(guardPrompt);
  guardPromptRef.current = guardPrompt;

  useEffect(() => {
    if (phase !== 'enemy-telegraph' || !guardPrompt) return;
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dtMs = Math.min(now - last, 50);
      last = now;
      if (isPausedRef.current || document.hidden) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }
      const cur = guardPromptRef.current;
      if (!cur) return;

      const nextElapsed = cur.elapsedMs + dtMs * hitStopRef.current.timeScale;
      if (nextElapsed >= cur.durationMs) {
        resolveGuardImpact(cur, cur.pressedOutcome === 'pending' ? 'none' : cur.pressedOutcome);
        return;
      }
      setGuardPrompt((prev) => (prev ? { ...prev, elapsedMs: nextElapsed } : null));
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [phase, Boolean(guardPrompt), resolveGuardImpact]);

  const handlePressGuard = useCallback(() => {
    const cur = guardPromptRef.current;
    if (!cur || cur.pressedOutcome !== 'pending') return;
    const msBeforeImpact = cur.durationMs - cur.elapsedMs;
    const result = evaluateGuardTiming(
      msBeforeImpact,
      mechanics.pillars.ttyd.guardTimingWindowMs,
      mechanics.pillars.ttyd.superguardTimingWindowMs
    );
    resolveGuardImpact(cur, result);
  }, [resolveGuardImpact]);

  // === PROTAGONIST ACTION COMMAND BAR (Violent J Hatchet / Shaggy Faygo) ===
  const actionCmdRef = useRef(actionCmd);
  actionCmdRef.current = actionCmd;

  const measureStageCenter = useCallback(
    (el: HTMLElement | null, fallbackX: number, fallbackY: number): { x: number; y: number } => {
      const stageEl = stageActorsRef.current;
      if (!stageEl || !el) return { x: fallbackX, y: fallbackY };
      const sRect = stageEl.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      return {
        x: eRect.left - sRect.left + eRect.width * 0.5,
        y: eRect.top - sRect.top + eRect.height * 0.5,
      };
    },
    []
  );

  const resolveActionCommand = useCallback(
    (cmd: ActionCommandState, pressedNow: boolean) => {
      setActionCmd(null);
      setPhase('animating');

      const success =
        pressedNow && cmd.progress >= cmd.sweetStart && cmd.progress <= cmd.sweetEnd;
      const actorSpec = getProtagonistSpec(cmd.actorId);
      const move = cmd.moveSlot === 'primary' ? actorSpec.primaryMove : actorSpec.skillMove;
      const formationBonus = getFormationAttackBonus(partyFormationRef.current, cmd.actorId);
      const target = enemiesRef.current.find((e) => e.instanceId === cmd.targetId);

      const heroEl = heroWrapRefs.current[cmd.actorId];
      const targetEl = target ? enemyWrapRefs.current[target.instanceId] : null;
      const heroCenter = measureStageCenter(heroEl, 240, 220);
      const targetCenter = measureStageCenter(targetEl, 760, 210);

      setHeroAnim(cmd.actorId, 'attack');
      setSpotlightSide('party');

      const applyImpactDamage = () => {
        if (success) {
          soundEngine.playActionNice();
          triggerImpactFeel('medium');
          triggerAudienceMood('cheer', 1050);
          pushPopup(
            cmd.actorId,
            `NICE! +${move.bonusDamage}${formationBonus > 0 ? ' · FRONT +1' : ''}`,
            '#4ade80'
          );
        } else {
          soundEngine.playHit();
          triggerImpactFeel('small');
          if (formationBonus > 0) {
            pushPopup(cmd.actorId, 'FRONT +1 ATK', '#fbbf24');
          }
        }

        let gainedCp = success ? 95 : 40;
        let sampleDamage = 0;
        const struckIds: string[] = [];
        const damageById: Record<string, number> = {};

        for (const enemy of enemiesRef.current) {
          if (enemy.hp <= 0) continue;
          const affected = move.targetAll || (target && enemy.instanceId === target.instanceId);
          if (!affected) continue;

          const calc = calculateProtagonistMoveDamage({
            move,
            actionSuccess: success,
            formationAttackBonus: formationBonus,
            enemyDef: enemy.spec.def,
            enemyDefDebuff: enemy.defDebuff,
          });
          gainedCp = calc.cpGained;
          sampleDamage = calc.finalDamage;
          struckIds.push(enemy.instanceId);
          damageById[enemy.instanceId] = calc.finalDamage;
          pushPopup(enemy.instanceId, `-${calc.finalDamage}!`, move.accentColor);
        }

        setEnemies((prev) => {
          const next = prev.map((enemy) => {
            const dmg = damageById[enemy.instanceId];
            if (dmg === undefined) return enemy;
            return {
              ...enemy,
              hp: Math.max(0, enemy.hp - dmg),
              anim: 'hurt' as RigAnimationState,
            };
          });
          enemiesRef.current = next;
          return next;
        });

        for (const eid of struckIds) {
          enemyKnockbacksRef.current[eid] = { elapsedSec: 0, durationSec: 0.4, dir: 1 };
        }

        setCp((c) => Math.min(maxCp, c + gainedCp));
        setBattleBanner(
          move.targetAll
            ? `${actorSpec.name} blasted ALL foes with ${move.name}${success ? ' (NICE!)' : ''}!`
            : `${actorSpec.name} hit ${target?.spec.name ?? 'the foe'} with ${move.name} for ${sampleDamage} DMG${success ? ' (NICE!)' : ''}!`
        );
      };

      if (cmd.actorId === 'partner-violent-j') {
        // VIOLENT J: Hop-dash across wooden stage -> heavy overhead windup -> cleave slam -> back-hop!
        const lungeDist = Math.max(130, Math.min(920, targetCenter.x - heroCenter.x - 86));
        heroMotionRef.current = {
          actorId: cmd.actorId,
          kind: 'violent-j-lunge',
          elapsedSec: 0,
          durationSec: 0.74,
          distancePx: lungeDist,
        };
        setBattleBanner(`${actorSpec.name} charges across the stage with ${move.name}!`);
        soundEngine.playJump();

        schedule(() => {
          soundEngine.playHatchetSwing(success);
          const cleaveId = vfxIdRef.current++;
          setStageCleaveVfx({ id: cleaveId, x: targetCenter.x - 14, y: targetCenter.y - 10 });
          schedule(() => setStageCleaveVfx((cur) => (cur?.id === cleaveId ? null : cur)), 400);
          applyImpactDamage();
        }, 300);

        schedule(() => {
          setHeroAnim(cmd.actorId, 'idle');
          setEnemies((prev) => prev.map((e) => ({ ...e, anim: 'idle' })));
          advanceAfterHeroAction(cmd.actorId);
        }, 760);
        return;
      }

      // SHAGGY 2 DOPE: Step in -> drop OPEN Faygo bottle -> boot punt starburst -> parabolic bottle spraying soda -> splash!
      heroMotionRef.current = {
        actorId: cmd.actorId,
        kind: 'shaggy-punt',
        elapsedSec: 0,
        durationSec: 0.76,
        distancePx: 54,
      };
      setBattleBanner(`${actorSpec.name} drops the open Faygo and boots it sky-high!`);

      const launchDelayMs = 160;
      const flightDurationSec = 0.46;

      schedule(() => {
        const bootX = heroCenter.x + 68;
        const bootY = heroCenter.y + 30;
        const burstId = vfxIdRef.current++;
        setStageBootBurst({ id: burstId, x: bootX, y: bootY });
        schedule(() => setStageBootBurst((cur) => (cur?.id === burstId ? null : cur)), 320);

        soundEngine.playFaygoPunt(false);
        const arc = createBattleFaygoArc(
          vfxIdRef.current++,
          bootX,
          bootY,
          targetCenter.x,
          targetCenter.y - 14,
          flightDurationSec,
          move.targetAll ? 175 : 152
        );
        battleArcRef.current = arc;
        setRenderedBattleArc({
          id: arc.id,
          x: arc.x,
          y: arc.y,
          rotationDeg: arc.rotationDeg,
          impacted: arc.impacted,
          sprayDrops: arc.sprayDrops.map((d) => ({ ...d })),
        });
      }, launchDelayMs);

      schedule(() => {
        soundEngine.playFaygoPunt(true);
        const splashTargets = move.targetAll
          ? enemiesRef.current
              .filter((e) => e.hp > 0)
              .map((e) =>
                measureStageCenter(enemyWrapRefs.current[e.instanceId], targetCenter.x, targetCenter.y)
              )
          : [targetCenter];

        const createdSplashes = splashTargets.map((pt) => ({
          id: vfxIdRef.current++,
          x: pt.x,
          y: pt.y - 8,
        }));
        setStageSplashes(createdSplashes);
        schedule(() => setStageSplashes([]), 480);

        applyImpactDamage();
      }, launchDelayMs + Math.round(flightDurationSec * 1000));

      schedule(() => {
        setHeroAnim(cmd.actorId, 'idle');
        setEnemies((prev) => prev.map((e) => ({ ...e, anim: 'idle' })));
        advanceAfterHeroAction(cmd.actorId);
      }, launchDelayMs + Math.round(flightDurationSec * 1000) + 320);
    },
    [
      advanceAfterHeroAction,
      maxCp,
      measureStageCenter,
      pushPopup,
      schedule,
      setHeroAnim,
      triggerAudienceMood,
      triggerImpactFeel,
    ]
  );

  useEffect(() => {
    if (phase !== 'action-command' || !actionCmd) return;
    let rafId = 0;
    let last = performance.now();
    const totalBarDurationMs = 950;

    const tick = (now: number) => {
      const dtMs = Math.min(now - last, 50);
      last = now;
      if (isPausedRef.current || document.hidden) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }
      const cur = actionCmdRef.current;
      if (!cur) return;
      const nextProgress = cur.progress + (dtMs * hitStopRef.current.timeScale) / totalBarDurationMs;
      if (nextProgress >= 1) {
        resolveActionCommand(cur, false);
        return;
      }
      setActionCmd((prev) => (prev ? { ...prev, progress: nextProgress } : null));
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [phase, Boolean(actionCmd), resolveActionCommand]);

  const activeActorId = partyFormation.activeActorId;
  const activeHeroSpec = useMemo(() => getProtagonistSpec(activeActorId), [activeActorId]);
  const activeHeroState = partyFormation.heroes[activeActorId];
  const teammateId = useMemo(() => getFollowingProtagonistId(activeActorId), [activeActorId]);
  const teammateSpec = useMemo(() => getProtagonistSpec(teammateId), [teammateId]);
  const teammateState = partyFormation.heroes[teammateId];

  const startHeroMove = (moveSlot: 'primary' | 'skill') => {
    if (phase !== 'player-turn') return;
    if (!activeHeroState || activeHeroState.hp <= 0 || activeHeroState.hasActed) return;
    const target = livingEnemies.find((e) => e.instanceId === selectedEnemyId) ?? livingEnemies[0];
    if (!target) return;

    const move = moveSlot === 'primary' ? activeHeroSpec.primaryMove : activeHeroSpec.skillMove;
    if (move.fpCost > 0) {
      if (fp < move.fpCost) return;
      setFp((prev) => prev - move.fpCost);
    }

    const totalBarMs = 950;
    const windowRatio = Math.min(0.42, presetAcWindowMs / totalBarMs);
    const sweetStart = 0.62;
    const sweetEnd = Math.min(0.96, sweetStart + windowRatio);

    setPhase('action-command');
    setSpotlightSide('party');
    setActionCmd({
      actorId: activeActorId,
      moveSlot,
      targetId: target.instanceId,
      progress: 0,
      sweetStart,
      sweetEnd,
    });
    setBattleBanner(`${activeHeroSpec.name}: ${move.actionPrompt}`);
  };

  const handleHeroTattle = () => {
    if (phase !== 'player-turn') return;
    const target = livingEnemies.find((e) => e.instanceId === selectedEnemyId) ?? livingEnemies[0];
    if (!target) return;

    setHeroAnim(activeActorId, 'talk');
    setEnemies((prev) =>
      prev.map((e) => (e.instanceId === target.instanceId ? { ...e, tattled: true } : e))
    );

    const lineText =
      activeHeroSpec.tattleLines[target.spec.rigId] ??
      `${target.spec.name}: ${target.maxHp} HP, ${target.spec.atk} ATK, ${target.spec.def} DEF. ${target.spec.weaknessTag}`;

    onOpenDialogue(`tattle-${activeActorId}-${target.spec.id}`, {
      id: `tattle-${activeActorId}-${target.spec.id}`,
      label: `${activeHeroSpec.name} Tattle: ${target.spec.name}`,
      lines: [
        {
          speaker: activeHeroSpec.name,
          speakerRole: 'partner',
          portraitRigId: activeActorId,
          accentColor: activeHeroSpec.accentColor,
          text: lineText,
        },
      ],
    });
    schedule(() => setHeroAnim(activeActorId, 'idle'), 500);
  };

  const handleRotateFormation = useCallback(() => {
    if (phase !== 'player-turn') return;
    const next = rotateBattleFormation(partyFormationRef.current);
    partyFormationRef.current = next;
    setPartyFormation(next);
    onSwitchLead();
    soundEngine.playPartnerSwap();
    const newFront = getProtagonistSpec(next.order[0]);
    pushPopup(next.order[0], 'FRONT +1 ATK!', '#fbbf24');
    setBattleBanner(`Formation rotated! ${newFront.name} steps to the Front Row (+1 ATK bonus).`);
  }, [onSwitchLead, phase, pushPopup]);

  const handleRelayTurn = useCallback(() => {
    if (phase !== 'player-turn') return;
    const cur = partyFormationRef.current;
    const receiverId = getFollowingProtagonistId(cur.activeActorId);
    const relayed = relayHeroTurn(cur, cur.activeActorId, receiverId);
    if (!relayed) return;

    partyFormationRef.current = relayed;
    setPartyFormation(relayed);
    soundEngine.playPartnerSwap();
    const giver = getProtagonistSpec(cur.activeActorId);
    const receiver = getProtagonistSpec(receiverId);
    pushPopup(receiverId, 'RELAY TURN!', '#38bdf8');
    setBattleBanner(
      `${giver.shortName} Relayed their turn to ${receiver.name}! (${receiver.shortName} acts again at -1 ATK exhaustion)`
    );
  }, [phase, pushPopup]);

  const handleSummonSpirit = (card: JokerCardSpirit) => {
    if (phase !== 'player-turn' || cp < card.starPower.cpCost) return;
    if (!activeHeroState || activeHeroState.hp <= 0 || activeHeroState.hasActed) return;
    const target = livingEnemies.find((e) => e.instanceId === selectedEnemyId) ?? livingEnemies[0];
    if (card.starPower.target === 'single' && !target) return;

    const castingActorId = activeActorId;
    setCp((c) => Math.max(0, c - card.starPower.cpCost));
    setPhase('animating');
    setSpotlightSide('center');
    triggerAudienceMood('hype', 1350);
    triggerGlitchPulse();
    triggerImpactFeel('large');
    soundEngine.playSpiritSummon();

    const res = resolveSpiritPower(card);
    setSpiritFlash({ card, summary: res.bannerSummary });
    setBattleBanner(res.bannerSummary);

    schedule(() => {
      if (res.healHp > 0 || res.healFp > 0 || res.shieldBonus > 0) {
        if (res.healHp > 0) {
          setPartyFormation((prev) => {
            const nextHeroes = { ...prev.heroes };
            for (const id of prev.order) {
              const h = nextHeroes[id];
              nextHeroes[id] = {
                ...h,
                hp: Math.min(h.maxHp, h.hp + res.healHp),
              };
            }
            const next = { ...prev, heroes: nextHeroes };
            partyFormationRef.current = next;
            return next;
          });
          pushPopup('party', `+${res.healHp} HP ALL!`, '#4ade80');
        }
        if (res.healFp > 0) {
          setFp((f) => Math.min(maxFp, f + res.healFp));
        }
        if (res.shieldBonus > 0) {
          setPartyShield(res.shieldBonus);
          setPartyShieldTurns(res.shieldTurns);
          pushPopup('party', `+${res.shieldBonus} DEF SHIELD!`, '#38bdf8');
        }
        setAllHeroAnims('celebrate');
      }

      if (res.damageToTargets > 0) {
        soundEngine.playHit();
        setEnemies((prev) => {
          const next = prev.map((enemy) => {
            if (enemy.hp <= 0) return enemy;
            const affected =
              card.starPower.target === 'all-enemies' ||
              (target && enemy.instanceId === target.instanceId);
            if (!affected) return enemy;

            const effDef = res.ignoresDefense
              ? 0
              : Math.max(0, enemy.spec.def - enemy.defDebuff);
            const dmg = Math.max(1, res.damageToTargets - effDef);
            pushPopup(enemy.instanceId, `-${dmg}!`, card.accentColor);

            return {
              ...enemy,
              hp: Math.max(0, enemy.hp - dmg),
              defDebuff: res.defDropAmount > 0 ? res.defDropAmount : enemy.defDebuff,
              defDebuffTurns: res.defDropTurns > 0 ? res.defDropTurns : enemy.defDebuffTurns,
              burnTurns: res.burnTurns > 0 ? res.burnTurns : enemy.burnTurns,
              burnDamage: res.burnDamagePerTurn > 0 ? res.burnDamagePerTurn : enemy.burnDamage,
              stunnedTurns: res.stunTarget ? 1 : enemy.stunnedTurns,
              anim: 'hurt' as RigAnimationState,
            };
          });
          enemiesRef.current = next;
          return next;
        });
      }

      schedule(() => {
        setSpiritFlash(null);
        setAllHeroAnims('idle');
        setEnemies((prev) => prev.map((e) => ({ ...e, anim: 'idle' })));
        advanceAfterHeroAction(castingActorId);
      }, 780);
    }, 520);
  };

  // Keyboard bindings for Action Command, Guard Spacebar, and [Q] Rotate Front
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (inputBlocked) return;
      if (e.code === 'Space' && !e.repeat) {
        if (phase === 'action-command' && actionCmdRef.current) {
          e.preventDefault();
          resolveActionCommand(actionCmdRef.current, true);
        } else if (phase === 'enemy-telegraph' && guardPromptRef.current) {
          e.preventDefault();
          handlePressGuard();
        }
      } else if (e.code === 'KeyQ' && !e.repeat && phase === 'player-turn') {
        e.preventDefault();
        handleRotateFormation();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inputBlocked, phase, resolveActionCommand, handlePressGuard, handleRotateFormation]);

  // Display order left-to-right: Back hero on left, Front hero (+1 ATK) on right facing enemies
  const stageDisplayOrder = useMemo(
    () => [...partyFormation.order].reverse(),
    [partyFormation.order]
  );

  const activeAttackBonus = getFormationAttackBonus(partyFormation, activeActorId);
  const canRelayTurn =
    phase === 'player-turn' &&
    Boolean(activeHeroState && activeHeroState.hp > 0 && !activeHeroState.hasActed) &&
    Boolean(teammateState && teammateState.hp > 0 && teammateState.hasActed);

  return (
    <div
      className="relative w-screen h-screen overflow-hidden bg-[#120918] flex flex-col justify-between select-none"
      data-testid="battle-stage-scene"
    >
      {/* === TOP SANDBOX HEADER BAR === */}
      <header className="relative z-40 px-4 py-3 bg-[#170d23]/95 border-b-[3px] border-stone-950 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              soundEngine.playDoorTransition();
              onBackToGallery();
            }}
            className="paper-btn px-3 py-1.5 rounded-md bg-stone-800 hover:bg-stone-700 text-stone-100 font-display font-bold text-xs flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Gallery</span>
          </button>

          {/* Enemy Spawner Controls */}
          <div className="flex items-center gap-1.5 pl-2 border-l border-stone-800">
            <button
              type="button"
              onClick={() => spawnSingleEnemy('chicken')}
              className="paper-btn px-2.5 py-1.5 rounded-md bg-stone-900 hover:bg-stone-800 text-stone-200 text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              Spawn Chicken
            </button>
            <button
              type="button"
              onClick={() => spawnSingleEnemy('richie')}
              className="paper-btn px-2.5 py-1.5 rounded-md bg-stone-900 hover:bg-stone-800 text-stone-200 text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              Spawn Richie
            </button>
            <button
              type="button"
              onClick={() => spawnSingleEnemy('piggie')}
              className="paper-btn px-2.5 py-1.5 rounded-md bg-stone-900 hover:bg-stone-800 text-stone-200 text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              Spawn Piggie
            </button>
            <button
              type="button"
              onClick={spawnTrioWave}
              className="paper-btn px-2.5 py-1.5 rounded-md bg-red-600 hover:bg-red-500 text-stone-50 text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              Spawn Trio Wave
            </button>
            <button
              type="button"
              onClick={spawnDarkCarnivalWave}
              className="paper-btn px-2.5 py-1.5 rounded-md bg-purple-700 hover:bg-purple-600 text-amber-200 text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              Dark Carnival Wave
            </button>
          </div>
        </div>

        {/* Party Stats + Utility Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={refillSandbox}
            className="paper-btn px-3 py-1.5 rounded-md bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-display font-bold text-xs flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refill Sandbox (700 CP)</span>
          </button>

          <button
            type="button"
            onClick={onOpenCustomization}
            aria-label="Open Customization Studio"
            className="paper-btn px-3 py-1.5 rounded-md bg-amber-400 hover:bg-amber-300 text-stone-950 font-display font-bold text-xs flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Customize [C]</span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleMute();
            }}
            aria-label={config.sfxEnabled ? 'Mute sound effects' : 'Unmute sound effects'}
            className="paper-btn w-8 h-8 rounded-md bg-stone-900 hover:bg-stone-800 text-stone-200 flex items-center justify-center cursor-pointer"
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
            className="paper-btn w-8 h-8 rounded-md bg-stone-900 hover:bg-stone-800 text-stone-200 flex items-center justify-center cursor-pointer"
          >
            <Pause className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* === CENTER THEATRICAL TTYD STAGE (Camera Trauma Shake Target) === */}
      <main
        ref={stageShakeRef}
        className="relative flex-1 overflow-hidden flex flex-col justify-between will-change-transform"
      >
        {softTintActive && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 bg-purple-500/15 transition-opacity duration-200"
          />
        )}
        {/* Macabre Dark Carnival Theatrical Backdrop, Clockwork Gears, Smoke & Spotlight */}
        <CarnivalStageBackdrop
          variant="battle"
          spotlightSide={
            spotlightSide === 'party'
              ? 'left'
              : spotlightSide === 'enemies'
                ? 'right'
                : 'center'
          }
          glitchPulseKey={glitchPulseKey}
        />

        {/* Left & Right Red Velvet Stage Curtains */}
        <div
          className="stage-curtain-sway absolute inset-y-0 left-0 w-16 md:w-28 z-20 pointer-events-none border-r-4 border-stone-950"
          style={{
            background:
              'repeating-linear-gradient(90deg, #691019 0px, #991b1b 16px, #580c14 32px)',
          }}
        />
        <div
          className="stage-curtain-sway absolute inset-y-0 right-0 w-16 md:w-28 z-20 pointer-events-none border-l-4 border-stone-950"
          style={{
            background:
              'repeating-linear-gradient(90deg, #580c14 0px, #991b1b 16px, #691019 32px)',
          }}
        />

        {/* Top Stage Status Strip (Individual Hero HP / Shared FP & CP + Turn Banner) */}
        <div className="relative z-30 pt-3 px-20 md:px-32 flex flex-wrap items-center justify-between gap-3">
          {/* Bug Fables Multi-Protagonist Party Stat Plaque */}
          <div className="paper-card-panel rounded-lg px-4 py-2 bg-[#1a1029]/95 flex items-center gap-4">
            {PROTAGONIST_ROSTER.map((spec) => {
              const st = partyFormation.heroes[spec.id];
              const isFront = partyFormation.order[0] === spec.id;
              return (
                <div key={spec.id} className="flex flex-col">
                  <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider">
                    <span style={{ color: spec.badgeColor }}>{spec.shortName}</span>
                    {isFront && (
                      <span className="text-amber-300 font-extrabold">FRONT</span>
                    )}
                  </div>
                  <div className="font-mono-num font-extrabold text-base text-stone-100 leading-tight">
                    {st.hp} <span className="text-xs text-stone-400">/ {st.maxHp}</span>
                  </div>
                </div>
              );
            })}
            <div className="h-7 w-px bg-stone-800" />
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-sky-400">FP</div>
              <div className="font-mono-num font-extrabold text-base text-stone-100 leading-tight">
                {fp} <span className="text-xs text-stone-400">/ {maxFp}</span>
              </div>
            </div>
            <div className="h-7 w-px bg-stone-800" />
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                Carnival Power
              </div>
              <div className="font-mono-num font-extrabold text-base text-amber-300 leading-tight">
                {cp} <span className="text-xs text-stone-400">/ {maxCp}</span>
              </div>
            </div>
            {partyShield > 0 && (
              <>
                <div className="h-7 w-px bg-stone-800" />
                <div className="flex items-center gap-1.5 text-sky-300 font-bold text-xs">
                  <Shield className="w-4 h-4" />
                  <span>
                    +{partyShield} DEF ({partyShieldTurns}t)
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Announcer Banner */}
          <div className="flex-1 min-w-[260px] max-w-xl paper-card-panel rounded-lg px-4 py-2 bg-[#0f0918]/95 text-sm font-semibold text-stone-100">
            {battleBanner}
          </div>
        </div>

        {/* === ACTORS ON WOODEN STAGE === */}
        <div
          ref={stageActorsRef}
          className="relative z-20 flex-1 flex items-end justify-between px-20 md:px-36 pb-10"
        >
          {/* LEFT: Bug Fables Dual-Protagonist Party (Back Left -> Front Right facing enemies) */}
          <div className="relative flex items-end gap-4 md:gap-6">
            {/* Shared Party Floating Popups */}
            {popups
              .filter((p) => p.target === 'party')
              .map((p) => (
                <div
                  key={p.id}
                  className="damage-popup-rise pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 font-display font-extrabold text-2xl paper-text-stroke whitespace-nowrap z-40"
                  style={{ color: p.color }}
                >
                  {p.text}
                </div>
              ))}

            {stageDisplayOrder.map((heroId) => {
              const spec = getProtagonistSpec(heroId);
              const heroState = partyFormation.heroes[heroId];
              const isFront = partyFormation.order[0] === heroId;
              const isActive = phase === 'player-turn' && activeActorId === heroId && heroState.hp > 0 && !heroState.hasActed;
              const canSelect = phase === 'player-turn' && heroState.hp > 0 && !heroState.hasActed;
              const rig = rigs[heroId];

              return (
                <button
                  key={heroId}
                  type="button"
                  disabled={!canSelect}
                  onClick={() => {
                    if (!canSelect) return;
                    setPartyFormation((prev) => ({ ...prev, activeActorId: heroId }));
                    setBattleBanner(
                      `${spec.name} selected! Choose ${spec.primaryMove.name}, ${spec.skillMove.name}, or Relay Turn.`
                    );
                  }}
                  data-testid={`battle-hero-${heroId}`}
                  data-formation-role={isFront ? 'front' : 'back'}
                  data-active-actor={isActive ? 'true' : 'false'}
                  className={`relative flex flex-col items-center transition-all ${
                    canSelect ? 'cursor-pointer' : 'cursor-default'
                  } ${
                    heroState.hp <= 0
                      ? 'opacity-35 grayscale scale-95'
                      : heroState.hasActed && phase === 'player-turn'
                        ? 'opacity-75'
                        : 'opacity-100'
                  }`}
                >
                  {/* Individual Protagonist Popups */}
                  {popups
                    .filter((p) => p.target === heroId)
                    .map((p) => (
                      <div
                        key={p.id}
                        className="damage-popup-rise pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 font-display font-extrabold text-2xl paper-text-stroke whitespace-nowrap z-40"
                        style={{ color: p.color }}
                      >
                        {p.text}
                      </div>
                    ))}

                  {/* Active Actor Pointer */}
                  {isActive && (
                    <div
                      className="mb-1 px-2 py-0.5 rounded text-stone-950 border-2 border-stone-950 font-display font-extrabold text-[11px] shadow"
                      style={{ backgroundColor: spec.badgeColor }}
                    >
                      ACTING ▼
                    </div>
                  )}

                  <div
                    ref={(el) => {
                      heroWrapRefs.current[heroId] = el;
                    }}
                    className="relative z-30"
                    style={{ transformOrigin: '50% 100%' }}
                  >
                    {rig && (
                      <PaperDollRig
                        rig={rig}
                        facing="right"
                        animation={heroState.hp > 0 ? heroAnims[heroId] : 'hurt'}
                        width={isFront ? 132 : 120}
                        height={isFront ? 152 : 138}
                        strokeWidthOverride={config.rigVisualOverrides.strokeWidth}
                        stickerBorderOverride={config.rigVisualOverrides.stickerBorderWidth}
                        flipDurationMs={config.rigVisualOverrides.flipDurationMs}
                        hidePartIds={
                          heroId === 'partner-shaggy-2-dope' && Boolean(renderedBattleArc)
                            ? ['frontProp']
                            : undefined
                        }
                      />
                    )}
                  </div>

                  {/* Individual Protagonist Formation & HP Plaque */}
                  <div
                    className={`mt-1.5 w-40 paper-card-panel rounded-md px-2.5 py-1.5 bg-[#150d22] text-left transition-colors ${
                      isActive ? 'ring-2 ring-amber-400' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider">
                      <span className={isFront ? 'text-amber-300' : 'text-stone-400'}>
                        {isFront ? 'FRONT +1 ATK' : 'BACK ROW'}
                      </span>
                      <span
                        className={
                          heroState.hp <= 0
                            ? 'text-rose-400'
                            : heroState.hasActed
                              ? 'text-stone-500'
                              : heroState.exhaustionPenalty > 0
                                ? 'text-sky-300'
                                : 'text-emerald-400'
                        }
                      >
                        {heroState.hp <= 0
                          ? 'KO'
                          : heroState.hasActed
                            ? 'DONE'
                            : heroState.exhaustionPenalty > 0
                              ? `RELAY -${heroState.exhaustionPenalty}`
                              : 'READY'}
                      </span>
                    </div>
                    <div className="mt-0.5 flex items-center justify-between text-xs font-bold">
                      <span className="text-stone-100 truncate">{spec.name}</span>
                      <span className="font-mono-num text-amber-300">
                        {heroState.hp}/{heroState.maxHp}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-full bg-stone-900 rounded-sm overflow-hidden border border-stone-800">
                      <div
                        className="h-full transition-all duration-200"
                        style={{
                          width: `${Math.round((heroState.hp / heroState.maxHp) * 100)}%`,
                          backgroundColor: spec.accentColor,
                        }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: Enemy Roster (Click to Target) */}
          <div className="flex items-end gap-4 md:gap-7">
            {enemies.map((enemy) => {
              const alive = enemy.hp > 0;
              const isSelected = alive && enemy.instanceId === selectedEnemyId;
              const rig = rigs[enemy.spec.rigId];
              const effectiveDef = Math.max(0, enemy.spec.def - enemy.defDebuff);

              return (
                <button
                  key={enemy.instanceId}
                  type="button"
                  disabled={!alive}
                  onClick={() => setSelectedEnemyId(enemy.instanceId)}
                  aria-label={`Target ${enemy.spec.name}, ${enemy.hp} of ${enemy.maxHp} HP`}
                  className={`relative flex flex-col items-center transition-all cursor-pointer ${
                    alive ? 'opacity-100' : 'opacity-25 scale-90 grayscale'
                  }`}
                >
                  {/* Floating Damage Popups */}
                  {popups
                    .filter((p) => p.target === enemy.instanceId)
                    .map((p) => (
                      <div
                        key={p.id}
                        className="damage-popup-rise pointer-events-none absolute -top-12 left-1/2 font-display font-extrabold text-2xl paper-text-stroke whitespace-nowrap z-40"
                        style={{ color: p.color }}
                      >
                        {p.text}
                      </div>
                    ))}

                  {/* Target Pointer Arrow */}
                  {isSelected && (
                    <div className="mb-1 px-2 py-0.5 rounded bg-amber-400 text-stone-950 border-2 border-stone-950 font-display font-extrabold text-[11px] shadow">
                      TARGET ▼
                    </div>
                  )}

                  <div
                    ref={(el) => {
                      enemyWrapRefs.current[enemy.instanceId] = el;
                    }}
                    className="relative z-20"
                    style={{ transformOrigin: '50% 100%' }}
                  >
                    {enemy.cutoutSrc ? (
                      <CutoutSpriteActor
                        src={enemy.cutoutSrc}
                        label={enemy.spec.name}
                        facing="left"
                        anim={alive ? enemy.anim : 'hurt'}
                        width={122}
                        height={142}
                        accentColor={enemy.spec.accentColor}
                      />
                    ) : (
                      rig && (
                        <PaperDollRig
                          rig={rig}
                          facing="left"
                          animation={alive ? enemy.anim : 'hurt'}
                          width={122}
                          height={142}
                          strokeWidthOverride={config.rigVisualOverrides.strokeWidth}
                          stickerBorderOverride={config.rigVisualOverrides.stickerBorderWidth}
                          flipDurationMs={config.rigVisualOverrides.flipDurationMs}
                        />
                      )
                    )}
                  </div>

                  {/* Enemy HP & Tattle Info Bar */}
                  <div className="mt-1.5 w-44 paper-card-panel rounded-md px-2.5 py-1.5 bg-[#150d22] text-left">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-stone-100 truncate">{enemy.spec.name}</span>
                      <span className="font-mono-num text-amber-300">
                        {enemy.hp}/{enemy.maxHp}
                      </span>
                    </div>
                    <div className="mt-1 h-2 w-full bg-stone-900 rounded-sm overflow-hidden border border-stone-800">
                      <div
                        className="h-full transition-all duration-200"
                        style={{
                          width: `${Math.round((enemy.hp / enemy.maxHp) * 100)}%`,
                          backgroundColor: enemy.spec.accentColor,
                        }}
                      />
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[10px] font-mono-num text-stone-400">
                      <span>ATK {enemy.spec.atk}</span>
                      <span>
                        DEF {effectiveDef}
                        {enemy.defDebuff > 0 ? ' (-2)' : ''}
                      </span>
                      {enemy.burnTurns > 0 && <span className="text-orange-400">BURN</span>}
                      {enemy.stunnedTurns > 0 && <span className="text-emerald-400">STUN</span>}
                    </div>
                    {enemy.tattled && (
                      <div className="mt-1 pt-1 border-t border-stone-800 text-[10px] text-purple-300 font-semibold leading-tight">
                        {enemy.spec.weaknessTag}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* === BATTLE STAGE ATTACK VFX OVERLAY (OPEN FAYGO ARC, BOOT PUNT, CLEAVE & SPLASHES) === */}
          <div className="pointer-events-none absolute inset-0 overflow-visible z-40">
            {stageBootBurst && (
              <BootPuntBurstVfx
                x={stageBootBurst.x}
                y={stageBootBurst.y}
                dir={1}
                mode="stage"
              />
            )}

            {stageCleaveVfx && (
              <div
                data-testid="battle-hatchet-cleave"
                aria-hidden="true"
                className="pointer-events-none absolute"
                style={{
                  left: Math.round(stageCleaveVfx.x - 66),
                  top: Math.round(stageCleaveVfx.y - 66),
                }}
              >
                <div className="pm-hatchet-cleave-vfx">
                  <svg
                    viewBox="0 0 116 116"
                    width="132"
                    height="132"
                    shapeRendering="geometricPrecision"
                    style={{ filter: 'drop-shadow(0 4px 0 #140d14)' }}
                  >
                    <path
                      d="M14 10 C72 4 106 42 94 98 C72 72 56 44 14 32 Z"
                      fill="#ef4444"
                      stroke="#140d14"
                      strokeWidth="3.6"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M24 20 C62 18 86 44 80 78 C62 58 50 38 24 30 Z"
                      fill="#fde047"
                      stroke="none"
                    />
                    <path
                      d="M36 24 C62 24 78 44 74 66 C62 52 52 38 36 30 Z"
                      fill="#ffffff"
                      stroke="none"
                    />
                    <polygon
                      points="88,76 94,64 98,76 110,78 99,85 103,97 92,89 81,96 85,84 74,78"
                      fill="#fef08a"
                      stroke="#140d14"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            )}

            {stageSplashes.map((sp) => (
              <SodaSplashBurstVfx key={sp.id} x={sp.x} y={sp.y} mode="stage" />
            ))}

            {renderedBattleArc && (
              <>
                {renderedBattleArc.sprayDrops.map((drop) => {
                  const life = Math.max(0, 1 - drop.ageSec / Math.max(0.05, drop.maxAgeSec));
                  const size = Math.max(5, Math.round(drop.radius * 2.5));
                  return (
                    <div
                      key={`battle-spray-${drop.id}`}
                      data-testid="battle-faygo-spray-drop"
                      aria-hidden="true"
                      className="pointer-events-none absolute rounded-full border-[1.8px] border-[#140d14]"
                      style={{
                        left: Math.round(drop.x - size / 2),
                        top: Math.round(drop.y - size / 2),
                        width: size,
                        height: size,
                        backgroundColor: drop.color,
                        opacity: Number(Math.min(1, life * 1.25).toFixed(2)),
                        transform: `scale(${(0.55 + 0.55 * life).toFixed(2)})`,
                      }}
                    />
                  );
                })}
                {!renderedBattleArc.impacted && (
                  <div
                    data-testid="battle-faygo-bottle"
                    aria-hidden="true"
                    className="pointer-events-none absolute"
                    style={{
                      left: Math.round(renderedBattleArc.x - 27),
                      top: Math.round(renderedBattleArc.y - 34),
                      transform: `rotate(${Math.round(renderedBattleArc.rotationDeg)}deg)`,
                      transformOrigin: '50% 50%',
                    }}
                  >
                    <OpenFaygoBottleSvg width={54} height={68} />
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Wooden Stage Planks Floor + Amber Footlights Apron */}
        <div
          className="relative z-10 h-16 border-t-[4px] border-stone-950"
          style={{
            background:
              'repeating-linear-gradient(90deg, #5c341d 0px, #5c341d 96px, #472512 96px, #472512 100px)',
            boxShadow: 'inset 0 8px 18px rgba(0,0,0,0.48)',
          }}
        >
          {/* Warm Amber Theatrical Footlight Bulbs */}
          <div className="pointer-events-none absolute inset-x-16 -top-2 flex items-center justify-around">
            {Array.from({ length: 9 }).map((_, idx) => (
              <span
                key={idx}
                className="pm-marquee-bulb w-3 h-2 rounded-t-full bg-amber-300 border border-stone-950 shadow-[0_-4px_12px_rgba(253,224,71,0.75)]"
              />
            ))}
          </div>
        </div>

        {/* Macabre TTYD Paper-Cutout Audience Pit (Pointer-Safe, Below Overlays) */}
        <MacabreAudienceRow mood={audienceMood} />

        {/* === CENTER INTERACTIVE OVERLAYS (Action Command / Guard / Spirit Flash / Victory) === */}
        {actionCmd && (
          <div className="absolute inset-x-0 top-[17%] z-40 flex justify-center px-4">
            <div className="paper-card-panel rounded-xl bg-[#191029] p-4 w-full max-w-md space-y-3 text-center">
              <div className="font-display font-extrabold text-lg text-amber-300">
                Action Command — Hit inside the GREEN zone!
              </div>
              <div className="relative h-7 rounded-md bg-stone-900 border-2 border-stone-950 overflow-hidden">
                {/* Green Sweet Spot */}
                <div
                  className="absolute inset-y-0 bg-emerald-500/80 border-x-2 border-emerald-200"
                  style={{
                    left: `${actionCmd.sweetStart * 100}%`,
                    width: `${(actionCmd.sweetEnd - actionCmd.sweetStart) * 100}%`,
                  }}
                />
                {/* Sliding Cursor */}
                <div
                  className="absolute inset-y-0 w-2.5 bg-amber-300 border border-stone-950 shadow"
                  style={{ left: `calc(${actionCmd.progress * 100}% - 5px)` }}
                />
              </div>
              <button
                type="button"
                onClick={() => resolveActionCommand(actionCmd, true)}
                className="w-full paper-btn py-2.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-stone-950 font-display font-extrabold text-base cursor-pointer"
              >
                {(() => {
                  const spec = getProtagonistSpec(actionCmd.actorId);
                  const move =
                    actionCmd.moveSlot === 'primary' ? spec.primaryMove : spec.skillMove;
                  return move.actionButtonLabel;
                })()}
              </button>
            </div>
          </div>
        )}

        {guardPrompt && (
          <div className="absolute inset-x-0 top-[17%] z-40 flex justify-center px-4">
            <div className="paper-card-panel rounded-xl bg-[#240d16] p-4 w-full max-w-md space-y-3 text-center">
              <div className="font-display font-extrabold text-base text-rose-300">
                {guardPrompt.warningText}
              </div>
              <div className="relative h-7 rounded-md bg-stone-950 border-2 border-stone-950 overflow-hidden">
                {/* Standard Guard Zone */}
                <div
                  className="absolute inset-y-0 bg-emerald-500/75"
                  style={{
                    left: `${guardPrompt.guardStartRatio * 100}%`,
                    width: `${(guardPrompt.superguardStartRatio - guardPrompt.guardStartRatio) * 100}%`,
                  }}
                />
                {/* Tight Superguard Zone */}
                <div
                  className="absolute inset-y-0 bg-sky-400"
                  style={{
                    left: `${guardPrompt.superguardStartRatio * 100}%`,
                    width: `${(1 - guardPrompt.superguardStartRatio) * 100}%`,
                  }}
                />
                {/* Advancing Progress Fill */}
                <div
                  className="absolute inset-y-0 left-0 bg-amber-400/50 border-r-[3px] border-stone-50"
                  style={{ width: `${(guardPrompt.elapsedMs / guardPrompt.durationMs) * 100}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold text-stone-300">
                <span>Green = GUARD (-1 DMG)</span>
                <span className="text-sky-300">Blue = SUPERGUARD (0 DMG + 1 Counter)</span>
              </div>
              <button
                type="button"
                onClick={handlePressGuard}
                className="w-full paper-btn py-2.5 rounded-lg bg-sky-400 hover:bg-sky-300 text-stone-950 font-display font-extrabold text-base cursor-pointer"
              >
                GUARD / SUPERGUARD [Space]
              </button>
            </div>
          </div>
        )}

        {spiritFlash && (
          <div className="spirit-banner-flash pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center bg-black/55 px-6">
            <div className="flex items-center justify-center gap-2 mb-3">
              {spiritFlash.card.isDualSpirit &&
              spiritFlash.card.spiritRigIds.includes('spirit-jeckel-jake') &&
              spiritFlash.card.spiritRigIds.includes('spirit-jeckel-jack') &&
              rigs['spirit-jeckel-jake'] &&
              rigs['spirit-jeckel-jack'] ? (
                <JeckelBrothersTandem
                  jakeRig={rigs['spirit-jeckel-jake']}
                  jackRig={rigs['spirit-jeckel-jack']}
                  animation="float"
                  width={284}
                  height={184}
                  strokeWidthOverride={config.rigVisualOverrides.strokeWidth}
                  stickerBorderOverride={config.rigVisualOverrides.stickerBorderWidth}
                />
              ) : (
                spiritFlash.card.spiritRigIds.map((rigId, idx) => {
                  const rig = rigs[rigId];
                  if (!rig) return null;
                  return (
                    <PaperDollRig
                      key={rigId}
                      rig={rig}
                      animation="float"
                      width={136}
                      height={158}
                      animationDelayMs={idx * 250}
                      strokeWidthOverride={config.rigVisualOverrides.strokeWidth}
                      stickerBorderOverride={config.rigVisualOverrides.stickerBorderWidth}
                    />
                  );
                })
              )}
            </div>
            <div
              className="paper-card-panel rounded-xl px-6 py-3 text-center"
              style={{ backgroundColor: spiritFlash.card.accentColor }}
            >
              <div className="font-marquee text-lg sm:text-xl text-stone-950">
                {spiritFlash.card.starPower.name}
              </div>
              <div className="text-sm font-bold text-stone-950/90 mt-1">{spiritFlash.summary}</div>
            </div>
          </div>
        )}

        {(phase === 'victory' || phase === 'defeat') && (
          <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/60 p-4">
            <div className="paper-card-panel rounded-xl bg-[#181028] p-6 max-w-md w-full text-center space-y-4">
              <h2
                className={`font-marquee text-xl sm:text-2xl ${
                  phase === 'victory' ? 'text-amber-300' : 'text-rose-400'
                }`}
              >
                {phase === 'victory' ? 'Stage Cleared!' : 'Curtain Call'}
              </h2>
              <p className="text-sm text-stone-300">
                {phase === 'victory'
                  ? 'Every foe on the Midway Stage has been defeated. Spawn a Trio Wave or test the Dark Carnival Wave!'
                  : 'Your party ran out of HP. Refill the sandbox to restore HP, FP, and 700 Carnival Power.'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    refillSandbox();
                    spawnTrioWave();
                  }}
                  className="paper-btn px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 font-display font-bold text-sm cursor-pointer"
                >
                  Fight Trio Wave
                </button>
                <button
                  type="button"
                  onClick={() => {
                    refillSandbox();
                    spawnDarkCarnivalWave();
                  }}
                  className="paper-btn px-4 py-2 rounded-lg bg-purple-700 hover:bg-purple-600 text-amber-200 font-display font-bold text-sm cursor-pointer"
                >
                  Dark Carnival Wave
                </button>
                <button
                  type="button"
                  onClick={onBackToGallery}
                  className="paper-btn px-4 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-100 font-display font-bold text-sm cursor-pointer"
                >
                  Return to Gallery
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* === BOTTOM COMBAT DOCK: CORE MOVES + 7 JOKER'S CARD STAR SPIRIT POWERS === */}
      <section className="relative z-40 bg-[#150d22] border-t-[3px] border-stone-950 px-4 py-3 space-y-2.5">
        {/* Row 1: Bug Fables Active Protagonist Moves + Rotate Front + Turn Relay */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {/* Active Hero Indicator */}
            <div
              className="px-3 py-1.5 rounded-md border-2 border-stone-950 bg-[#221438] text-xs font-display font-extrabold uppercase tracking-wider flex items-center gap-1.5"
              data-testid="battle-active-hero-label"
            >
              <span
                className="w-2.5 h-2.5 rounded-sm border border-stone-950 shrink-0"
                style={{ backgroundColor: activeHeroSpec.accentColor }}
              />
              <span className="text-stone-100">{activeHeroSpec.shortName}</span>
              {activeAttackBonus !== 0 && (
                <span className={activeAttackBonus > 0 ? 'text-amber-300' : 'text-sky-300'}>
                  {activeAttackBonus > 0 ? `+${activeAttackBonus} ATK` : `${activeAttackBonus} ATK`}
                </span>
              )}
            </div>

            {/* Primary Signature Move (0 FP) */}
            <button
              type="button"
              data-testid="battle-primary-move-btn"
              disabled={
                phase !== 'player-turn' ||
                livingEnemies.length === 0 ||
                !activeHeroState ||
                activeHeroState.hp <= 0 ||
                activeHeroState.hasActed
              }
              onClick={(e) => {
                e.currentTarget.blur();
                startHeroMove('primary');
              }}
              title={activeHeroSpec.primaryMove.description}
              className="paper-btn px-4 py-2 rounded-lg text-stone-950 font-display font-extrabold text-sm flex items-center gap-2 whitespace-nowrap cursor-pointer"
              style={{
                backgroundColor:
                  activeActorId === 'partner-violent-j' ? '#f59e0b' : '#a3e635',
              }}
            >
              {activeActorId === 'partner-violent-j' ? (
                <Zap className="w-4 h-4" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              <span>
                {activeHeroSpec.primaryMove.name} · 0 FP
              </span>
            </button>

            {/* Signature FP Skill Move */}
            <button
              type="button"
              data-testid="battle-skill-move-btn"
              disabled={
                phase !== 'player-turn' ||
                livingEnemies.length === 0 ||
                !activeHeroState ||
                activeHeroState.hp <= 0 ||
                activeHeroState.hasActed ||
                fp < activeHeroSpec.skillMove.fpCost
              }
              onClick={(e) => {
                e.currentTarget.blur();
                startHeroMove('skill');
              }}
              title={activeHeroSpec.skillMove.description}
              className="paper-btn px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-stone-50 font-display font-extrabold text-sm flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Flame className="w-4 h-4" />
              <span>
                {activeHeroSpec.skillMove.name} · {activeHeroSpec.skillMove.fpCost} FP
                {activeHeroSpec.skillMove.targetAll ? ' (ALL)' : ''}
              </span>
            </button>

            {/* Tattle */}
            <button
              type="button"
              disabled={phase !== 'player-turn' || livingEnemies.length === 0}
              onClick={(e) => {
                e.currentTarget.blur();
                handleHeroTattle();
              }}
              className="paper-btn px-3.5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-stone-50 font-display font-extrabold text-sm flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Tattle · 0 FP</span>
            </button>

            {/* Rotate Front (+1 ATK) */}
            <button
              type="button"
              data-testid="battle-rotate-front-btn"
              disabled={phase !== 'player-turn'}
              onClick={(e) => {
                e.currentTarget.blur();
                handleRotateFormation();
              }}
              aria-label="Rotate Front protagonist for +1 ATK"
              className="paper-btn px-3 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-amber-300 font-display font-extrabold text-xs sm:text-sm flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Repeat className="w-4 h-4" />
              <span>Rotate Front [Q]</span>
            </button>

            {/* Bug Fables Turn Relay */}
            <button
              type="button"
              data-testid="battle-relay-turn-btn"
              disabled={!canRelayTurn}
              onClick={(e) => {
                e.currentTarget.blur();
                handleRelayTurn();
              }}
              title={
                canRelayTurn
                  ? `Pass ${activeHeroSpec.shortName}'s turn to ${teammateSpec.name} (-1 ATK exhaustion)`
                  : `Act with ${teammateSpec.shortName} first, then Relay ${activeHeroSpec.shortName}'s turn to let them strike again!`
              }
              className="paper-btn px-3 py-2 rounded-lg bg-sky-700 hover:bg-sky-600 text-stone-50 font-display font-extrabold text-xs sm:text-sm flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Forward className="w-4 h-4" />
              <span>Relay → {teammateSpec.shortName}</span>
            </button>
          </div>

          <span className="text-xs font-medium text-stone-400">
            Click a protagonist to switch order · Spacebar triggers Action Command & Guard
          </span>
        </div>

        {/* Row 2: 7 First Deck Joker's Card Star Spirit Powers Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {cards.map((card) => {
            const canCast =
              phase === 'player-turn' &&
              cp >= card.starPower.cpCost &&
              (card.starPower.target === 'party' || livingEnemies.length > 0);
            return (
              <button
                key={card.id}
                type="button"
                disabled={!canCast}
                onClick={() => handleSummonSpirit(card)}
                title={card.starPower.description}
                className="paper-btn rounded-lg p-2 text-left bg-[#1f1433] hover:bg-[#2a1b45] transition-colors cursor-pointer flex flex-col justify-between"
                style={{
                  borderColor: canCast ? card.accentColor : '#292524',
                }}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className="font-mono-num text-[10px] font-bold"
                    style={{ color: card.secondaryColor }}
                  >
                    #{card.order}
                  </span>
                  <span className="font-mono-num text-[10px] font-bold text-amber-300">
                    {card.starPower.cpCost} CP
                  </span>
                </div>
                <div className="font-display font-bold text-xs text-stone-100 leading-tight mt-0.5 truncate">
                  {card.starPower.name}
                </div>
                <div className="text-[10px] text-stone-400 truncate mt-0.5">{card.title}</div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
