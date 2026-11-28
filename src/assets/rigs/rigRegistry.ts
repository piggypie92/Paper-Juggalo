import type { PaperRigSpec, ProtagonistCustomization, RigVisualOverrides } from '../../types/game';
import { ENEMY_RIGS } from './enemyRigs';
import { buildProtagonistRig, VIOLENT_J_MILENKO_RIG } from './partyRigs';
import { SPIRIT_RIGS } from './spiritRigs';

export type RigRegistryMap = Record<string, PaperRigSpec>;

/**
 * Merges party rigs (applying live protagonist customization), all 8 First Deck
 * Joker's Card spirit rigs, and all 3 enemy rigs, injecting calibrated stroke
 * and sticker-border overrides across every rig.
 */
export function getRigRegistry(
  custom: ProtagonistCustomization,
  visualOverrides: RigVisualOverrides,
  customRigOverrides?: Record<string, PaperRigSpec>
): RigRegistryMap {
  const allRigs: PaperRigSpec[] = [
    buildProtagonistRig(custom),
    VIOLENT_J_MILENKO_RIG,
    ...SPIRIT_RIGS,
    ...ENEMY_RIGS,
  ];

  const registry: RigRegistryMap = {};
  for (const rig of allRigs) {
    const edited = customRigOverrides?.[rig.id];
    registry[rig.id] = {
      ...(edited ?? rig),
      strokeWidth: edited ? edited.strokeWidth : visualOverrides.strokeWidth,
      stickerBorderWidth: edited ? edited.stickerBorderWidth : visualOverrides.stickerBorderWidth,
    };
  }
  return registry;
}
