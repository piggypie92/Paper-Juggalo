export type PlayablePartnerId = 'partner-violent-j' | 'partner-shaggy-2-dope';

export interface PartnerBattleMoveSpec {
  id: 'hatchet-slash' | 'faygo-rocket';
  name: string;
  fpCost: number;
  baseDamage: number;
  bonusDamage: number;
  actionPrompt: string;
  description: string;
  targetAll?: boolean;
  accentColor: string;
}

export interface PlayablePartnerSpec {
  rigId: PlayablePartnerId;
  name: string;
  shortName: string;
  title: string;
  accentColor: string;
  badgeColor: string;
  voicePitchHz: number;
  galleryTagline: string;
  battleMove: PartnerBattleMoveSpec;
  tattleLines: Record<string, string>;
}

export const PLAYABLE_PARTNERS: PlayablePartnerSpec[] = [
  {
    rigId: 'partner-violent-j',
    name: 'Violent J',
    shortName: 'Violent J',
    title: 'Duke of the Wicked',
    accentColor: '#dc2626',
    badgeColor: '#ef4444',
    voicePitchHz: 240,
    galleryTagline: 'Hatchet Swing bruiser — smashes Cracked Midway Crates & leads heavy strikes.',
    battleMove: {
      id: 'hatchet-slash',
      name: 'Hatchet Swing',
      fpCost: 0,
      baseDamage: 4,
      bonusDamage: 2,
      actionPrompt: 'Press SPACE at peak hatchet swing!',
      description: 'Violent J swings his rusty hatchet like a hammer, piercing 1 DEF on NICE.',
      accentColor: '#dc2626',
    },
    tattleLines: {
      'enemy-chicken':
        'That is a Barn-Yard Chicken! Max HP 10, ATK 2. Watch its beak lunge—press SPACE right before impact to Guard or Superguard!',
      'enemy-richie':
        'Richie Boy! Max HP 14, ATK 3, DEF 2. His tuxedo shrugs off weak hits—swing a charged Hatchet or punt Faygo!',
      'enemy-piggie':
        'Slumlord Piggie! Max HP 18, ATK 4, DEF 1. Heavy baton swings hit hard, so time your Superguard or Relay a turn!',
    },
  },
  {
    rigId: 'partner-shaggy-2-dope',
    name: 'Shaggy 2 Dope',
    shortName: 'Shaggy',
    title: 'Southwest Strangla',
    accentColor: '#84cc16',
    badgeColor: '#a3e635',
    voicePitchHz: 315,
    galleryTagline: 'Faygo Punt specialist — launches bottles at distant gongs & splashes all foes.',
    battleMove: {
      id: 'faygo-rocket',
      name: 'Faygo Rocket',
      fpCost: 2,
      baseDamage: 3,
      bonusDamage: 2,
      actionPrompt: 'Press SPACE when the foam crests!',
      description: 'Shaggy punts a shaken Faygo bottle that splashes ALL foes!',
      targetAll: true,
      accentColor: '#fb7185',
    },
    tattleLines: {
      'enemy-chicken':
        'Yo, that\'s a Barn-Yard Chicken! 10 HP, 2 ATK. One fizzy Faygo Punt sends feathers flyin\' across the whole stage!',
      'enemy-richie':
        'Check out Richie Boy—14 HP, 3 ATK, 2 DEF. He hates gettin\' sticky, so punt Faygo right past his armor!',
      'enemy-piggie':
        'Slumlord Piggie on patrol! 18 HP, 4 ATK, 1 DEF. Keep your eyes on his wind-up baton and pop a Superguard right on the flash!',
    },
  },
];

export const PLAYABLE_PARTNER_MAP: Record<PlayablePartnerId, PlayablePartnerSpec> = {
  'partner-violent-j': PLAYABLE_PARTNERS[0],
  'partner-shaggy-2-dope': PLAYABLE_PARTNERS[1],
};

export function getPartnerSpec(partnerId: PlayablePartnerId): PlayablePartnerSpec {
  return PLAYABLE_PARTNER_MAP[partnerId] ?? PLAYABLE_PARTNERS[0];
}

export function getNextPartnerId(current: PlayablePartnerId): PlayablePartnerId {
  return current === 'partner-violent-j' ? 'partner-shaggy-2-dope' : 'partner-violent-j';
}
