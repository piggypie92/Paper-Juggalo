import type { FacepaintPresetId, PaperRigSpec, PropPresetId, ProtagonistCustomization } from '../../types/game';

function getFacepaintSvg(preset: FacepaintPresetId, talking: boolean): string {
  // CUSTOMIZE: Edit protagonist facepaint SVG paths per preset here
  const mouth = talking
    ? '<ellipse cx="60" cy="54" rx="7.5" ry="5.5" fill="#09090b" /><path d="M55 56 Q60 58 65 56" stroke="#ef4444" stroke-width="2" fill="none" />'
    : '<path d="M51 53 Q60 59 69 53" stroke="#09090b" stroke-width="3.2" stroke-linecap="round" fill="none" />';

  switch (preset) {
    case 'classic-triangles':
      return `
        <polygon points="43,31 53,36 47,49" fill="#09090b" />
        <polygon points="77,31 67,36 73,49" fill="#09090b" />
        <circle cx="48" cy="40" r="2.6" fill="#fafaf9" />
        <circle cx="72" cy="40" r="2.6" fill="#fafaf9" />
        <polygon points="57,44 63,44 60,48" fill="#09090b" />
        <path d="M46 50 Q60 61 74 50 L70 57 Q60 63 50 57 Z" fill="#09090b" opacity="0.92" />
        ${talking ? '<ellipse cx="60" cy="54" rx="6.5" ry="4.5" fill="#ef4444" />' : '<path d="M51 53 Q60 57 69 53" stroke="#fafaf9" stroke-width="2" fill="none" />'}
      `;
    case 'jagged-smiles':
      return `
        <path d="M42 36 L49 32 L54 41 L46 46 Z" fill="#09090b" />
        <path d="M78 36 L71 32 L66 41 L74 46 Z" fill="#09090b" />
        <circle cx="48" cy="39" r="2.3" fill="#fafaf9" />
        <circle cx="72" cy="39" r="2.3" fill="#fafaf9" />
        <path d="M45 49 L50 55 L55 50 L60 56 L65 50 L70 55 L75 49" stroke="#09090b" stroke-width="3" fill="none" stroke-linejoin="round" />
        ${talking ? '<ellipse cx="60" cy="54" rx="6" ry="4.5" fill="#09090b" />' : ''}
      `;
    case 'milenko-diamond':
      return `
        <polygon points="48,30 55,40 48,49 41,40" fill="#09090b" />
        <polygon points="72,30 79,40 72,49 65,40" fill="#09090b" />
        <circle cx="48" cy="40" r="2.5" fill="#c084fc" />
        <circle cx="72" cy="40" r="2.5" fill="#c084fc" />
        <polygon points="60,26 63,31 60,36 57,31" fill="#9333ea" />
        ${mouth}
      `;
    case 'minimal-goth':
      return `
        <rect x="44" y="34" width="8" height="12" rx="3" fill="#09090b" />
        <rect x="68" y="34" width="8" height="12" rx="3" fill="#09090b" />
        <circle cx="48" cy="40" r="2.2" fill="#fafaf9" />
        <circle cx="72" cy="40" r="2.2" fill="#fafaf9" />
        <line x1="48" y1="46" x2="48" y2="53" stroke="#09090b" stroke-width="2.4" />
        <line x1="72" y1="46" x2="72" y2="53" stroke="#09090b" stroke-width="2.4" />
        ${mouth}
      `;
  }
}

function getHandPropSvg(prop: PropPresetId): string {
  // CUSTOMIZE: Edit protagonist hand prop geometry here
  switch (prop) {
    case 'faygo-moon-mist':
      return `
        <g transform="translate(86, 62) rotate(12)">
          <rect x="2" y="10" width="16" height="28" rx="4" fill="#84cc16" stroke="#09090b" />
          <path d="M5 10 L7 3 L13 3 L15 10 Z" fill="#bef264" stroke="#09090b" />
          <rect x="6" y="0" width="8" height="4" rx="1" fill="#166534" stroke="#09090b" />
          <rect x="3" y="18" width="14" height="10" fill="#fef08a" stroke="#09090b" stroke-width="1.8" />
          <circle cx="10" cy="23" r="3" fill="#15803d" />
        </g>
      `;
    case 'faygo-redpop':
      return `
        <g transform="translate(86, 62) rotate(12)">
          <rect x="2" y="10" width="16" height="28" rx="4" fill="#dc2626" stroke="#09090b" />
          <path d="M5 10 L7 3 L13 3 L15 10 Z" fill="#f87171" stroke="#09090b" />
          <rect x="6" y="0" width="8" height="4" rx="1" fill="#fafaf9" stroke="#09090b" />
          <rect x="3" y="18" width="14" height="10" fill="#fafaf9" stroke="#09090b" stroke-width="1.8" />
          <path d="M6 23 L14 23" stroke="#dc2626" stroke-width="3" />
        </g>
      `;
    case 'rusty-mic':
      return `
        <g transform="translate(86, 58) rotate(22)">
          <rect x="7" y="12" width="7" height="24" rx="2.5" fill="#52525b" stroke="#09090b" />
          <circle cx="10.5" cy="8" r="8" fill="#a1a1aa" stroke="#09090b" />
          <path d="M4 8 L17 8" stroke="#09090b" stroke-width="2" />
          <path d="M6 4 L15 12" stroke="#71717a" stroke-width="1.5" />
        </g>
      `;
  }
}

export function buildProtagonistRig(custom: ProtagonistCustomization): PaperRigSpec {
  const { hoodieColor, accentColor, shoeColor, facepaintPreset, propPreset } = custom;
  return {
    id: 'protagonist-juggalo',
    label: custom.displayName || 'Juggalo Soul',
    category: 'party',
    viewBox: '0 0 120 140',
    strokeWidth: 3.5,
    stickerBorderWidth: 3.0,
    parts: [
      {
        // CUSTOMIZE: Hoodie back collar & strings
        id: 'backProp',
        zIndex: 1,
        pivotX: 60,
        pivotY: 66,
        svgPaths: `<path d="M36 62 Q60 52 84 62 L86 78 L34 78 Z" fill="${accentColor}" stroke="#09090b" />`,
      },
      {
        // CUSTOMIZE: Left leg & shoe
        id: 'leftLeg',
        zIndex: 2,
        pivotX: 48,
        pivotY: 102,
        svgPaths: `
          <rect x="40" y="100" width="15" height="20" rx="4" fill="#27272a" stroke="#09090b" />
          <path d="M36 118 L57 118 Q60 129 53 130 L36 130 Q32 125 36 118 Z" fill="${shoeColor}" stroke="#09090b" />
          <line x1="36" y1="127" x2="56" y2="127" stroke="#fafaf9" stroke-width="2.2" />
        `,
      },
      {
        // CUSTOMIZE: Right leg & shoe
        id: 'rightLeg',
        zIndex: 3,
        pivotX: 72,
        pivotY: 102,
        svgPaths: `
          <rect x="65" y="100" width="15" height="20" rx="4" fill="#18181b" stroke="#09090b" />
          <path d="M63 118 L84 118 Q88 129 80 130 L63 130 Q60 125 63 118 Z" fill="${shoeColor}" stroke="#09090b" />
          <line x1="63" y1="127" x2="83" y2="127" stroke="#fafaf9" stroke-width="2.2" />
        `,
      },
      {
        // CUSTOMIZE: Oversized carnival hoodie torso
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 86,
        svgPaths: `
          <path d="M36 66 Q60 60 84 66 L88 104 Q60 109 32 104 Z" fill="${hoodieColor}" stroke="#09090b" />
          <path d="M44 86 L76 86 L74 102 L46 102 Z" fill="${accentColor}" opacity="0.28" stroke="#09090b" stroke-width="2" />
          <path d="M54 66 L54 84 M66 66 L66 84" stroke="#fafaf9" stroke-width="2.4" stroke-linecap="round" />
          <polygon points="60,72 65,78 60,84 55,78" fill="${accentColor}" stroke="#09090b" stroke-width="1.8" />
        `,
      },
      {
        // CUSTOMIZE: Left sleeve & hand
        id: 'leftArm',
        zIndex: 5,
        pivotX: 37,
        pivotY: 72,
        svgPaths: `
          <path d="M38 69 L24 89 L32 95 L42 78 Z" fill="${hoodieColor}" stroke="#09090b" />
          <circle cx="27" cy="94" r="6" fill="#fafaf9" stroke="#09090b" />
        `,
      },
      {
        // CUSTOMIZE: Right sleeve & hand
        id: 'rightArm',
        zIndex: 6,
        pivotX: 83,
        pivotY: 72,
        svgPaths: `
          <path d="M82 69 L95 87 L87 93 L78 78 Z" fill="${hoodieColor}" stroke="#09090b" />
          <circle cx="92" cy="91" r="6" fill="#fafaf9" stroke="#09090b" />
        `,
      },
      {
        // CUSTOMIZE: Paper Mario head silhouette & spiked hair
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 56,
        svgPaths: `
          <path d="M36 32 L32 18 L46 24 L54 11 L64 22 L76 12 L78 25 L90 21 L84 36 Z" fill="#18181b" stroke="#09090b" stroke-linejoin="round" />
          <ellipse cx="60" cy="43" rx="24" ry="22" fill="#fafaf9" stroke="#09090b" />
          <path d="M40 28 Q60 22 80 28" stroke="${accentColor}" stroke-width="3.5" fill="none" stroke-linecap="round" />
        `,
      },
      {
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 60,
        pivotY: 56,
        svgPaths: getFacepaintSvg(facepaintPreset, false),
      },
      {
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 60,
        pivotY: 56,
        svgPaths: getFacepaintSvg(facepaintPreset, true),
      },
      {
        id: 'frontProp',
        zIndex: 9,
        pivotX: 83,
        pivotY: 72,
        svgPaths: getHandPropSvg(propPreset),
      },
    ],
  };
}

// CUSTOMIZE: Milenko-Era (1997) Violent J Partner Rig
export const VIOLENT_J_MILENKO_RIG: PaperRigSpec = {
  id: 'partner-violent-j',
  label: 'Violent J (Milenko Era)',
  category: 'party',
  viewBox: '0 0 120 140',
  strokeWidth: 3.5,
  stickerBorderWidth: 3.0,
  parts: [
    {
      // High 1997 Milenko purple carnival collar
      id: 'backProp',
      zIndex: 1,
      pivotX: 60,
      pivotY: 64,
      svgPaths: `
        <path d="M30 56 L42 74 L78 74 L90 56 L78 61 L60 54 L42 61 Z" fill="#7e22ce" stroke="#09090b" stroke-linejoin="round" />
      `,
    },
    {
      id: 'leftLeg',
      zIndex: 2,
      pivotX: 47,
      pivotY: 102,
      svgPaths: `
        <rect x="37" y="99" width="18" height="22" rx="4" fill="#18181b" stroke="#09090b" />
        <path d="M33 119 L57 119 Q60 130 52 131 L34 131 Q30 125 33 119 Z" fill="#27272a" stroke="#09090b" />
        <line x1="35" y1="127" x2="55" y2="127" stroke="#9333ea" stroke-width="2.4" />
      `,
    },
    {
      id: 'rightLeg',
      zIndex: 3,
      pivotX: 73,
      pivotY: 102,
      svgPaths: `
        <rect x="65" y="99" width="18" height="22" rx="4" fill="#111113" stroke="#09090b" />
        <path d="M63 119 L87 119 Q90 130 82 131 L64 131 Q60 125 63 119 Z" fill="#27272a" stroke="#09090b" />
        <line x1="65" y1="127" x2="85" y2="127" stroke="#9333ea" stroke-width="2.4" />
      `,
    },
    {
      // Broad Milenko purple/black carnival jersey vest with bold gold J emblem
      id: 'torso',
      zIndex: 4,
      pivotX: 60,
      pivotY: 86,
      svgPaths: `
        <path d="M32 64 Q60 58 88 64 L92 104 Q60 110 28 104 Z" fill="#18181b" stroke="#09090b" />
        <path d="M32 64 L48 62 L46 105 L28 104 Z" fill="#6b21a8" stroke="#09090b" />
        <path d="M88 64 L72 62 L74 105 L92 104 Z" fill="#6b21a8" stroke="#09090b" />
        <path d="M55 72 L67 72 L67 90 Q67 97 59 97 Q53 97 53 91 L58 91 Q58 93 60 93 Q62 93 62 90 L62 77 L55 77 Z" fill="#fbbf24" stroke="#09090b" stroke-width="2" />
      `,
    },
    {
      id: 'leftArm',
      zIndex: 5,
      pivotX: 33,
      pivotY: 72,
      svgPaths: `
        <path d="M33 69 L18 89 L27 95 L38 78 Z" fill="#581c87" stroke="#09090b" />
        <circle cx="22" cy="94" r="6.5" fill="#fafaf9" stroke="#09090b" />
      `,
    },
    {
      id: 'rightArm',
      zIndex: 6,
      pivotX: 87,
      pivotY: 72,
      svgPaths: `
        <path d="M87 69 L101 86 L92 93 L82 78 Z" fill="#581c87" stroke="#09090b" />
        <circle cx="96" cy="90" r="6.5" fill="#fafaf9" stroke="#09090b" />
      `,
    },
    {
      // Spiked dark hair & classic chalk white paint base
      id: 'head',
      zIndex: 7,
      pivotX: 60,
      pivotY: 54,
      svgPaths: `
        <path d="M33 34 L25 14 L43 22 L50 8 L61 20 L72 7 L78 22 L95 14 L87 34 Z" fill="#09090b" stroke="#09090b" stroke-linejoin="round" />
        <ellipse cx="60" cy="43" rx="25" ry="22" fill="#fafaf9" stroke="#09090b" />
      `,
    },
    {
      // Angled black eye-triangles & upturned Milenko mouth paint
      id: 'faceNeutral',
      zIndex: 8,
      pivotX: 60,
      pivotY: 54,
      svgPaths: `
        <polygon points="40,30 55,36 46,48" fill="#09090b" />
        <polygon points="80,30 65,36 74,48" fill="#09090b" />
        <circle cx="48" cy="39" r="2.7" fill="#fafaf9" />
        <circle cx="72" cy="39" r="2.7" fill="#fafaf9" />
        <path d="M44 48 Q60 62 76 48 Q73 59 60 60 Q47 59 44 48 Z" fill="#09090b" />
        <path d="M51 53 Q60 57 69 53" stroke="#fafaf9" stroke-width="2.2" fill="none" />
      `,
    },
    {
      id: 'faceTalk',
      zIndex: 8,
      pivotX: 60,
      pivotY: 54,
      svgPaths: `
        <polygon points="40,29 55,35 46,48" fill="#09090b" />
        <polygon points="80,29 65,35 74,48" fill="#09090b" />
        <circle cx="48" cy="39" r="2.7" fill="#fafaf9" />
        <circle cx="72" cy="39" r="2.7" fill="#fafaf9" />
        <path d="M44 48 Q60 63 76 48 Q73 61 60 62 Q47 61 44 48 Z" fill="#09090b" />
        <ellipse cx="60" cy="54" rx="7" ry="4.5" fill="#dc2626" />
      `,
    },
    {
      // Handheld stage microphone
      id: 'frontProp',
      zIndex: 9,
      pivotX: 87,
      pivotY: 72,
      svgPaths: `
        <g transform="translate(91, 56) rotate(20)">
          <rect x="6" y="13" width="6.5" height="22" rx="2" fill="#27272a" stroke="#09090b" />
          <circle cx="9.2" cy="8.5" r="7.5" fill="#d4d4d8" stroke="#09090b" />
          <line x1="2.5" y1="8.5" x2="16" y2="8.5" stroke="#09090b" stroke-width="2" />
          <circle cx="9.2" cy="8.5" r="2.2" fill="#9333ea" />
        </g>
      `,
    },
  ],
};
