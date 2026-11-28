import test from 'node:test';
import assert from 'node:assert/strict';
import jokerCardsData from '../data/jokerCards.json';
import mechanicsData from '../data/paperMarioMechanics.json';
import type { JokerCardSpirit, PaperMarioMechanicsConfig } from '../types/game';
import {
  applyBurnTick,
  calculateEnemyAttackDamage,
  calculatePlayerAttack,
  evaluateGuardTiming,
  resolveSpiritPower,
} from '../utils/battleMath';

const cards = jokerCardsData as JokerCardSpirit[];
const mechanics = mechanicsData as PaperMarioMechanicsConfig;

test('Jump Stomp Action Command adds +2 bonus damage and scales against DEF', () => {
  const miss = calculatePlayerAttack({
    moveType: 'jump',
    actionSuccess: false,
    enemyDef: 0,
    enemyDefDebuff: 0,
    combat: mechanics.combat,
  });
  const nice = calculatePlayerAttack({
    moveType: 'jump',
    actionSuccess: true,
    enemyDef: 0,
    enemyDefDebuff: 0,
    combat: mechanics.combat,
  });

  assert.equal(miss.finalDamage, 2);
  assert.equal(nice.finalDamage, 4);
  assert.equal(nice.cpGained, 100);
});

test('Faygo Toss pierces 1 DEF on armored Richie Boy', () => {
  const res = calculatePlayerAttack({
    moveType: 'faygo',
    actionSuccess: true,
    enemyDef: 2,
    enemyDefDebuff: 0,
    combat: mechanics.combat,
  });
  // 4 base + 2 bonus = 6 raw; effectiveDef = 2 - 1 pierce = 1 -> 5 damage
  assert.equal(res.effectiveDef, 1);
  assert.equal(res.finalDamage, 5);
});

test('Guard reduces damage by 1 and Superguard blocks all damage with 1 counter', () => {
  assert.equal(evaluateGuardTiming(300, 240, 110), 'none');
  assert.equal(evaluateGuardTiming(180, 240, 110), 'guard');
  assert.equal(evaluateGuardTiming(80, 240, 110), 'superguard');

  const guarded = calculateEnemyAttackDamage({
    enemyAtk: 4,
    guardOutcome: 'guard',
    partyShieldBonus: 0,
    combat: mechanics.combat,
  });
  assert.equal(guarded.damageTaken, 3);
  assert.equal(guarded.counterDamage, 0);

  const superguarded = calculateEnemyAttackDamage({
    enemyAtk: 4,
    guardOutcome: 'superguard',
    partyShieldBonus: 0,
    combat: mechanics.combat,
  });
  assert.equal(superguarded.damageTaken, 0);
  assert.equal(superguarded.counterDamage, 1);
});

test('All 7 Joker Card Star Spirit Powers resolve their exact mechanics', () => {
  const byId = new Map(cards.map((c) => [c.id, c]));

  const coc = resolveSpiritPower(byId.get('carnival-of-carnage')!);
  assert.equal(coc.damageToTargets, 5);
  assert.equal(coc.ignoresDefense, true);

  const ring = resolveSpiritPower(byId.get('ringmaster')!);
  assert.equal(ring.damageToTargets, 4);
  assert.equal(ring.defDropAmount, 2);

  const riddleShock = resolveSpiritPower(byId.get('riddle-box')!, 0.2);
  assert.equal(riddleShock.damageToTargets, 8);
  assert.equal(riddleShock.riddleOutcome, 'shock');

  const riddleStun = resolveSpiritPower(byId.get('riddle-box')!, 0.8);
  assert.equal(riddleStun.damageToTargets, 5);
  assert.equal(riddleStun.stunTarget, true);

  const milenko = resolveSpiritPower(byId.get('great-milenko')!);
  assert.equal(milenko.healHp, 8);
  assert.equal(milenko.healFp, 4);

  const jeckel = resolveSpiritPower(byId.get('jeckel-brothers')!);
  assert.equal(jeckel.damageToTargets, 7);
  assert.equal(jeckel.burnTurns, 2);

  const shangri = resolveSpiritPower(byId.get('wraith-shangri-la')!);
  assert.equal(shangri.healHp, 12);
  assert.equal(shangri.shieldBonus, 3);

  const pit = resolveSpiritPower(byId.get('wraith-hells-pit')!);
  assert.equal(pit.damageToTargets, 11);
  assert.equal(pit.ignoresDefense, true);
});

test('Burn ticks deal 2 damage per turn and expire cleanly', () => {
  const tick1 = applyBurnTick(10, 2, 2);
  assert.equal(tick1.nextHp, 8);
  assert.equal(tick1.nextBurnTurns, 1);
  assert.equal(tick1.damageDealt, 2);

  const tickEnd = applyBurnTick(8, 0, 2);
  assert.equal(tickEnd.nextHp, 8);
  assert.equal(tickEnd.damageDealt, 0);
});
