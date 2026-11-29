import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  RefreshCw,
  Shield,
  Sliders,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
  BookOpen,
  Pause,
} from 'lucide-react';
import type { RigRegistryMap } from '../assets/rigs/rigRegistry';
import enemiesFile from '../data/enemies.json';
import mechanicsData from '../data/paperMarioMechanics.json';
import type {
  CustomizationConfig,
  EnemyId,
  EnemySpec,
  JokerCardSpirit,
  PaperMarioMechanicsConfig,
  RigAnimationState,
} from '../types/game';
import {
  applyBurnTick,
  calculateEnemyAttackDamage,
  calculatePlayerAttack,
  evaluateGuardTiming,
  resolveSpiritPower,
} from '../utils/battleMath';
import { soundEngine } from '../utils/soundEngine';
import { JeckelBrothersTandem } from '../components/JeckelBrothersTandem';
import { PaperDollRig } from '../components/PaperDollRig';
import { CarnivalStageBackdrop } from '../components/CarnivalStageBackdrop';
import { MacabreAudienceRow, type AudienceMood } from '../components/MacabreAudienceRow';
import { CutoutSpriteActor } from '../components/CutoutSpriteActor';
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
  target: 'party' | string; // 'party' or enemy instanceId
  text: string;
  color: string;
}

interface ActionCommandState {
  moveType: 'jump' | 'faygo';
  targetId: string;
  progress: number; // 0..1
  sweetStart: number;
  sweetEnd: number;
}

interface GuardPromptState {
  enemyId: string;
  enemyName: string;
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
  inputBlocked: boolean;
  onBackToGallery: () => void;
  onOpenDialogue: (dialogueId: string) => void;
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
  inputBlocked,
  onBackToGallery,
  onOpenDialogue,
  onOpenCustomization,
  onToggleMute,
  onOpenPause,
}) => {
  const maxHp = mechanics.pillars.pm64.startingHp;
  const maxFp = mechanics.pillars.pm64.startingFp;
  const maxCp = mechanics.combat.maxCarnivalPower;

  const [hp, setHp] = useState(maxHp);
  const [fp, setFp] = useState(maxFp);
  const [cp, setCp] = useState(mechanics.combat.startingCarnivalPower);
  const [partyShield, setPartyShield] = useState(0);
  const [partyShieldTurns, setPartyShieldTurns] = useState(0);

  const [enemies, setEnemies] = useState<ActiveEnemy[]>(() => [
    spawnEnemyInstance(ENEMY_SPECS[0], 'init'),
  ]);
  const [selectedEnemyId, setSelectedEnemyId] = useState<string>('chicken-init');
  const [phase, setPhase] = useState<BattlePhase>('player-turn');
  const [battleBanner, setBattleBanner] = useState<string>(
    'Your Turn! Choose Jump Stomp, Faygo Toss, Violent J Tattle, or a Joker’s Card Power.'
  );

  const [heroAnim, setHeroAnim] = useState<RigAnimationState>('idle');
  const [partnerAnim, setPartnerAnim] = useState<RigAnimationState>('idle');
  const [spotlightSide, setSpotlightSide] = useState<'party' | 'enemies' | 'center'>('party');
  const [audienceMood, setAudienceMood] = useState<AudienceMood>('idle');
  const [glitchPulseKey, setGlitchPulseKey] = useState(0);

  const [actionCmd, setActionCmd] = useState<ActionCommandState | null>(null);
  const [guardPrompt, setGuardPrompt] = useState<GuardPromptState | null>(null);
  const [spiritFlash, setSpiritFlash] = useState<SpiritFlashState | null>(null);
  const [popups, setPopups] = useState<FloatingPopup[]>([]);

  const popupIdRef = useRef(1);
  const timersRef = useRef<number[]>([]);
  const enemiesRef = useRef(enemies);
  enemiesRef.current = enemies;
  const hpRef = useRef(hp);
  hpRef.current = hp;
  const partyShieldRef = useRef(partyShield);
  partyShieldRef.current = partyShield;

  const presetAcWindowMs =
    mechanics.presets[config.paperMarioPreset]?.actionCommandWindowMs ??
    mechanics.combat.actionCommandWindowMs;

  const clearScheduledTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    return () => clearScheduledTimers();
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
    setGlitchPulseKey((k) => k + 1);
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
      setHeroAnim('idle');
      setPartnerAnim('idle');
      setAudienceMood('idle');
      setSpotlightSide('party');
      setPhase('player-turn');
      setBattleBanner(`Spawned ${spec.name} (${spec.maxHp} HP). Your Turn!`);
      if (hpRef.current <= 0) setHp(maxHp);
    },
    [clearScheduledTimers, maxHp]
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
    setHeroAnim('idle');
    setPartnerAnim('idle');
    setAudienceMood('idle');
    setSpotlightSide('party');
    setPhase('player-turn');
    setBattleBanner('Trio Wave Ready! Test multi-target Joker’s Card Star Powers!');
    if (hpRef.current <= 0) setHp(maxHp);
  }, [clearScheduledTimers, maxHp]);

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
    setHeroAnim('idle');
    setPartnerAnim('idle');
    setAudienceMood('hype');
    schedule(() => setAudienceMood('idle'), 950);
    setSpotlightSide('party');
    setPhase('player-turn');
    setBattleBanner('Dark Carnival Wave! Phantom Mask, Switcharms & Cackling Skull take the stage!');
    if (hpRef.current <= 0) setHp(maxHp);
  }, [clearScheduledTimers, maxHp, schedule]);

  const refillSandbox = useCallback(() => {
    setHp(maxHp);
    setFp(maxFp);
    setCp(maxCp);
    setPartyShield(0);
    setPartyShieldTurns(0);
    if (phase === 'defeat') {
      setPhase('player-turn');
      setHeroAnim('idle');
      setAudienceMood('idle');
    }
    soundEngine.playActionNice();
    pushPopup('party', 'MAX HP · FP · 700 CP!', '#fbbf24');
    setBattleBanner('Sandbox refilled to Full HP, Full FP, and 700 Carnival Power!');
  }, [maxHp, maxFp, maxCp, phase, pushPopup]);

  // === END-OF-ROUND STATUS TICKS & ENEMY TURN SEQUENCER ===
  const finishEnemyPhase = useCallback(() => {
    // Decrement player shield and enemy debuffs + process Burn ticks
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
      if (hpRef.current <= 0) {
        setPhase('defeat');
        setHeroAnim('hurt');
        setAudienceMood('gasp');
        setBattleBanner('Curtain Call — Your party fell! Refill Sandbox to jump right back in.');
        return;
      }
      const anyAlive = enemiesRef.current.some((e) => e.hp > 0);
      if (!anyAlive) {
        setPhase('victory');
        setHeroAnim('celebrate');
        setPartnerAnim('celebrate');
        setAudienceMood('cheer');
        soundEngine.playActionNice();
        setBattleBanner('Stage Cleared! Spawn another enemy, Trio Wave, or Dark Carnival Wave.');
        return;
      }
      setSpotlightSide('party');
      setHeroAnim('idle');
      setPartnerAnim('idle');
      setPhase('player-turn');
      setBattleBanner('Your Turn! Pick your next attack or summon a First Deck Spirit.');
    }, burnPopups.length > 0 ? 620 : 180);
  }, [pushPopup, schedule]);

  const runEnemyQueue = useCallback(
    (queueIds: string[], index: number) => {
      if (hpRef.current <= 0) {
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

      // Launch 1100ms telegraph with Guard / Superguard window at the end
      const durationMs = 1100;
      const guardRatio = 1 - mechanics.pillars.ttyd.guardTimingWindowMs / durationMs;
      const superRatio = 1 - mechanics.pillars.ttyd.superguardTimingWindowMs / durationMs;

      setSpotlightSide('enemies');
      setPhase('enemy-telegraph');
      setBattleBanner(enemy.spec.attackWarningText);
      setEnemies((prev) =>
        prev.map((e) => (e.instanceId === enemy.instanceId ? { ...e, anim: 'attack' } : e))
      );

      setGuardPrompt({
        enemyId: enemy.instanceId,
        enemyName: enemy.spec.name,
        warningText: enemy.spec.attackWarningText,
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
      setHeroAnim('celebrate');
      setPartnerAnim('celebrate');
      setAudienceMood('cheer');
      soundEngine.playActionNice();
      setBattleBanner('Stage Cleared! Spawn another enemy, Trio Wave, or Dark Carnival Wave.');
      return;
    }
    enemyQueueRef.current = { ids: aliveIds, index: 0 };
    runEnemyQueue(aliveIds, 0);
  }, [runEnemyQueue]);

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

      const calc = calculateEnemyAttackDamage({
        enemyAtk: attacker.spec.atk,
        guardOutcome: outcome,
        partyShieldBonus: partyShieldRef.current,
        combat: mechanics.combat,
      });

      if (calc.guardOutcome === 'superguard') {
        soundEngine.playActionNice();
        setHeroAnim('guard');
        triggerAudienceMood('cheer', 1100);
        pushPopup('party', 'SUPERGUARD!', '#38bdf8');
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
          `SUPERGUARD! Blocked ${attacker.spec.name}'s ${attacker.spec.attackName} and countered for ${calc.counterDamage}!`
        );
      } else if (calc.guardOutcome === 'guard') {
        soundEngine.playPaperFlip();
        setHeroAnim('guard');
        triggerAudienceMood('cheer', 750);
        pushPopup(
          'party',
          calc.damageTaken > 0 ? `GUARD -${calc.damageTaken}` : 'GUARD BLOCKED!',
          '#4ade80'
        );
        setHp((h) => Math.max(0, h - calc.damageTaken));
        setBattleBanner(`GUARD! Reduced ${attacker.spec.name}'s attack to ${calc.damageTaken} damage.`);
      } else {
        soundEngine.playHit();
        setHeroAnim('hurt');
        triggerAudienceMood('gasp', 950);
        triggerGlitchPulse();
        pushPopup('party', calc.damageTaken > 0 ? `-${calc.damageTaken} HP` : 'SHIELDED!', '#ef4444');
        setHp((h) => Math.max(0, h - calc.damageTaken));
        setBattleBanner(
          `${attacker.spec.name} landed ${attacker.spec.attackName} for ${calc.damageTaken} damage!`
        );
      }

      schedule(() => {
        setHeroAnim('idle');
        setEnemies((prev) => prev.map((e) => ({ ...e, anim: 'idle' })));
        enemyQueueRef.current.index += 1;
        runEnemyQueue(enemyQueueRef.current.ids, enemyQueueRef.current.index);
      }, 620);
    },
    [maxCp, pushPopup, runEnemyQueue, schedule, triggerAudienceMood, triggerGlitchPulse]
  );

  // Drive Guard Telegraph Bar via rAF
  const guardPromptRef = useRef(guardPrompt);
  guardPromptRef.current = guardPrompt;

  useEffect(() => {
    if (phase !== 'enemy-telegraph' || !guardPrompt) return;
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dtMs = Math.min(now - last, 50);
      last = now;
      const cur = guardPromptRef.current;
      if (!cur) return;

      const nextElapsed = cur.elapsedMs + dtMs;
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

  // === PLAYER ACTION COMMAND BAR (Jump Stomp & Faygo Toss) ===
  const actionCmdRef = useRef(actionCmd);
  actionCmdRef.current = actionCmd;

  const resolveActionCommand = useCallback(
    (cmd: ActionCommandState, pressedNow: boolean) => {
      setActionCmd(null);
      setPhase('animating');

      const success =
        pressedNow && cmd.progress >= cmd.sweetStart && cmd.progress <= cmd.sweetEnd;
      const target = enemiesRef.current.find((e) => e.instanceId === cmd.targetId);
      if (!target) {
        setPhase('player-turn');
        return;
      }

      const calc = calculatePlayerAttack({
        moveType: cmd.moveType,
        actionSuccess: success,
        enemyDef: target.spec.def,
        enemyDefDebuff: target.defDebuff,
        combat: mechanics.combat,
      });

      setHeroAnim('attack');
      setSpotlightSide('party');
      if (success) {
        soundEngine.playActionNice();
        triggerAudienceMood('cheer', 1000);
        pushPopup('party', 'NICE! +2 DMG', '#4ade80');
      } else {
        soundEngine.playHit();
      }

      setCp((c) => Math.min(maxCp, c + calc.cpGained));
      setEnemies((prev) =>
        prev.map((e) =>
          e.instanceId === target.instanceId
            ? { ...e, hp: Math.max(0, e.hp - calc.finalDamage), anim: 'hurt' }
            : e
        )
      );

      pushPopup(
        target.instanceId,
        calc.finalDamage > 0 ? `-${calc.finalDamage}!` : '0 (DEF)!',
        calc.finalDamage > 0 ? '#ef4444' : '#a8a29e'
      );

      const moveLabel = cmd.moveType === 'jump' ? 'Jump Stomp' : 'Faygo Toss';
      setBattleBanner(
        `${moveLabel} dealt ${calc.finalDamage} damage to ${target.spec.name}${
          success ? ' (NICE! +100 CP)' : ' (+40 CP)'
        }!`
      );

      schedule(() => {
        setHeroAnim('idle');
        setEnemies((prev) => prev.map((e) => ({ ...e, anim: 'idle' })));
        startEnemyPhase();
      }, 650);
    },
    [maxCp, pushPopup, schedule, startEnemyPhase, triggerAudienceMood]
  );

  useEffect(() => {
    if (phase !== 'action-command' || !actionCmd) return;
    let rafId = 0;
    let last = performance.now();
    const totalBarDurationMs = 950;

    const tick = (now: number) => {
      const dtMs = Math.min(now - last, 50);
      last = now;
      const cur = actionCmdRef.current;
      if (!cur) return;
      const nextProgress = cur.progress + dtMs / totalBarDurationMs;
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

  const startPlayerAttack = (moveType: 'jump' | 'faygo') => {
    if (phase !== 'player-turn') return;
    const target = livingEnemies.find((e) => e.instanceId === selectedEnemyId) ?? livingEnemies[0];
    if (!target) return;

    if (moveType === 'faygo') {
      if (fp < mechanics.combat.faygoTossFpCost) return;
      setFp((prev) => prev - mechanics.combat.faygoTossFpCost);
    }

    const totalBarMs = 950;
    const windowRatio = Math.min(0.42, presetAcWindowMs / totalBarMs);
    const sweetStart = 0.62;
    const sweetEnd = Math.min(0.96, sweetStart + windowRatio);

    setPhase('action-command');
    setSpotlightSide('party');
    setActionCmd({
      moveType,
      targetId: target.instanceId,
      progress: 0,
      sweetStart,
      sweetEnd,
    });
    setBattleBanner(
      moveType === 'jump'
        ? 'Action Command! Press SPACE or click STOMP inside the green zone!'
        : 'Action Command! Press SPACE or click SPLASH inside the green zone!'
    );
  };

  const handleViolentJTattle = () => {
    if (phase !== 'player-turn') return;
    const target = livingEnemies.find((e) => e.instanceId === selectedEnemyId) ?? livingEnemies[0];
    if (!target) return;

    setPartnerAnim('talk');
    setEnemies((prev) =>
      prev.map((e) => (e.instanceId === target.instanceId ? { ...e, tattled: true } : e))
    );
    onOpenDialogue(target.spec.tattleDialogueId);
    schedule(() => setPartnerAnim('idle'), 500);
  };

  const handleSummonSpirit = (card: JokerCardSpirit) => {
    if (phase !== 'player-turn' || cp < card.starPower.cpCost) return;
    const target = livingEnemies.find((e) => e.instanceId === selectedEnemyId) ?? livingEnemies[0];
    if (card.starPower.target === 'single' && !target) return;

    setCp((c) => Math.max(0, c - card.starPower.cpCost));
    setPhase('animating');
    setSpotlightSide('center');
    triggerAudienceMood('hype', 1350);
    triggerGlitchPulse();
    soundEngine.playSpiritSummon();

    const res = resolveSpiritPower(card);
    setSpiritFlash({ card, summary: res.bannerSummary });
    setBattleBanner(res.bannerSummary);

    schedule(() => {
      if (res.healHp > 0 || res.healFp > 0 || res.shieldBonus > 0) {
        if (res.healHp > 0) {
          setHp((h) => Math.min(maxHp, h + res.healHp));
          pushPopup('party', `+${res.healHp} HP!`, '#4ade80');
        }
        if (res.healFp > 0) {
          setFp((f) => Math.min(maxFp, f + res.healFp));
        }
        if (res.shieldBonus > 0) {
          setPartyShield(res.shieldBonus);
          setPartyShieldTurns(res.shieldTurns);
          pushPopup('party', `+${res.shieldBonus} DEF SHIELD!`, '#38bdf8');
        }
        setHeroAnim('celebrate');
      }

      if (res.damageToTargets > 0) {
        soundEngine.playHit();
        setEnemies((prev) =>
          prev.map((enemy) => {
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
              anim: 'hurt',
            };
          })
        );
      }

      schedule(() => {
        setSpiritFlash(null);
        setHeroAnim('idle');
        setEnemies((prev) => prev.map((e) => ({ ...e, anim: 'idle' })));
        startEnemyPhase();
      }, 780);
    }, 520);
  };

  // Keyboard bindings for Action Command & Guard Spacebar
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
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inputBlocked, phase, resolveActionCommand, handlePressGuard]);

  const protagonistRig = rigs['protagonist-juggalo'];
  const violentJRig = rigs['partner-violent-j'];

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

      {/* === CENTER THEATRICAL TTYD STAGE === */}
      <main className="relative flex-1 overflow-hidden flex flex-col justify-between">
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

        {/* Top Stage Status Strip (HP / FP / CP + Turn Banner) */}
        <div className="relative z-30 pt-3 px-20 md:px-32 flex flex-wrap items-center justify-between gap-3">
          {/* Paper Mario Party Stat Plaque */}
          <div className="paper-card-panel rounded-lg px-4 py-2 bg-[#1a1029]/95 flex items-center gap-5">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-rose-400">HP</div>
              <div className="font-mono-num font-extrabold text-lg text-stone-100">
                {hp} <span className="text-xs text-stone-400">/ {maxHp}</span>
              </div>
            </div>
            <div className="h-7 w-px bg-stone-800" />
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-sky-400">FP</div>
              <div className="font-mono-num font-extrabold text-lg text-stone-100">
                {fp} <span className="text-xs text-stone-400">/ {maxFp}</span>
              </div>
            </div>
            <div className="h-7 w-px bg-stone-800" />
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                Carnival Power
              </div>
              <div className="font-mono-num font-extrabold text-lg text-amber-300">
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
        <div className="relative z-20 flex-1 flex items-end justify-between px-20 md:px-36 pb-10">
          {/* LEFT: Party (Violent J + Juggalo Protagonist) */}
          <div className="relative flex items-end gap-2 md:gap-4">
            {/* Party Floating Popups */}
            {popups
              .filter((p) => p.target === 'party')
              .map((p) => (
                <div
                  key={p.id}
                  className="damage-popup-rise pointer-events-none absolute -top-10 left-1/2 font-display font-extrabold text-2xl paper-text-stroke whitespace-nowrap z-40"
                  style={{ color: p.color }}
                >
                  {p.text}
                </div>
              ))}

            <div className="flex flex-col items-center">
              {violentJRig && (
                <PaperDollRig
                  rig={violentJRig}
                  facing="right"
                  animation={partnerAnim}
                  width={116}
                  height={136}
                  strokeWidthOverride={config.rigVisualOverrides.strokeWidth}
                  stickerBorderOverride={config.rigVisualOverrides.stickerBorderWidth}
                  flipDurationMs={config.rigVisualOverrides.flipDurationMs}
                />
              )}
              <span className="mt-1 text-xs font-bold text-purple-300">Violent J</span>
            </div>

            <div className="flex flex-col items-center">
              {protagonistRig && (
                <PaperDollRig
                  rig={protagonistRig}
                  facing="right"
                  animation={heroAnim}
                  width={126}
                  height={146}
                  strokeWidthOverride={config.rigVisualOverrides.strokeWidth}
                  stickerBorderOverride={config.rigVisualOverrides.stickerBorderWidth}
                  flipDurationMs={config.rigVisualOverrides.flipDurationMs}
                />
              )}
              <span className="mt-1 text-xs font-bold text-amber-300">
                {config.protagonist.displayName}
              </span>
            </div>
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
                {actionCmd.moveType === 'jump' ? 'STOMP! [Space]' : 'SPLASH! [Space]'}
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
        {/* Row 1: Basic Moves & Partner Tattle */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={phase !== 'player-turn' || livingEnemies.length === 0}
              onClick={() => startPlayerAttack('jump')}
              className="paper-btn px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 font-display font-extrabold text-sm flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Zap className="w-4 h-4" />
              <span>Jump Stomp · 0 FP</span>
            </button>

            <button
              type="button"
              disabled={
                phase !== 'player-turn' ||
                livingEnemies.length === 0 ||
                fp < mechanics.combat.faygoTossFpCost
              }
              onClick={() => startPlayerAttack('faygo')}
              className="paper-btn px-4 py-2 rounded-lg bg-lime-400 hover:bg-lime-300 text-stone-950 font-display font-extrabold text-sm flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Faygo Toss · {mechanics.combat.faygoTossFpCost} FP (Pierce 1)</span>
            </button>

            <button
              type="button"
              disabled={phase !== 'player-turn' || livingEnemies.length === 0}
              onClick={handleViolentJTattle}
              className="paper-btn px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-stone-50 font-display font-extrabold text-sm flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Violent J: Tattle · 0 FP</span>
            </button>
          </div>

          <span className="text-xs font-medium text-stone-400">
            Click an enemy on stage to switch target · Spacebar triggers Action Command & Guard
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
