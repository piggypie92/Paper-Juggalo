import type { JokerCardSpirit, PaperMarioMechanicsConfig } from '../types/game';

export type GuardResult = 'none' | 'guard' | 'superguard';

export interface AttackCalculation {
  rawDamage: number;
  effectiveDef: number;
  finalDamage: number;
  actionBonusApplied: boolean;
  cpGained: number;
}

export interface EnemyDefenseCalculation {
  damageTaken: number;
  counterDamage: number;
  guardOutcome: GuardResult;
  shieldBlocked: number;
}

export interface SpiritPowerResolution {
  cardId: JokerCardSpirit['id'];
  powerName: string;
  cpCost: number;
  damageToTargets: number;
  ignoresDefense: boolean;
  healHp: number;
  healFp: number;
  shieldBonus: number;
  shieldTurns: number;
  defDropAmount: number;
  defDropTurns: number;
  burnDamagePerTurn: number;
  burnTurns: number;
  stunTarget: boolean;
  riddleOutcome?: 'shock' | 'stun';
  bannerSummary: string;
}

/**
 * Calculates player attack damage (Jump Stomp or Faygo Toss) including
 * Action Command bonus, armor pierce, and target defense debuffs.
 */
export function calculatePlayerAttack(params: {
  moveType: 'jump' | 'faygo';
  actionSuccess: boolean;
  enemyDef: number;
  enemyDefDebuff: number;
  combat: PaperMarioMechanicsConfig['combat'];
}): AttackCalculation {
  const { moveType, actionSuccess, enemyDef, enemyDefDebuff, combat } = params;
  const baseDamage = moveType === 'jump' ? combat.jumpBaseDamage : combat.faygoBaseDamage;
  const armorPierce = moveType === 'faygo' ? combat.faygoArmorPierce : 0;
  const bonus = actionSuccess ? combat.actionCommandBonusDamage : 0;

  const effectiveDef = Math.max(0, enemyDef - enemyDefDebuff - armorPierce);
  const rawDamage = baseDamage + bonus;
  const finalDamage = Math.max(0, rawDamage - effectiveDef);
  const cpGained = actionSuccess ? 100 : 40;

  return {
    rawDamage,
    effectiveDef,
    finalDamage,
    actionBonusApplied: actionSuccess,
    cpGained,
  };
}

/**
 * Evaluates Guard / Superguard timing window from remaining ms before impact.
 */
export function evaluateGuardTiming(
  msBeforeImpact: number,
  guardWindowMs: number,
  superguardWindowMs: number
): GuardResult {
  if (msBeforeImpact < 0 || msBeforeImpact > guardWindowMs) {
    return 'none';
  }
  if (msBeforeImpact <= superguardWindowMs) {
    return 'superguard';
  }
  return 'guard';
}

/**
 * Calculates final damage taken by the party during an enemy attack,
 * applying active Shangri-La shield, Guard reduction, or Superguard counter.
 */
export function calculateEnemyAttackDamage(params: {
  enemyAtk: number;
  guardOutcome: GuardResult;
  partyShieldBonus: number;
  combat: PaperMarioMechanicsConfig['combat'];
}): EnemyDefenseCalculation {
  const { enemyAtk, guardOutcome, partyShieldBonus, combat } = params;

  if (guardOutcome === 'superguard') {
    return {
      damageTaken: 0,
      counterDamage: combat.superguardCounterDamage,
      guardOutcome: 'superguard',
      shieldBlocked: 0,
    };
  }

  const guardReduction = guardOutcome === 'guard' ? combat.guardDamageReduction : 0;
  const afterGuard = Math.max(0, enemyAtk - guardReduction);
  const damageTaken = Math.max(0, afterGuard - partyShieldBonus);
  const shieldBlocked = Math.max(0, afterGuard - damageTaken);

  return {
    damageTaken,
    counterDamage: 0,
    guardOutcome,
    shieldBlocked,
  };
}

/**
 * Resolves all 7 First Deck Joker's Card Star Spirit Powers cleanly.
 * Pass deterministicRoll (0..1) in tests to verify both Riddle Box branches.
 */
export function resolveSpiritPower(
  card: JokerCardSpirit,
  deterministicRoll?: number
): SpiritPowerResolution {
  const p = card.starPower;
  const base: SpiritPowerResolution = {
    cardId: card.id,
    powerName: p.name,
    cpCost: p.cpCost,
    damageToTargets: 0,
    ignoresDefense: false,
    healHp: 0,
    healFp: 0,
    shieldBonus: 0,
    shieldTurns: 0,
    defDropAmount: 0,
    defDropTurns: 0,
    burnDamagePerTurn: 0,
    burnTurns: 0,
    stunTarget: false,
    bannerSummary: p.description,
  };

  switch (p.effectType) {
    case 'pierce':
      return {
        ...base,
        damageToTargets: p.baseValue,
        ignoresDefense: true,
        bannerSummary: `${p.name}! ${p.baseValue} piercing damage to all foes!`,
      };
    case 'defense-down':
      return {
        ...base,
        damageToTargets: p.baseValue,
        defDropAmount: p.secondaryValue ?? 2,
        defDropTurns: p.durationTurns ?? 3,
        bannerSummary: `${p.name}! ${p.baseValue} damage & -${p.secondaryValue ?? 2} DEF!`,
      };
    case 'random-effect': {
      const roll = deterministicRoll ?? Math.random();
      if (roll < 0.5) {
        return {
          ...base,
          damageToTargets: p.baseValue,
          ignoresDefense: true,
          riddleOutcome: 'shock',
          bannerSummary: `${p.name} — JACKPOT! ${p.baseValue} shock damage!`,
        };
      }
      return {
        ...base,
        damageToTargets: p.secondaryValue ?? 5,
        ignoresDefense: false,
        stunTarget: true,
        riddleOutcome: 'stun',
        bannerSummary: `${p.name} — FRIGHT! ${p.secondaryValue ?? 5} damage + Stunned!`,
      };
    }
    case 'heal':
      return {
        ...base,
        healHp: p.baseValue,
        healFp: p.secondaryValue ?? 4,
        bannerSummary: `${p.name}! Restored +${p.baseValue} HP & +${p.secondaryValue ?? 4} FP!`,
      };
    case 'burn':
      return {
        ...base,
        damageToTargets: p.baseValue,
        burnDamagePerTurn: p.secondaryValue ?? 2,
        burnTurns: p.durationTurns ?? 2,
        bannerSummary: `${p.name}! ${p.baseValue} fire damage + Burn (${p.secondaryValue ?? 2}/turn)!`,
      };
    case 'shield':
      return {
        ...base,
        healHp: p.baseValue,
        shieldBonus: p.secondaryValue ?? 3,
        shieldTurns: p.durationTurns ?? 3,
        bannerSummary: `${p.name}! +${p.baseValue} HP & +${p.secondaryValue ?? 3} DEF Shield!`,
      };
    case 'abyssal':
      return {
        ...base,
        damageToTargets: p.baseValue,
        ignoresDefense: true,
        bannerSummary: `${p.name}! ${p.baseValue} abyssal damage sweeps the stage!`,
      };
  }
}

/**
 * Applies end-of-turn Burn damage cleanly and decrements remaining Burn turns.
 */
export function applyBurnTick(currentHp: number, burnTurns: number, burnDamage = 2): {
  nextHp: number;
  nextBurnTurns: number;
  damageDealt: number;
} {
  if (burnTurns <= 0 || currentHp <= 0) {
    return { nextHp: currentHp, nextBurnTurns: Math.max(0, burnTurns), damageDealt: 0 };
  }
  const nextHp = Math.max(0, currentHp - burnDamage);
  return {
    nextHp,
    nextBurnTurns: burnTurns - 1,
    damageDealt: currentHp - nextHp,
  };
}
