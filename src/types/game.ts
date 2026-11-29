export type RoomId = 'gallery' | 'sandbox';

export type GameScreenState = 'title' | 'playing' | 'paused' | 'gameover';

export type JokerCardId =
  | 'carnival-of-carnage'
  | 'ringmaster'
  | 'riddle-box'
  | 'great-milenko'
  | 'jeckel-brothers'
  | 'wraith-shangri-la'
  | 'wraith-hells-pit';

export type EnemyId = 'chicken' | 'richie' | 'piggie';

export type RigAnimationState =
  | 'idle'
  | 'walk'
  | 'jump'
  | 'talk'
  | 'attack'
  | 'hurt'
  | 'guard'
  | 'float'
  | 'celebrate';

export type PaperFinishMode = 'auto' | 'standard' | 'cardstock';

export type RigPartId =
  | 'backProp'
  | 'backHair'
  | 'leftLeg'
  | 'rightLeg'
  | 'torso'
  | 'leftArm'
  | 'rightArm'
  | 'rightHandFront'
  | 'head'
  | 'faceNeutral'
  | 'faceTalk'
  | 'faceAttack'
  | 'faceHurt'
  | 'frontHair'
  | 'frontProp';

export interface RigPart {
  id: RigPartId;
  zIndex: number;
  pivotX: number;
  pivotY: number;
  svgPaths: string;
  parentId?: RigPartId;
}

export interface PaperRigSpec {
  id: string;
  label: string;
  category: 'party' | 'spirit' | 'enemy';
  viewBox: string;
  strokeWidth: number;
  stickerBorderWidth: number;
  auraColor?: string;
  parts: RigPart[];
}

export type FacepaintPresetId =
  | 'classic-triangles'
  | 'jagged-smiles'
  | 'milenko-diamond'
  | 'minimal-goth';

export type PropPresetId = 'faygo-moon-mist' | 'faygo-redpop' | 'rusty-mic';

export interface ProtagonistCustomization {
  displayName: string;
  facepaintPreset: FacepaintPresetId;
  hoodieColor: string;
  accentColor: string;
  shoeColor: string;
  propPreset: PropPresetId;
}

export type PaperMarioPresetId = 'pm64' | 'ttyd' | 'spm';

export interface RigVisualOverrides {
  strokeWidth: number;
  stickerBorderWidth: number;
  flipDurationMs: number;
}

export interface CustomizationConfig {
  paperMarioPreset: PaperMarioPresetId;
  sfxEnabled: boolean;
  sfxVolume: number;
  shakeStrength?: number;
  reduceFlashing?: boolean;
  showDebugHitboxes: boolean;
  protagonist: ProtagonistCustomization;
  rigVisualOverrides: RigVisualOverrides;
}

export type SpiritPowerEffectType =
  | 'pierce'
  | 'defense-down'
  | 'random-effect'
  | 'heal'
  | 'burn'
  | 'shield'
  | 'abyssal';

export interface JokerSpiritPower {
  name: string;
  cpCost: number;
  target: 'single' | 'all-enemies' | 'party';
  effectType: SpiritPowerEffectType;
  baseValue: number;
  secondaryValue?: number;
  durationTurns?: number;
  statusEffect?: 'def-down' | 'stun' | 'burn' | 'shield' | 'none';
  description: string;
}

export interface JokerCardArtworkLayer {
  label: string;
  url: string;
}

export interface JokerCardArtworkAssets {
  fullArtworkUrl: string;
  vectorUrl?: string;
  layers?: JokerCardArtworkLayer[];
}

export interface JokerCardSpirit {
  id: JokerCardId;
  order: number;
  title: string;
  releaseYear: number;
  discogsMasterId: number | null;
  isDualSpirit: boolean;
  spiritRigIds: string[];
  accentColor: string;
  secondaryColor: string;
  pedestalX: number;
  loreSummary: string;
  visualMotifs: string[];
  artworkAssets?: JokerCardArtworkAssets;
  starPower: JokerSpiritPower;
}

export interface DialogueLine {
  speaker: string;
  speakerRole: 'protagonist' | 'partner' | 'spirit' | 'narrator';
  portraitRigId: string;
  accentColor?: string;
  text: string;
}

export interface DialogueEntry {
  id: string;
  label: string;
  lines: DialogueLine[];
}

export interface EnemySpec {
  id: EnemyId;
  name: string;
  archetypeLabel: string;
  rigId: string;
  maxHp: number;
  atk: number;
  def: number;
  loreSource: string;
  tattleDialogueId: string;
  attackName: string;
  attackWarningText: string;
  weaknessTag: string;
  accentColor: string;
}

export interface PaperMarioMechanicsConfig {
  pillars: {
    pm64: {
      starSpiritCount: number;
      startingHp: number;
      startingFp: number;
      turnBasedActionCommands: boolean;
    };
    ttyd: {
      paperDollModularRig: boolean;
      partnerTattleEnabled: boolean;
      stageCurtainBattleRoom: boolean;
      guardTimingWindowMs: number;
      superguardTimingWindowMs: number;
    };
    spm: {
      paperFlipDurationMs: number;
      boldOutlinePx: number;
      snappyUiPopScale: number;
    };
  };
  presets: Record<
    PaperMarioPresetId,
    {
      label: string;
      description: string;
      strokeWidth: number;
      stickerBorderWidth: number;
      flipDurationMs: number;
      actionCommandWindowMs: number;
      walkSpeedMultiplier: number;
    }
  >;
  movement: {
    walkSpeedPxPerSec: number;
    depthMinZ: number;
    depthMaxZ: number;
    jumpVelocity: number;
    gravity: number;
    partnerFollowDelayFrames: number;
    galleryWidthPx: number;
    archwayX: number;
    interactRadiusPx: number;
  };
  combat: {
    actionCommandWindowMs: number;
    actionCommandBonusDamage: number;
    guardDamageReduction: number;
    superguardCounterDamage: number;
    maxCarnivalPower: number;
    spiritPowerUnitCost: number;
    startingCarnivalPower: number;
    faygoTossFpCost: number;
    jumpBaseDamage: number;
    faygoBaseDamage: number;
    faygoArmorPierce: number;
  };
}
