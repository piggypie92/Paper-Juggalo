/**
 * Bug Fables ("Bug Story")-inspired Multi-Protagonist Party Engine.
 *
 * Every party member is a full playable protagonist with:
 * - A unique Overworld Field Ability ([F]) needed to solve different area obstacles
 *   (Violent J: Hatchet Swing to smash heavy crates; Shaggy 2 Dope: Faygo Punt to hit distant switches)
 * - Individual HP, formation positioning (Front Row gets +1 ATK), distinct Battle Moves,
 *   and Bug Fables-style Turn Relay so teammates can pass turns to one another.
 *
 * Designed as an ordered roster array so future protagonists can be appended cleanly.
 */

export type ProtagonistId = 'partner-violent-j' | 'partner-shaggy-2-dope';

export type FieldAbilityKind = 'hatchet-swing' | 'faygo-punt';

export type FieldObstacleKind = 'crate' | 'switch';

export interface ProtagonistBattleMove {
  id: 'hatchet-swing' | 'wicked-cleave' | 'faygo-punt' | 'faygo-rocket';
  name: string;
  fpCost: number;
  baseDamage: number;
  bonusDamage: number;
  armorPierce: number;
  targetAll: boolean;
  canHitRanged: boolean;
  actionPrompt: string;
  actionButtonLabel: string;
  description: string;
  accentColor: string;
}

export interface ProtagonistFieldAbility {
  kind: FieldAbilityKind;
  name: string;
  shortLabel: string;
  roleHint: string;
  breaksKind: FieldObstacleKind;
  rangePx: number;
  cooldownMs: number;
  accentColor: string;
}

export interface ProtagonistSpec {
  id: ProtagonistId;
  name: string;
  shortName: string;
  title: string;
  roleTag: string;
  maxHp: number;
  accentColor: string;
  badgeColor: string;
  voicePitchHz: number;
  fieldAbility: ProtagonistFieldAbility;
  primaryMove: ProtagonistBattleMove;
  skillMove: ProtagonistBattleMove;
  tattleLines: Record<string, string>;
}

export const PROTAGONIST_ROSTER: ProtagonistSpec[] = [
  {
    id: 'partner-violent-j',
    name: 'Violent J',
    shortName: 'Violent J',
    title: 'Duke of the Wicked',
    roleTag: 'Heavy Hatchet Bruiser',
    maxHp: 14,
    accentColor: '#dc2626',
    badgeColor: '#ef4444',
    voicePitchHz: 240,
    fieldAbility: {
      kind: 'hatchet-swing',
      name: 'Hatchet Swing',
      shortLabel: 'Swing Hatchet',
      roleHint: 'Smashes Cracked Midway Crates up close',
      breaksKind: 'crate',
      rangePx: 118,
      cooldownMs: 420,
      accentColor: '#dc2626',
    },
    primaryMove: {
      id: 'hatchet-swing',
      name: 'Hatchet Swing',
      fpCost: 0,
      baseDamage: 4,
      bonusDamage: 2,
      armorPierce: 1,
      targetAll: false,
      canHitRanged: false,
      actionPrompt: 'Press SPACE at peak hatchet swing!',
      actionButtonLabel: 'CHOP! [Space]',
      description: 'Heavy melee cleave like a hammer. Pierces 1 DEF on a NICE hit.',
      accentColor: '#dc2626',
    },
    skillMove: {
      id: 'wicked-cleave',
      name: 'Wicked Cleave',
      fpCost: 3,
      baseDamage: 6,
      bonusDamage: 3,
      armorPierce: 2,
      targetAll: false,
      canHitRanged: false,
      actionPrompt: 'Press SPACE for a crushing overhead cleave!',
      actionButtonLabel: 'CLEAVE! [Space]',
      description: 'Massive two-handed rusty hatchet smash that pierces 2 DEF.',
      accentColor: '#f97316',
    },
    tattleLines: {
      'enemy-chicken':
        "That's a Barn-Yard Chicken! Max HP 10, ATK 2, DEF 0. My Hatchet Swing cleaves right through it—watch its beak lunge to Guard!",
      'enemy-richie':
        "Richie Boy! Max HP 14, ATK 3, DEF 2. Tough tuxedo armor! My Wicked Cleave or Shaggy's Faygo Punt pierces right past his defense!",
      'enemy-piggie':
        "Slumlord Piggie! Max HP 18, ATK 4, DEF 1. Put me in Front for +1 ATK, or Relay a turn so we drop him fast!",
    },
  },
  {
    id: 'partner-shaggy-2-dope',
    name: 'Shaggy 2 Dope',
    shortName: 'Shaggy',
    title: 'Southwest Strangla',
    roleTag: 'Ranged Faygo Striker',
    maxHp: 12,
    accentColor: '#84cc16',
    badgeColor: '#a3e635',
    voicePitchHz: 315,
    fieldAbility: {
      kind: 'faygo-punt',
      name: 'Faygo Punt',
      shortLabel: 'Punt Faygo',
      roleHint: 'Launches Faygo bottles to ring distant switches',
      breaksKind: 'switch',
      rangePx: 380,
      cooldownMs: 460,
      accentColor: '#84cc16',
    },
    primaryMove: {
      id: 'faygo-punt',
      name: 'Faygo Punt',
      fpCost: 0,
      baseDamage: 3,
      bonusDamage: 2,
      armorPierce: 1,
      targetAll: false,
      canHitRanged: true,
      actionPrompt: 'Press SPACE right as Shaggy boots the bottle!',
      actionButtonLabel: 'PUNT! [Space]',
      description: 'Long-range pressurized Faygo kick. Hits any target and pierces 1 DEF on NICE.',
      accentColor: '#84cc16',
    },
    skillMove: {
      id: 'faygo-rocket',
      name: 'Faygo Rocket',
      fpCost: 2,
      baseDamage: 3,
      bonusDamage: 2,
      armorPierce: 0,
      targetAll: true,
      canHitRanged: true,
      actionPrompt: 'Press SPACE when the Faygo foam crests!',
      actionButtonLabel: 'BLAST! [Space]',
      description: 'Shaggy punts a shaken 2-liter Faygo that splashes ALL enemies!',
      accentColor: '#fb7185',
    },
    tattleLines: {
      'enemy-chicken':
        "Yo, that's a Barn-Yard Chicken! 10 HP, 2 ATK. One fizzy Faygo Punt or Rocket sends feathers flyin' across the stage!",
      'enemy-richie':
        "Check out Richie Boy—14 HP, 3 ATK, 2 DEF. Put me up front or punt Faygo to pierce that snooty suit!",
      'enemy-piggie':
        "Slumlord Piggie on stage! 18 HP, 4 ATK, 1 DEF. Time your Superguard on his baton wind-up, or Relay a turn to J!",
    },
  },
];

export const PROTAGONIST_MAP: Record<ProtagonistId, ProtagonistSpec> = {
  'partner-violent-j': PROTAGONIST_ROSTER[0],
  'partner-shaggy-2-dope': PROTAGONIST_ROSTER[1],
};

export function getProtagonistSpec(id: ProtagonistId): ProtagonistSpec {
  return PROTAGONIST_MAP[id] ?? PROTAGONIST_ROSTER[0];
}

export function cyclePartyLead(
  currentLead: ProtagonistId,
  roster: ProtagonistSpec[] = PROTAGONIST_ROSTER
): ProtagonistId {
  if (roster.length <= 1) return currentLead;
  const idx = roster.findIndex((p) => p.id === currentLead);
  return roster[(idx + 1) % roster.length].id;
}

export function getFollowingProtagonistId(
  leadId: ProtagonistId,
  roster: ProtagonistSpec[] = PROTAGONIST_ROSTER
): ProtagonistId {
  const follower = roster.find((p) => p.id !== leadId);
  return follower ? follower.id : leadId;
}

/* ============================================================================
 * OVERWORLD FIELD INTERACTABLES (CRATES FOR J · DISTANT SWITCHES FOR SHAGGY)
 * ========================================================================== */

export interface GalleryFieldObject {
  id: string;
  kind: FieldObstacleKind;
  label: string;
  x: number;
  z: number;
  activated: boolean;
  rewardText: string;
  requiredAbility: FieldAbilityKind;
}

export function createInitialGalleryFieldObjects(): GalleryFieldObject[] {
  return [
    {
      id: 'crate-midway-1',
      kind: 'crate',
      label: 'Cracked Carnival Crate',
      x: 410,
      z: 20,
      activated: false,
      rewardText: 'SMASHED! Found Hatchetman Token!',
      requiredAbility: 'hatchet-swing',
    },
    {
      id: 'switch-bell-1',
      kind: 'switch',
      label: 'High Midway Gong',
      x: 1108,
      z: -32,
      activated: false,
      rewardText: 'CLANG! Spotlight Garland Lit!',
      requiredAbility: 'faygo-punt',
    },
    {
      id: 'crate-midway-2',
      kind: 'crate',
      label: 'Iron-Bound Relic Crate',
      x: 1650,
      z: 24,
      activated: false,
      rewardText: 'SMASHED! Found Dark Lotus Charm!',
      requiredAbility: 'hatchet-swing',
    },
    {
      id: 'switch-bell-2',
      kind: 'switch',
      label: 'Far Midway Gong',
      x: 2150,
      z: -32,
      activated: false,
      rewardText: 'CLANG! Stage Curtain Beacon Lit!',
      requiredAbility: 'faygo-punt',
    },
  ];
}

export interface HatchetSwingResolution {
  outcome: 'smashed' | 'wrong-ability' | 'whiff';
  hitObjectId: string | null;
  feedbackText: string;
}

/**
 * Resolves Violent J's short-range Hatchet Swing in front of his facing direction.
 * Smashes nearby 'crate' objects; gives a clear Bug Fables hint if swinging near a high 'switch'.
 */
export function resolveHatchetSwing(
  playerX: number,
  facing: 'left' | 'right',
  objects: GalleryFieldObject[],
  rangePx = 118
): HatchetSwingResolution {
  const dir = facing === 'right' ? 1 : -1;
  let closestCrate: { obj: GalleryFieldObject; dist: number } | null = null;
  let nearbySwitch: GalleryFieldObject | null = null;

  for (const obj of objects) {
    if (obj.activated) continue;
    const dx = obj.x - playerX;
    const signedDist = dx * dir;
    const absDist = Math.abs(dx);

    // Allow hitting slightly overlapping targets (-24px) up to rangePx forward
    if (obj.kind === 'crate' && signedDist >= -24 && signedDist <= rangePx) {
      if (!closestCrate || absDist < closestCrate.dist) {
        closestCrate = { obj, dist: absDist };
      }
    } else if (obj.kind === 'switch' && absDist <= rangePx + 35) {
      nearbySwitch = obj;
    }
  }

  if (closestCrate) {
    return {
      outcome: 'smashed',
      hitObjectId: closestCrate.obj.id,
      feedbackText: closestCrate.obj.rewardText,
    };
  }

  if (nearbySwitch) {
    return {
      outcome: 'wrong-ability',
      hitObjectId: nearbySwitch.id,
      feedbackText: 'Too high for Hatchet! Switch to Shaggy [Q] to punt Faygo!',
    };
  }

  return {
    outcome: 'whiff',
    hitObjectId: null,
    feedbackText: 'Hatchet Swing!',
  };
}

export interface FaygoSprayParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  ageSec: number;
  maxAgeSec: number;
  color: string;
}

export interface FaygoProjectileState {
  id: number;
  x: number;
  /** Vertical offset in px relative to baseline (negative = up in the air). */
  y: number;
  startX: number;
  z: number;
  dir: 1 | -1;
  speedPxPerSec: number;
  vx: number;
  vy: number;
  gravity: number;
  rotationDeg: number;
  angularVelocityDeg: number;
  elapsedSec: number;
  sprayTimerSec: number;
  nextSprayId: number;
  sprayDrops: FaygoSprayParticle[];
  maxRangePx: number;
  active: boolean;
}

export interface FaygoProjectileStepResult {
  outcome: 'flying' | 'activated-switch' | 'wrong-ability' | 'expired';
  hitObjectId: string | null;
  feedbackText: string | null;
}

const FAYGO_SPRAY_PALETTE = ['#bef264', '#fef08a', '#86efac', '#ffffff'] as const;

export function createFaygoProjectile(
  id: number,
  playerX: number,
  playerZ: number,
  facing: 'left' | 'right',
  maxRangePx = 380
): FaygoProjectileState {
  const dir: 1 | -1 = facing === 'right' ? 1 : -1;
  const speedPxPerSec = 560;
  const startPx = playerX + dir * 32;
  const initialDrops: FaygoSprayParticle[] = [];

  // Immediate fizzy spray burst kicked out of the uncapped bottle on boot contact
  for (let i = 0; i < 6; i++) {
    const spread = (i - 2.5) * 0.24;
    initialDrops.push({
      id: i + 1,
      x: startPx - dir * 4,
      y: -6 - i * 2,
      vx: dir * (140 + i * 32) + spread * 55,
      vy: -240 - (i % 3) * 55,
      radius: 3.2 + (i % 3) * 1.1,
      ageSec: 0,
      maxAgeSec: 0.42 + (i % 3) * 0.08,
      color: FAYGO_SPRAY_PALETTE[i % FAYGO_SPRAY_PALETTE.length],
    });
  }

  return {
    id,
    x: startPx,
    y: -6,
    startX: playerX,
    z: playerZ,
    dir,
    speedPxPerSec,
    vx: dir * speedPxPerSec,
    vy: -340,
    gravity: 840,
    rotationDeg: dir * -26,
    angularVelocityDeg: dir * 880,
    elapsedSec: 0,
    sprayTimerSec: 0,
    nextSprayId: initialDrops.length + 1,
    sprayDrops: initialDrops,
    maxRangePx,
    active: true,
  };
}

/**
 * Advances Shaggy 2 Dope's punted open Faygo bottle along a real 2D parabolic arc
 * while continuously spraying fizzy Moon Mist droplets from its spinning open neck.
 */
export function stepFaygoProjectile(
  proj: FaygoProjectileState,
  dtSec: number,
  objects: GalleryFieldObject[]
): FaygoProjectileStepResult {
  if (!proj.active) {
    return { outcome: 'expired', hitObjectId: null, feedbackText: null };
  }

  const dt = Math.max(0, Math.min(0.1, dtSec));
  proj.elapsedSec += dt;

  const prevX = proj.x;
  const nextX = prevX + proj.vx * dt;
  proj.x = nextX;
  proj.vy += proj.gravity * dt;
  proj.y = Math.min(20, proj.y + proj.vy * dt);
  proj.rotationDeg += proj.angularVelocityDeg * dt;

  // Emit pressurized fizzy soda droplets out of the open spinning neck
  proj.sprayTimerSec += dt;
  const emitInterval = 0.018;
  while (proj.sprayTimerSec >= emitInterval) {
    proj.sprayTimerSec -= emitInterval;
    // Open bottle mouth points along local -Y (or +X depending on sprite orientation)
    const neckAngleRad = ((proj.rotationDeg - 90) * Math.PI) / 180;
    const neckTipX = proj.x + Math.cos(neckAngleRad) * 17;
    const neckTipY = proj.y + Math.sin(neckAngleRad) * 17;
    const spraySpeed = 125 + (proj.nextSprayId % 4) * 26;
    const jitter = ((proj.nextSprayId % 5) - 2) * 16;

    proj.sprayDrops.push({
      id: proj.nextSprayId++,
      x: neckTipX,
      y: neckTipY,
      vx: proj.vx * 0.22 + Math.cos(neckAngleRad) * spraySpeed + jitter,
      vy: proj.vy * 0.25 + Math.sin(neckAngleRad) * spraySpeed - 35,
      radius: 2.6 + (proj.nextSprayId % 3) * 1.15,
      ageSec: 0,
      maxAgeSec: 0.36 + (proj.nextSprayId % 3) * 0.09,
      color: FAYGO_SPRAY_PALETTE[proj.nextSprayId % FAYGO_SPRAY_PALETTE.length],
    });
  }

  // Integrate spray droplet physics under gravity
  for (let i = proj.sprayDrops.length - 1; i >= 0; i--) {
    const drop = proj.sprayDrops[i];
    drop.ageSec += dt;
    if (drop.ageSec >= drop.maxAgeSec) {
      proj.sprayDrops.splice(i, 1);
      continue;
    }
    drop.vy += 640 * dt;
    drop.vx *= Math.max(0.75, 1 - 1.6 * dt);
    drop.x += drop.vx * dt;
    drop.y += drop.vy * dt;
  }

  // Keep particle count bounded
  if (proj.sprayDrops.length > 36) {
    proj.sprayDrops.splice(0, proj.sprayDrops.length - 36);
  }

  const minX = Math.min(prevX, nextX) - 26;
  const maxX = Math.max(prevX, nextX) + 26;

  // Check collisions in travel order
  const candidates = objects
    .filter((o) => !o.activated && o.x >= minX && o.x <= maxX)
    .sort((a, b) => (proj.dir > 0 ? a.x - b.x : b.x - a.x));

  if (candidates.length > 0) {
    const hit = candidates[0];
    proj.active = false;
    if (hit.kind === 'switch') {
      return {
        outcome: 'activated-switch',
        hitObjectId: hit.id,
        feedbackText: hit.rewardText,
      };
    }
    return {
      outcome: 'wrong-ability',
      hitObjectId: hit.id,
      feedbackText: 'Faygo bounced off! Switch to Violent J [Q] to smash crates!',
    };
  }

  if (Math.abs(proj.x - proj.startX) >= proj.maxRangePx) {
    proj.active = false;
    return { outcome: 'expired', hitObjectId: null, feedbackText: null };
  }

  return { outcome: 'flying', hitObjectId: null, feedbackText: null };
}

/* ============================================================================
 * BUG FABLES-STYLE DUAL-PROTAGONIST BATTLE FORMATION & TURN RELAY ENGINE
 * ========================================================================== */

export interface BattleHeroState {
  id: ProtagonistId;
  hp: number;
  maxHp: number;
  hasActed: boolean;
  exhaustionPenalty: number; // Applied when receiving a Relayed extra turn (-1 ATK)
}

export interface PartyBattleFormation {
  /** Index 0 is the FRONT row (+1 ATK bonus, takes front-line hits). */
  order: ProtagonistId[];
  heroes: Record<ProtagonistId, BattleHeroState>;
  activeActorId: ProtagonistId;
}

export function createInitialPartyBattleState(
  leadId: ProtagonistId = 'partner-violent-j'
): PartyBattleFormation {
  const backId = getFollowingProtagonistId(leadId);
  const heroes = {} as Record<ProtagonistId, BattleHeroState>;
  for (const spec of PROTAGONIST_ROSTER) {
    heroes[spec.id] = {
      id: spec.id,
      hp: spec.maxHp,
      maxHp: spec.maxHp,
      hasActed: false,
      exhaustionPenalty: 0,
    };
  }
  return {
    order: [leadId, backId],
    heroes,
    activeActorId: leadId,
  };
}

export function getFrontHeroId(formation: PartyBattleFormation): ProtagonistId {
  return formation.order[0];
}

export function getFormationAttackBonus(
  formation: PartyBattleFormation,
  heroId: ProtagonistId
): number {
  const isFront = formation.order[0] === heroId;
  const hero = formation.heroes[heroId];
  const frontBonus = isFront ? 1 : 0;
  const exhaustion = hero?.exhaustionPenalty ?? 0;
  return frontBonus - exhaustion;
}

export function rotateBattleFormation(formation: PartyBattleFormation): PartyBattleFormation {
  if (formation.order.length <= 1) return formation;
  const [first, ...rest] = formation.order;
  const nextOrder = [...rest, first];
  // If the new front hero is alive and hasn't acted, focus them for quick play
  const frontHero = formation.heroes[nextOrder[0]];
  const nextActive =
    frontHero && frontHero.hp > 0 && !frontHero.hasActed
      ? nextOrder[0]
      : formation.activeActorId;
  return {
    ...formation,
    order: nextOrder,
    activeActorId: nextActive,
  };
}

export function getNextReadyHeroId(formation: PartyBattleFormation): ProtagonistId | null {
  for (const id of formation.order) {
    const hero = formation.heroes[id];
    if (hero && hero.hp > 0 && !hero.hasActed) {
      return id;
    }
  }
  return null;
}

export function completeHeroTurn(
  formation: PartyBattleFormation,
  actorId: ProtagonistId
): { nextFormation: PartyBattleFormation; roundComplete: boolean } {
  const updatedHeroes: Record<ProtagonistId, BattleHeroState> = {
    ...formation.heroes,
    [actorId]: {
      ...formation.heroes[actorId],
      hasActed: true,
    },
  };

  const draft: PartyBattleFormation = {
    ...formation,
    heroes: updatedHeroes,
  };

  const nextReady = getNextReadyHeroId(draft);
  if (nextReady) {
    return {
      nextFormation: {
        ...draft,
        activeActorId: nextReady,
      },
      roundComplete: false,
    };
  }

  return {
    nextFormation: draft,
    roundComplete: true,
  };
}

/**
 * Bug Fables Turn Relay:
 * Passes `fromId`'s unused action to `toId` so `toId` can act again this round
 * (with -1 ATK exhaustion penalty). Requires `fromId` alive & unacted, `toId` alive.
 */
export function relayHeroTurn(
  formation: PartyBattleFormation,
  fromId: ProtagonistId,
  toId: ProtagonistId
): PartyBattleFormation | null {
  if (fromId === toId) return null;
  const giver = formation.heroes[fromId];
  const receiver = formation.heroes[toId];
  if (!giver || !receiver) return null;
  if (giver.hp <= 0 || giver.hasActed || receiver.hp <= 0 || !receiver.hasActed) return null;

  return {
    ...formation,
    heroes: {
      ...formation.heroes,
      [fromId]: {
        ...giver,
        hasActed: true,
      },
      [toId]: {
        ...receiver,
        hasActed: false,
        exhaustionPenalty: receiver.exhaustionPenalty + 1,
      },
    },
    activeActorId: toId,
  };
}

export function resetPartyRoundTurns(formation: PartyBattleFormation): PartyBattleFormation {
  const nextHeroes = { ...formation.heroes };
  for (const id of formation.order) {
    const h = nextHeroes[id];
    nextHeroes[id] = {
      ...h,
      hasActed: h.hp <= 0,
      exhaustionPenalty: 0,
    };
  }
  const draft: PartyBattleFormation = {
    ...formation,
    heroes: nextHeroes,
  };
  const firstReady = getNextReadyHeroId(draft) ?? formation.order[0];
  return {
    ...draft,
    activeActorId: firstReady,
  };
}

export function pickEnemyTargetHeroId(formation: PartyBattleFormation): ProtagonistId | null {
  for (const id of formation.order) {
    if (formation.heroes[id]?.hp > 0) return id;
  }
  return null;
}

export function isPartyDefeated(formation: PartyBattleFormation): boolean {
  return formation.order.every((id) => (formation.heroes[id]?.hp ?? 0) <= 0);
}

export function calculateProtagonistMoveDamage(params: {
  move: ProtagonistBattleMove;
  actionSuccess: boolean;
  formationAttackBonus: number;
  enemyDef: number;
  enemyDefDebuff: number;
}): {
  rawDamage: number;
  effectiveDef: number;
  finalDamage: number;
  cpGained: number;
} {
  const { move, actionSuccess, formationAttackBonus, enemyDef, enemyDefDebuff } = params;
  const bonus = actionSuccess ? move.bonusDamage : 0;
  const pierce = actionSuccess ? move.armorPierce : 0;
  const rawDamage = Math.max(1, move.baseDamage + bonus + formationAttackBonus);
  const effectiveDef = Math.max(0, enemyDef - enemyDefDebuff - pierce);
  const finalDamage = Math.max(1, rawDamage - effectiveDef);
  const cpGained = actionSuccess ? 95 : 40;

  return { rawDamage, effectiveDef, finalDamage, cpGained };
}
