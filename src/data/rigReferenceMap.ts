export interface RigReferencePairing {
  rigId: string;
  archetype: string;
  finishStyle: 'ttyd-flat-cel';
  referenceModelIds: string[];
  proportionNotes: string;
}

export const RIG_PMTTYD_REFERENCE_MAP: Record<string, RigReferencePairing> = {
  'partner-violent-j': {
    rigId: 'partner-violent-j',
    archetype: 'Burly Glitz Pit Heavyweight (3/4)',
    finishStyle: 'ttyd-flat-cel',
    referenceModelIds: ['340359', '337519', '340360'],
    proportionNotes:
      'Broad muscular shoulders & barrel-chest football jersey anchored on Rawk Hawk, Lord Crump, and Macho Grubba; head seated deep in collar, chunky gloved fists, wide-planted cargo jorts & bulbous work boots.',
  },
  'protagonist-juggalo': {
    rigId: 'protagonist-juggalo',
    archetype: 'Classic TTYD 3/4 Hero',
    finishStyle: 'ttyd-flat-cel',
    referenceModelIds: ['320328', '320293'],
    proportionNotes:
      'Heroic 3/4 Mario & Bandit proportions: expressive oversized head, draped carnival hoodie torso, chunky gloved mittens, and stepped rounded sneakers.',
  },
  'partner-shaggy-2-dope': {
    rigId: 'partner-shaggy-2-dope',
    archetype: 'Athletic 3/4 TTYD Partner',
    finishStyle: 'ttyd-flat-cel',
    referenceModelIds: ['320886', '335324', '335318'],
    proportionNotes:
      'Leaner agile partner silhouette contrasting Violent J heavyweight mass; anchored on Luigi, Koops, and Goombella with forward 3/4 stance and split-layer Faygo grip.',
  },
  'enemy-chicken': {
    rigId: 'enemy-chicken',
    archetype: '3/4 Barn-Yard TTYD Enemy',
    finishStyle: 'ttyd-flat-cel',
    referenceModelIds: ['320293', '321345'],
    proportionNotes:
      'Compact mischievous 3/4 enemy silhouette with bold flat-cel denim overalls, tilted trucker cap, sharp forward beak, and animated wing cutouts.',
  },
  'enemy-richie': {
    rigId: 'enemy-richie',
    archetype: '3/4 Pompous TTYD VIP',
    finishStyle: 'ttyd-flat-cel',
    referenceModelIds: ['340354', '343080'],
    proportionNotes:
      'Smug 3/4 Grubba-inspired tuxedo posture with tilted top hat, gleaming monocle, oversized mittens, and bulging $ money sack.',
  },
  'enemy-piggie': {
    rigId: 'enemy-piggie',
    archetype: '3/4 Heavyweight Slumlord',
    finishStyle: 'ttyd-flat-cel',
    referenceModelIds: ['337519', '340360'],
    proportionNotes:
      'Round barrel-belly Lord Crump silhouette in charcoal pinstripe suit, crooked jeweled crown, wide pig snout, and stubby planted shoes.',
  },
  'spirit-carnival-of-carnage': {
    rigId: 'spirit-carnival-of-carnage',
    archetype: '3/4 Floating Carnival Phantom',
    finishStyle: 'ttyd-flat-cel',
    referenceModelIds: ['343080', '343078'],
    proportionNotes:
      'Authentic flat-cel 3/4 jester spirit pairing Doopliss mischievous stance & Vivian floating sweep with split magenta/cyan carnival craft.',
  },
  'spirit-ringmaster': {
    rigId: 'spirit-ringmaster',
    archetype: '3/4 Floating Dark Mastermind',
    finishStyle: 'ttyd-flat-cel',
    referenceModelIds: ['345783', '335329'],
    proportionNotes:
      'Commanding Grodus & Beldam silhouette in antique gold & deep ink with 3/4 tall top hat, sharp cape drape, and dramatic gesturing arms.',
  },
  'spirit-riddle-box': {
    rigId: 'spirit-riddle-box',
    archetype: '3/4 Spring-Loaded Jack-in-the-Box Spirit',
    finishStyle: 'ttyd-flat-cel',
    referenceModelIds: ['343254', '343257'],
    proportionNotes:
      'Chunky Bobbery & Cortez 3/4 faceted crank-box body crowned by neon-green and magenta-purple jester hood and manic grinning faceplate.',
  },
  'spirit-great-milenko': {
    rigId: 'spirit-great-milenko',
    archetype: '3/4 Floating Necromancer Illusionist',
    finishStyle: 'ttyd-flat-cel',
    referenceModelIds: ['326454', '347284'],
    proportionNotes:
      'Magikoopa & Shadow Queen dramatic 3/4 levitation with holographic color-shifting flat-cel crown/trim and detached floating sorcerer hands.',
  },
  'spirit-jeckel-jake': {
    rigId: 'spirit-jeckel-jake',
    archetype: '3/4 Floating Juggler Spirit (Good Brother)',
    finishStyle: 'ttyd-flat-cel',
    referenceModelIds: ['320329', '343078'],
    proportionNotes:
      'Atomic Boo & Vivian buoyant 3/4 silhouette in crimson-and-gold flat-cel cutouts with orbiting animated fireballs.',
  },
  'spirit-jeckel-jack': {
    rigId: 'spirit-jeckel-jack',
    archetype: '3/4 Floating Juggler Spirit (Sinister Brother)',
    finishStyle: 'ttyd-flat-cel',
    referenceModelIds: ['320329', '343078'],
    proportionNotes:
      'Mirrored sinister twin of Jake anchored on Atomic Boo & Vivian with jagged smile, crimson-gold flat-cel planes, and solo/tandem fireballs.',
  },
  'spirit-wraith-shangri-la': {
    rigId: 'spirit-wraith-shangri-la',
    archetype: '3/4 Celestial Hooded Spirit',
    finishStyle: 'ttyd-flat-cel',
    referenceModelIds: ['347284', '343078'],
    proportionNotes:
      'Shadow Queen regal hover & Vivian sweeping cowl silhouette in celestial cobalt/sky flat-cel robes with crisp golden starburst halo.',
  },
  'spirit-wraith-hells-pit': {
    rigId: 'spirit-wraith-hells-pit',
    archetype: '3/4 Infernal Horned Spirit',
    finishStyle: 'ttyd-flat-cel',
    referenceModelIds: ['347284', '343257'],
    proportionNotes:
      'Shadow Queen & Cortez jagged dark-boss silhouette in charred crimson/obsidian flat-cel tatters, swept crimson horns, and ember-flame backdrop.',
  },
};

export function getRigReferencePairing(rigId: string): RigReferencePairing | null {
  return RIG_PMTTYD_REFERENCE_MAP[rigId] ?? null;
}
