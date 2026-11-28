import type { PaperRigSpec } from '../../types/game';

// Room 2 Midway Battle Stage Practice Enemy Rigs: chicken, richie, piggie
// CUSTOMIZE: Add new enemies here and register their ID in src/data/enemies.json

export const ENEMY_RIGS: PaperRigSpec[] = [
  // 1. BARN-YARD CHICKEN (Chicken Huntin' archetype)
  {
    id: 'enemy-chicken',
    label: 'Barn-Yard Chicken',
    category: 'enemy',
    viewBox: '0 0 120 140',
    strokeWidth: 3.5,
    stickerBorderWidth: 3.0,
    parts: [
      {
        id: 'backProp',
        zIndex: 1,
        pivotX: 88,
        pivotY: 88,
        svgPaths: `<path d="M84 80 L104 68 L98 84 L108 86 L90 96 Z" fill="#fafaf9" stroke="#09090b" stroke-linejoin="round" />`,
      },
      {
        id: 'leftLeg',
        zIndex: 2,
        pivotX: 48,
        pivotY: 106,
        svgPaths: `
          <line x1="48" y1="104" x2="46" y2="126" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" />
          <path d="M36 126 L54 126" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" />
        `,
      },
      {
        id: 'rightLeg',
        zIndex: 3,
        pivotX: 70,
        pivotY: 106,
        svgPaths: `
          <line x1="70" y1="104" x2="72" y2="126" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" />
          <path d="M62 126 L80 126" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" />
        `,
      },
      {
        // Blue denim barn overalls over feathered body
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 88,
        svgPaths: `
          <ellipse cx="60" cy="86" rx="26" ry="22" fill="#fafaf9" stroke="#09090b" />
          <path d="M38 82 L82 82 L80 105 Q60 111 40 105 Z" fill="#2563eb" stroke="#09090b" />
          <rect x="44" y="70" width="8" height="16" fill="#2563eb" stroke="#09090b" stroke-width="2" />
          <rect x="68" y="70" width="8" height="16" fill="#2563eb" stroke="#09090b" stroke-width="2" />
          <circle cx="48" cy="83" r="2.5" fill="#fbbf24" />
          <circle cx="72" cy="83" r="2.5" fill="#fbbf24" />
        `,
      },
      {
        id: 'leftArm',
        zIndex: 5,
        pivotX: 36,
        pivotY: 82,
        svgPaths: `<path d="M38 78 Q16 74 18 92 Q28 96 38 90 Z" fill="#fafaf9" stroke="#09090b" />`,
      },
      {
        id: 'rightArm',
        zIndex: 5,
        pivotX: 84,
        pivotY: 82,
        svgPaths: `<path d="M82 78 Q104 74 102 92 Q92 96 82 90 Z" fill="#fafaf9" stroke="#09090b" />`,
      },
      {
        // Chicken head + barn-yard red cap + comb
        id: 'head',
        zIndex: 7,
        pivotX: 58,
        pivotY: 54,
        svgPaths: `
          <ellipse cx="58" cy="52" rx="20" ry="19" fill="#fafaf9" stroke="#09090b" />
          <path d="M40 42 Q58 24 78 42 Z" fill="#dc2626" stroke="#09090b" />
          <path d="M30 42 L56 42 L54 47 L28 46 Z" fill="#b91c1c" stroke="#09090b" stroke-linejoin="round" />
          <circle cx="62" cy="27" r="5" fill="#ef4444" stroke="#09090b" />
        `,
      },
      {
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 58,
        pivotY: 54,
        svgPaths: `
          <circle cx="48" cy="52" r="3.4" fill="#09090b" />
          <circle cx="64" cy="52" r="3.4" fill="#09090b" />
          <polygon points="36,58 50,55 48,64" fill="#f59e0b" stroke="#09090b" stroke-linejoin="round" />
          <ellipse cx="52" cy="66" rx="4" ry="5" fill="#dc2626" stroke="#09090b" stroke-width="2" />
        `,
      },
      {
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 58,
        pivotY: 54,
        svgPaths: `
          <circle cx="48" cy="51" r="3.6" fill="#09090b" />
          <circle cx="64" cy="51" r="3.6" fill="#09090b" />
          <polygon points="33,56 50,53 48,60" fill="#f59e0b" stroke="#09090b" />
          <polygon points="36,62 50,60 48,67" fill="#d97706" stroke="#09090b" />
        `,
      },
    ],
  },

  // 2. RICHIE BOY (Beverly Kills greed archetype)
  {
    id: 'enemy-richie',
    label: 'Richie Boy',
    category: 'enemy',
    viewBox: '0 0 120 140',
    strokeWidth: 3.5,
    stickerBorderWidth: 3.0,
    parts: [
      {
        id: 'leftLeg',
        zIndex: 2,
        pivotX: 48,
        pivotY: 102,
        svgPaths: `
          <rect x="42" y="100" width="12" height="22" rx="3" fill="#09090b" stroke="#09090b" />
          <ellipse cx="46" cy="126" rx="10" ry="5" fill="#18181b" stroke="#09090b" />
        `,
      },
      {
        id: 'rightLeg',
        zIndex: 3,
        pivotX: 70,
        pivotY: 102,
        svgPaths: `
          <rect x="64" y="100" width="12" height="22" rx="3" fill="#09090b" stroke="#09090b" />
          <ellipse cx="72" cy="126" rx="10" ry="5" fill="#18181b" stroke="#09090b" />
        `,
      },
      {
        // Sleek black tuxedo & white shirt V
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 86,
        svgPaths: `
          <path d="M38 66 L82 66 L84 104 L36 104 Z" fill="#18181b" stroke="#09090b" />
          <polygon points="50,66 60,92 70,66" fill="#fafaf9" stroke="#09090b" stroke-width="2" />
          <polygon points="52,70 60,74 68,70 68,77 60,74 52,77" fill="#dc2626" stroke="#09090b" stroke-width="1.6" />
          <circle cx="72" cy="78" r="3.5" fill="#ef4444" stroke="#09090b" stroke-width="1.5" />
        `,
      },
      {
        id: 'leftArm',
        zIndex: 5,
        pivotX: 38,
        pivotY: 72,
        svgPaths: `
          <path d="M38 69 L24 88 L31 94 L42 78 Z" fill="#18181b" stroke="#09090b" />
          <circle cx="26" cy="92" r="5.5" fill="#fed7aa" stroke="#09090b" />
        `,
      },
      {
        id: 'rightArm',
        zIndex: 5,
        pivotX: 82,
        pivotY: 72,
        svgPaths: `
          <path d="M82 69 L96 86 L88 92 L78 78 Z" fill="#18181b" stroke="#09090b" />
          <circle cx="93" cy="90" r="5.5" fill="#fed7aa" stroke="#09090b" />
        `,
      },
      {
        // Snobby face + tall top hat with gold band
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 50,
        svgPaths: `
          <ellipse cx="60" cy="50" rx="20" ry="19" fill="#fed7aa" stroke="#09090b" />
          <rect x="44" y="10" width="32" height="24" rx="2" fill="#09090b" stroke="#09090b" />
          <rect x="44" y="26" width="32" height="6" fill="#eab308" stroke="#09090b" stroke-width="1.8" />
          <ellipse cx="60" cy="34" rx="27" ry="5" fill="#18181b" stroke="#09090b" />
        `,
      },
      {
        // Gold monocle & smug smirk
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 60,
        pivotY: 50,
        svgPaths: `
          <circle cx="51" cy="49" r="6" fill="#bae6fd" fill-opacity="0.45" stroke="#eab308" stroke-width="2.6" />
          <line x1="45" y1="53" x2="43" y2="66" stroke="#eab308" stroke-width="1.8" />
          <circle cx="51" cy="49" r="2.4" fill="#09090b" />
          <circle cx="68" cy="49" r="2.4" fill="#09090b" />
          <path d="M52 59 Q62 56 70 60" stroke="#09090b" stroke-width="2.6" fill="none" stroke-linecap="round" />
        `,
      },
      {
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 60,
        pivotY: 50,
        svgPaths: `
          <circle cx="51" cy="49" r="6" fill="#bae6fd" fill-opacity="0.45" stroke="#eab308" stroke-width="2.6" />
          <circle cx="51" cy="49" r="2.4" fill="#09090b" />
          <circle cx="68" cy="49" r="2.4" fill="#09090b" />
          <ellipse cx="60" cy="60" rx="5.5" ry="4" fill="#09090b" />
        `,
      },
      {
        // Green $ money sack
        id: 'frontProp',
        zIndex: 9,
        pivotX: 26,
        pivotY: 88,
        svgPaths: `
          <g transform="translate(6, 78)">
            <path d="M12 6 Q24 12 24 26 Q24 38 14 38 Q4 38 4 26 Q4 12 12 6 Z" fill="#16a34a" stroke="#09090b" />
            <path d="M9 4 L19 4 L16 10 L12 10 Z" fill="#15803d" stroke="#09090b" stroke-width="2" />
            <text x="14" y="29" text-anchor="middle" font-size="15" font-weight="800" fill="#fef08a" stroke="#09090b" stroke-width="1">$</text>
          </g>
        `,
      },
    ],
  },

  // 3. SLUMLORD PIGGIE (Piggy Pie archetype)
  {
    id: 'enemy-piggie',
    label: 'Slumlord Piggie',
    category: 'enemy',
    viewBox: '0 0 120 140',
    strokeWidth: 3.5,
    stickerBorderWidth: 3.0,
    parts: [
      {
        id: 'leftLeg',
        zIndex: 2,
        pivotX: 44,
        pivotY: 106,
        svgPaths: `
          <rect x="35" y="102" width="18" height="22" rx="4" fill="#27272a" stroke="#09090b" />
          <ellipse cx="44" cy="126" rx="12" ry="6" fill="#09090b" stroke="#09090b" />
        `,
      },
      {
        id: 'rightLeg',
        zIndex: 3,
        pivotX: 76,
        pivotY: 106,
        svgPaths: `
          <rect x="67" y="102" width="18" height="22" rx="4" fill="#27272a" stroke="#09090b" />
          <ellipse cx="76" cy="126" rx="12" ry="6" fill="#09090b" stroke="#09090b" />
        `,
      },
      {
        // Broad heavyweight slumlord suit
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 86,
        svgPaths: `
          <ellipse cx="60" cy="88" rx="34" ry="25" fill="#3f3f46" stroke="#09090b" />
          <polygon points="48,66 60,96 72,66" fill="#fafaf9" stroke="#09090b" stroke-width="2" />
          <polygon points="57,68 63,68 65,92 60,99 55,92" fill="#dc2626" stroke="#09090b" stroke-width="1.8" />
          <circle cx="48" cy="96" r="3" fill="#fbbf24" />
          <circle cx="72" cy="96" r="3" fill="#fbbf24" />
        `,
      },
      {
        id: 'leftArm',
        zIndex: 5,
        pivotX: 28,
        pivotY: 78,
        svgPaths: `
          <path d="M30 74 L12 90 L20 98 L36 86 Z" fill="#3f3f46" stroke="#09090b" />
          <circle cx="16" cy="95" r="7" fill="#f9a8d4" stroke="#09090b" />
        `,
      },
      {
        id: 'rightArm',
        zIndex: 5,
        pivotX: 92,
        pivotY: 78,
        svgPaths: `
          <path d="M90 74 L108 90 L100 98 L84 86 Z" fill="#3f3f46" stroke="#09090b" />
          <circle cx="104" cy="95" r="7" fill="#f9a8d4" stroke="#09090b" />
        `,
      },
      {
        // Pig head + crooked gold crown
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <polygon points="36,36 42,20 52,32" fill="#f472b6" stroke="#09090b" stroke-linejoin="round" />
          <polygon points="84,36 78,20 68,32" fill="#f472b6" stroke="#09090b" stroke-linejoin="round" />
          <ellipse cx="60" cy="48" rx="24" ry="20" fill="#f9a8d4" stroke="#09090b" />
          <g transform="translate(50, 14) rotate(12)">
            <polygon points="0,18 4,4 12,12 18,2 24,12 32,5 30,18" fill="#eab308" stroke="#09090b" stroke-linejoin="round" />
            <circle cx="16" cy="13" r="2.2" fill="#dc2626" />
          </g>
        `,
      },
      {
        // Snout & heavy scowl
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <line x1="42" y1="39" x2="54" y2="43" stroke="#09090b" stroke-width="3" stroke-linecap="round" />
          <line x1="78" y1="39" x2="66" y2="43" stroke="#09090b" stroke-width="3" stroke-linecap="round" />
          <circle cx="48" cy="45" r="2.8" fill="#09090b" />
          <circle cx="72" cy="45" r="2.8" fill="#09090b" />
          <ellipse cx="60" cy="53" rx="11" ry="7.5" fill="#f472b6" stroke="#09090b" stroke-width="2.5" />
          <ellipse cx="56" cy="53" rx="2.2" ry="3.2" fill="#09090b" />
          <ellipse cx="64" cy="53" rx="2.2" ry="3.2" fill="#09090b" />
        `,
      },
      {
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <circle cx="48" cy="44" r="3" fill="#09090b" />
          <circle cx="72" cy="44" r="3" fill="#09090b" />
          <ellipse cx="60" cy="52" rx="11" ry="7" fill="#f472b6" stroke="#09090b" stroke-width="2.5" />
          <ellipse cx="56" cy="52" rx="2.2" ry="3" fill="#09090b" />
          <ellipse cx="64" cy="52" rx="2.2" ry="3" fill="#09090b" />
          <path d="M52 62 Q60 67 68 62" stroke="#09090b" stroke-width="3" fill="none" />
        `,
      },
    ],
  },
];
