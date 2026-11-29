import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import {
  PROTAGONIST_ROSTER,
  calculateProtagonistMoveDamage,
  completeHeroTurn,
  createFaygoProjectile,
  createInitialGalleryFieldObjects,
  createInitialPartyBattleState,
  cyclePartyLead,
  getFollowingProtagonistId,
  getFormationAttackBonus,
  getFrontHeroId,
  getProtagonistSpec,
  isPartyDefeated,
  pickEnemyTargetHeroId,
  relayHeroTurn,
  resetPartyRoundTurns,
  resolveHatchetSwing,
  rotateBattleFormation,
  stepFaygoProjectile,
} from '../utils/partySystem';

describe('Bug Fables Multi-Protagonist Party System', () => {
  it('defines Violent J (Hatchet Swing) and Shaggy 2 Dope (Faygo Punt) as full protagonists', () => {
    assert.equal(PROTAGONIST_ROSTER.length, 2);

    const vj = getProtagonistSpec('partner-violent-j');
    const shaggy = getProtagonistSpec('partner-shaggy-2-dope');

    assert.equal(vj.fieldAbility.kind, 'hatchet-swing');
    assert.equal(vj.fieldAbility.breaksKind, 'crate');
    assert.equal(vj.primaryMove.id, 'hatchet-swing');
    assert.equal(vj.maxHp, 14);

    assert.equal(shaggy.fieldAbility.kind, 'faygo-punt');
    assert.equal(shaggy.fieldAbility.breaksKind, 'switch');
    assert.equal(shaggy.primaryMove.id, 'faygo-punt');
    assert.equal(shaggy.skillMove.id, 'faygo-rocket');
    assert.equal(shaggy.skillMove.targetAll, true);
    assert.equal(shaggy.maxHp, 12);

    assert.equal(cyclePartyLead('partner-violent-j'), 'partner-shaggy-2-dope');
    assert.equal(cyclePartyLead('partner-shaggy-2-dope'), 'partner-violent-j');
    assert.equal(getFollowingProtagonistId('partner-violent-j'), 'partner-shaggy-2-dope');
    assert.equal(getFollowingProtagonistId('partner-shaggy-2-dope'), 'partner-violent-j');
  });

  it('Violent J Hatchet Swing smashes crates in range, misses out of range, and hints on high gongs', () => {
    const objects = createInitialGalleryFieldObjects();
    const crate1 = objects.find((o) => o.id === 'crate-midway-1')!;
    const gong1 = objects.find((o) => o.id === 'switch-bell-1')!;

    // Out of range whiff
    const whiff = resolveHatchetSwing(100, 'right', objects);
    assert.equal(whiff.outcome, 'whiff');
    assert.equal(whiff.hitObjectId, null);

    // Standing in front of crate facing right smashes it
    const smash = resolveHatchetSwing(crate1.x - 65, 'right', objects);
    assert.equal(smash.outcome, 'smashed');
    assert.equal(smash.hitObjectId, crate1.id);
    assert.match(smash.feedbackText, /SMASHED/i);

    // Facing away from crate does not smash it
    const facingAway = resolveHatchetSwing(crate1.x - 65, 'left', objects);
    assert.equal(facingAway.outcome, 'whiff');

    // Swinging near a high gong gives a clear hint to switch to Shaggy
    const wrong = resolveHatchetSwing(gong1.x - 40, 'right', objects);
    assert.equal(wrong.outcome, 'wrong-ability');
    assert.equal(wrong.hitObjectId, gong1.id);
    assert.match(wrong.feedbackText, /Shaggy/i);
  });

  it('Shaggy 2 Dope Faygo Punt projectile rings distant gongs, bounces off crates, and expires past max range', () => {
    const objects = createInitialGalleryFieldObjects();
    const crate1 = objects.find((o) => o.id === 'crate-midway-1')!;
    const gong1 = objects.find((o) => o.id === 'switch-bell-1')!;

    // Punt from well left of gong1 hits it across long range
    const projToGong = createFaygoProjectile(1, gong1.x - 240, 0, 'right');
    let result = stepFaygoProjectile(projToGong, 0.05, objects);
    let steps = 0;
    while (result.outcome === 'flying' && steps < 30) {
      result = stepFaygoProjectile(projToGong, 0.05, objects);
      steps += 1;
    }
    assert.equal(result.outcome, 'activated-switch');
    assert.equal(result.hitObjectId, gong1.id);
    assert.equal(projToGong.active, false);

    // Punting into a crate bounces off and hints to switch to Violent J
    const projToCrate = createFaygoProjectile(2, crate1.x - 90, 0, 'right');
    let crateResult = stepFaygoProjectile(projToCrate, 0.05, objects);
    while (crateResult.outcome === 'flying') {
      crateResult = stepFaygoProjectile(projToCrate, 0.05, objects);
    }
    assert.equal(crateResult.outcome, 'wrong-ability');
    assert.equal(crateResult.hitObjectId, crate1.id);
    assert.match(crateResult.feedbackText ?? '', /Violent J/i);

    // Punting into open space expires after maxRangePx
    const emptyProj = createFaygoProjectile(3, 800, 0, 'left', 220);
    let emptyResult = stepFaygoProjectile(emptyProj, 0.1, objects);
    while (emptyResult.outcome === 'flying') {
      emptyResult = stepFaygoProjectile(emptyProj, 0.1, objects);
    }
    assert.equal(emptyResult.outcome, 'expired');
    assert.equal(emptyProj.active, false);
  });

  it('manages Bug Fables Front (+1 ATK)/Back formation, Rotate Front, and dual-turn rounds', () => {
    const init = createInitialPartyBattleState('partner-violent-j');
    assert.equal(getFrontHeroId(init), 'partner-violent-j');
    assert.equal(getFormationAttackBonus(init, 'partner-violent-j'), 1);
    assert.equal(getFormationAttackBonus(init, 'partner-shaggy-2-dope'), 0);

    // Rotating front puts Shaggy in Front (+1 ATK) and focuses Shaggy
    const rotated = rotateBattleFormation(init);
    assert.equal(getFrontHeroId(rotated), 'partner-shaggy-2-dope');
    assert.equal(rotated.activeActorId, 'partner-shaggy-2-dope');
    assert.equal(getFormationAttackBonus(rotated, 'partner-shaggy-2-dope'), 1);
    assert.equal(getFormationAttackBonus(rotated, 'partner-violent-j'), 0);

    // Completing Shaggy's turn advances to Violent J (round not over yet!)
    const afterFirst = completeHeroTurn(rotated, 'partner-shaggy-2-dope');
    assert.equal(afterFirst.roundComplete, false);
    assert.equal(afterFirst.nextFormation.activeActorId, 'partner-violent-j');
    assert.equal(afterFirst.nextFormation.heroes['partner-shaggy-2-dope'].hasActed, true);

    // Completing Violent J's turn finishes the player round
    const afterSecond = completeHeroTurn(afterFirst.nextFormation, 'partner-violent-j');
    assert.equal(afterSecond.roundComplete, true);

    // Resetting the round restores both heroes' actions
    const newRound = resetPartyRoundTurns(afterSecond.nextFormation);
    assert.equal(newRound.heroes['partner-shaggy-2-dope'].hasActed, false);
    assert.equal(newRound.heroes['partner-violent-j'].hasActed, false);
  });

  it('supports Bug Fables Turn Relay (-1 ATK exhaustion penalty) and enemy Front-hero targeting with KO fallback', () => {
    const init = createInitialPartyBattleState('partner-violent-j');

    // Cannot waste a turn relaying to a teammate who still has their own turn ready
    assert.equal(relayHeroTurn(init, 'partner-violent-j', 'partner-shaggy-2-dope'), null);

    // Violent J acts first
    const afterJ = completeHeroTurn(init, 'partner-violent-j').nextFormation;
    assert.equal(afterJ.activeActorId, 'partner-shaggy-2-dope');

    // Shaggy relays their turn back to Violent J
    const relayed = relayHeroTurn(afterJ, 'partner-shaggy-2-dope', 'partner-violent-j');
    assert.ok(relayed);
    assert.equal(relayed.activeActorId, 'partner-violent-j');
    assert.equal(relayed.heroes['partner-shaggy-2-dope'].hasActed, true);
    assert.equal(relayed.heroes['partner-violent-j'].hasActed, false);
    assert.equal(relayed.heroes['partner-violent-j'].exhaustionPenalty, 1);
    // Front (+1) minus Exhaustion (-1) = 0 net attack bonus
    assert.equal(getFormationAttackBonus(relayed, 'partner-violent-j'), 0);

    // Enemy targets Front hero first; falls back to Back hero when Front is KO'd
    assert.equal(pickEnemyTargetHeroId(relayed), 'partner-violent-j');
    assert.equal(isPartyDefeated(relayed), false);

    const frontKo = {
      ...relayed,
      heroes: {
        ...relayed.heroes,
        'partner-violent-j': { ...relayed.heroes['partner-violent-j'], hp: 0 },
      },
    };
    assert.equal(pickEnemyTargetHeroId(frontKo), 'partner-shaggy-2-dope');
    assert.equal(isPartyDefeated(frontKo), false);

    const allKo = {
      ...frontKo,
      heroes: {
        ...frontKo.heroes,
        'partner-shaggy-2-dope': { ...frontKo.heroes['partner-shaggy-2-dope'], hp: 0 },
      },
    };
    assert.equal(pickEnemyTargetHeroId(allKo), null);
    assert.equal(isPartyDefeated(allKo), true);
  });

  it('calculates protagonist move damage with Front bonus and armor pierce on NICE', () => {
    const vj = getProtagonistSpec('partner-violent-j');
    const niceChop = calculateProtagonistMoveDamage({
      move: vj.primaryMove, // base 4, bonus 2, pierce 1
      actionSuccess: true,
      formationAttackBonus: 1, // Front row
      enemyDef: 2,
      enemyDefDebuff: 0,
    });
    // raw = 4 + 2 + 1 = 7; effDef = 2 - 1 = 1; final = 6
    assert.equal(niceChop.rawDamage, 7);
    assert.equal(niceChop.effectiveDef, 1);
    assert.equal(niceChop.finalDamage, 6);
    assert.equal(niceChop.cpGained, 95);

    const missedChop = calculateProtagonistMoveDamage({
      move: vj.primaryMove,
      actionSuccess: false,
      formationAttackBonus: 0,
      enemyDef: 2,
      enemyDefDebuff: 0,
    });
    // raw = 4; effDef = 2; final = 2
    assert.equal(missedChop.finalDamage, 2);
    assert.equal(missedChop.cpGained, 40);
  });

  it('removes the generic random Juggalo from live Room 1 Gallery and Room 2 Battle scenes', () => {
    const gallerySrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/scenes/DarkCarnivalGallery.tsx'),
      'utf8'
    );
    const battleSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/scenes/MidwayBattleStage.tsx'),
      'utf8'
    );

    assert.equal(gallerySrc.includes('protagonist-juggalo'), false);
    assert.equal(battleSrc.includes('protagonist-juggalo'), false);
  });
});
