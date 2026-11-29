import type { FacepaintPresetId, PaperRigSpec, PropPresetId, ProtagonistCustomization } from '../../types/game';

function getFacepaintSvg(preset: FacepaintPresetId, talking: boolean): string {
  // CUSTOMIZE: Edit protagonist facepaint SVG paths per preset here
  const mouth = talking
    ? `
      <path d="M50 51.5 Q60 62 70 51.5 Q60 54 50 51.5 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.8" stroke-linejoin="round" />
      <ellipse cx="60" cy="56.5" rx="5.2" ry="2.4" fill="#f43f5e" />
    `
    : `<path d="M50 52.5 Q60 59.5 70 52.5" stroke="#140a1d" stroke-width="3.2" stroke-linecap="round" fill="none" />`;

  switch (preset) {
    case 'classic-triangles':
      return `
        <!-- Classic wicked eye triangles + expressive glossy eyes -->
        <polygon points="41.5,31 54,36.5 47,49.5" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
        <polygon points="78.5,31 66,36.5 73,49.5" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
        <ellipse cx="48" cy="40.5" rx="3" ry="3.8" fill="#ffffff" />
        <ellipse cx="72" cy="40.5" rx="3" ry="3.8" fill="#ffffff" />
        <circle cx="48.8" cy="40.5" r="1.4" fill="#140a1d" />
        <circle cx="71.2" cy="40.5" r="1.4" fill="#140a1d" />
        <circle cx="47.4" cy="39" r="0.9" fill="#ffffff" />
        <circle cx="70.6" cy="39" r="0.9" fill="#ffffff" />
        <!-- Painted nose diamond -->
        <polygon points="57.2,44 62.8,44 60,48.5" fill="#140a1d" />
        <!-- Classic upturned dark mouth paint -->
        <path d="M45 49.5 Q60 61.5 75 49.5 L71 57.5 Q60 63.5 49 57.5 Z" fill="#140a1d" />
        ${
          talking
            ? '<ellipse cx="60" cy="54.8" rx="6.8" ry="4.4" fill="#e11d48" stroke="#140a1d" stroke-width="1.2" /><path d="M55.5 53 Q60 54.5 64.5 53" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" fill="none" />'
            : '<path d="M50.5 53 Q60 57.8 69.5 53" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" fill="none" />'
        }
      `;
    case 'jagged-smiles':
      return `
        <path d="M41 36 L49 31.5 L54.5 41.5 L46 47 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
        <path d="M79 36 L71 31.5 L65.5 41.5 L74 47 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
        <ellipse cx="48" cy="39.5" rx="2.8" ry="3.4" fill="#ffffff" />
        <ellipse cx="72" cy="39.5" rx="2.8" ry="3.4" fill="#ffffff" />
        <circle cx="48.5" cy="39.5" r="1.2" fill="#140a1d" />
        <circle cx="71.5" cy="39.5" r="1.2" fill="#140a1d" />
        <path d="M44.5 49.5 L50 55.5 L55 50.5 L60 56.5 L65 50.5 L70 55.5 L75.5 49.5" stroke="#140a1d" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round" />
        ${talking ? '<ellipse cx="60" cy="55" rx="6.2" ry="4.4" fill="#140a1d" /><ellipse cx="60" cy="56.5" rx="3.8" ry="2" fill="#f43f5e" />' : ''}
      `;
    case 'milenko-diamond':
      return `
        <polygon points="48,29.5 55.5,40 48,49.5 40.5,40" fill="#140a1d" />
        <polygon points="72,29.5 79.5,40 72,49.5 64.5,40" fill="#140a1d" />
        <ellipse cx="48" cy="40" rx="2.8" ry="3.6" fill="#d8b4fe" />
        <ellipse cx="72" cy="40" rx="2.8" ry="3.6" fill="#d8b4fe" />
        <circle cx="47.2" cy="38.5" r="1" fill="#ffffff" />
        <circle cx="71.2" cy="38.5" r="1" fill="#ffffff" />
        <polygon points="60,25.5 63.5,31 60,36.5 56.5,31" fill="#a855f7" stroke="#140a1d" stroke-width="1.2" />
        ${mouth}
      `;
    case 'minimal-goth':
      return `
        <rect x="43.5" y="34" width="9" height="12.5" rx="3.5" fill="#140a1d" />
        <rect x="67.5" y="34" width="9" height="12.5" rx="3.5" fill="#140a1d" />
        <ellipse cx="48" cy="40" rx="2.5" ry="3.2" fill="#ffffff" />
        <ellipse cx="72" cy="40" rx="2.5" ry="3.2" fill="#ffffff" />
        <circle cx="48.4" cy="40" r="1.1" fill="#140a1d" />
        <circle cx="71.6" cy="40" r="1.1" fill="#140a1d" />
        <line x1="48" y1="46.5" x2="48" y2="53.5" stroke="#140a1d" stroke-width="2.4" stroke-linecap="round" />
        <line x1="72" y1="46.5" x2="72" y2="53.5" stroke="#140a1d" stroke-width="2.4" stroke-linecap="round" />
        ${mouth}
      `;
  }
}

function getHandPropSvg(prop: PropPresetId): string {
  // CUSTOMIZE: Edit protagonist hand prop geometry here
  switch (prop) {
    case 'faygo-moon-mist':
      return `
        <g transform="translate(86, 61) rotate(12)">
          <rect x="2" y="10" width="16" height="28" rx="4.5" fill="url(#rig-protag-moonmist)" stroke="#140a1d" stroke-width="2.6" />
          <path d="M5 10 L7.5 3 L12.5 3 L15 10 Z" fill="#d9f99d" stroke="#140a1d" stroke-width="2.4" stroke-linejoin="round" />
          <rect x="6" y="0" width="8" height="4" rx="1.2" fill="#15803d" stroke="#140a1d" stroke-width="2" />
          <rect x="3" y="18" width="14" height="10" rx="1.5" fill="#fef08a" stroke="#140a1d" stroke-width="1.8" />
          <circle cx="10" cy="23" r="3" fill="#16a34a" />
          <line x1="5.5" y1="12.5" x2="5.5" y2="34.5" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.55" />
        </g>
      `;
    case 'faygo-redpop':
      return `
        <g transform="translate(86, 61) rotate(12)">
          <rect x="2" y="10" width="16" height="28" rx="4.5" fill="url(#rig-protag-redpop)" stroke="#140a1d" stroke-width="2.6" />
          <path d="M5 10 L7.5 3 L12.5 3 L15 10 Z" fill="#fca5a5" stroke="#140a1d" stroke-width="2.4" stroke-linejoin="round" />
          <rect x="6" y="0" width="8" height="4" rx="1.2" fill="#fafaf9" stroke="#140a1d" stroke-width="2" />
          <rect x="3" y="18" width="14" height="10" rx="1.5" fill="#fafaf9" stroke="#140a1d" stroke-width="1.8" />
          <path d="M6 23 L14 23" stroke="#dc2626" stroke-width="3" stroke-linecap="round" />
          <line x1="5.5" y1="12.5" x2="5.5" y2="34.5" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.5" />
        </g>
      `;
    case 'rusty-mic':
      return `
        <g transform="translate(86, 57) rotate(22)">
          <rect x="7" y="12" width="7" height="24" rx="2.8" fill="url(#rig-protag-metal)" stroke="#140a1d" stroke-width="2.4" />
          <circle cx="10.5" cy="8" r="8" fill="url(#rig-protag-michead)" stroke="#140a1d" stroke-width="2.4" />
          <path d="M3.5 8 L17.5 8" stroke="#140a1d" stroke-width="2.2" />
          <path d="M6 4.5 L15 11.5 M6 11.5 L15 4.5" stroke="#52525b" stroke-width="1.3" opacity="0.7" />
          <circle cx="8" cy="5.2" r="1.6" fill="#ffffff" opacity="0.7" />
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
    strokeWidth: 3.3,
    stickerBorderWidth: 3.0,
    parts: [
      {
        // CUSTOMIZE: Plush TTYD folded back hood collar
        id: 'backProp',
        zIndex: 1,
        pivotX: 60,
        pivotY: 66,
        svgPaths: `
          <defs>
            <radialGradient id="rig-protag-face" cx="38%" cy="32%" r="68%">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="76%" stop-color="#f4f1f8" />
              <stop offset="100%" stop-color="#d5cde0" />
            </radialGradient>
            <linearGradient id="rig-protag-hair" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#3f3f46" />
              <stop offset="55%" stop-color="#18181b" />
              <stop offset="100%" stop-color="#09090b" />
            </linearGradient>
            <linearGradient id="rig-protag-shade" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.22" />
              <stop offset="55%" stop-color="#ffffff" stop-opacity="0" />
              <stop offset="100%" stop-color="#09090b" stop-opacity="0.34" />
            </linearGradient>
            <linearGradient id="rig-protag-pants" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#3f3f46" />
              <stop offset="100%" stop-color="#141418" />
            </linearGradient>
            <linearGradient id="rig-protag-moonmist" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#a3e635" />
              <stop offset="65%" stop-color="#65a30d" />
              <stop offset="100%" stop-color="#3f6212" />
            </linearGradient>
            <linearGradient id="rig-protag-redpop" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#f87171" />
              <stop offset="60%" stop-color="#dc2626" />
              <stop offset="100%" stop-color="#991b1b" />
            </linearGradient>
            <linearGradient id="rig-protag-metal" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#71717a" />
              <stop offset="100%" stop-color="#27272a" />
            </linearGradient>
            <radialGradient id="rig-protag-michead" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stop-color="#e4e4e7" />
              <stop offset="70%" stop-color="#a1a1aa" />
              <stop offset="100%" stop-color="#52525b" />
            </radialGradient>
          </defs>
          <path d="M34 62 Q60 49 86 62 Q89 72 85 79 L35 79 Q31 72 34 62 Z" fill="${accentColor}" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M34 62 Q60 49 86 62 Q89 72 85 79 L35 79 Q31 72 34 62 Z" fill="url(#rig-protag-shade)" stroke="none" />
        `,
      },
      {
        // CUSTOMIZE: Left leg & chunky TTYD sneaker
        id: 'leftLeg',
        zIndex: 2,
        pivotX: 48,
        pivotY: 102,
        svgPaths: `
          <rect x="40" y="99" width="15" height="21" rx="5" fill="url(#rig-protag-pants)" stroke="#140a1d" />
          <path d="M35 117 Q46 114 57 118 Q60 128 53 130 L35 130 Q30 125 35 117 Z" fill="${shoeColor}" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M35 117 Q46 114 57 118 Q60 128 53 130 L35 130 Q30 125 35 117 Z" fill="url(#rig-protag-shade)" stroke="none" />
          <path d="M34 126.5 Q45 128 56 126.5" stroke="#fafaf9" stroke-width="2.6" stroke-linecap="round" fill="none" />
          <path d="M40 120 Q45 118.5 50 120" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity="0.55" fill="none" />
        `,
      },
      {
        // CUSTOMIZE: Right leg & chunky TTYD sneaker
        id: 'rightLeg',
        zIndex: 3,
        pivotX: 72,
        pivotY: 102,
        svgPaths: `
          <rect x="65" y="99" width="15" height="21" rx="5" fill="url(#rig-protag-pants)" stroke="#140a1d" />
          <path d="M63 118 Q74 114 85 117 Q90 125 84 130 L66 130 Q59 128 63 118 Z" fill="${shoeColor}" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M63 118 Q74 114 85 117 Q90 125 84 130 L66 130 Q59 128 63 118 Z" fill="url(#rig-protag-shade)" stroke="none" />
          <path d="M64 126.5 Q75 128 85 126.5" stroke="#fafaf9" stroke-width="2.6" stroke-linecap="round" fill="none" />
          <path d="M69 120 Q74 118.5 79 120" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity="0.55" fill="none" />
        `,
      },
      {
        // CUSTOMIZE: Oversized shaded carnival hoodie torso
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 86,
        svgPaths: `
          <path d="M35 66 Q60 59 85 66 L89 103 Q60 110 31 103 Z" fill="${hoodieColor}" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M35 66 Q60 59 85 66 L89 103 Q60 110 31 103 Z" fill="url(#rig-protag-shade)" stroke="none" />
          <!-- Front kangaroo pocket with stitch highlight -->
          <path d="M43 87 L77 87 L74.5 102 Q60 105 45.5 102 Z" fill="${accentColor}" opacity="0.32" stroke="#140a1d" stroke-width="2.2" stroke-linejoin="round" />
          <path d="M53.5 65 L53.5 84 M66.5 65 L66.5 84" stroke="#fafaf9" stroke-width="2.5" stroke-linecap="round" />
          <circle cx="53.5" cy="84.5" r="1.8" fill="#fbbf24" stroke="#140a1d" stroke-width="1.2" />
          <circle cx="66.5" cy="84.5" r="1.8" fill="#fbbf24" stroke="#140a1d" stroke-width="1.2" />
          <!-- Carnival chest diamond crest -->
          <polygon points="60,70.5 66,77.5 60,84.5 54,77.5" fill="${accentColor}" stroke="#140a1d" stroke-width="2" stroke-linejoin="round" />
          <polygon points="60,73 63,77.5 60,80.5 57,77.5" fill="#ffffff" opacity="0.35" stroke="none" />
        `,
      },
      {
        // CUSTOMIZE: Left sleeve & TTYD rounded gloved hand
        id: 'leftArm',
        zIndex: 5,
        pivotX: 37,
        pivotY: 72,
        svgPaths: `
          <path d="M38 69 L23 88 L31.5 95 L42 78 Z" fill="${hoodieColor}" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M38 69 L23 88 L31.5 95 L42 78 Z" fill="url(#rig-protag-shade)" stroke="none" />
          <circle cx="26.5" cy="94" r="6.6" fill="url(#rig-protag-face)" stroke="#140a1d" />
          <path d="M23 93 Q25.5 91.5 27.5 94" stroke="#140a1d" stroke-width="1.7" stroke-linecap="round" fill="none" />
        `,
      },
      {
        // CUSTOMIZE: Right sleeve & TTYD rounded gloved hand
        id: 'rightArm',
        zIndex: 6,
        pivotX: 83,
        pivotY: 72,
        svgPaths: `
          <path d="M82 69 L96 87 L87.5 94 L78 78 Z" fill="${hoodieColor}" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M82 69 L96 87 L87.5 94 L78 78 Z" fill="url(#rig-protag-shade)" stroke="none" />
          <circle cx="92.5" cy="91.5" r="6.6" fill="url(#rig-protag-face)" stroke="#140a1d" />
          <path d="M96 90.5 Q93.5 89 91.5 91.5" stroke="#140a1d" stroke-width="1.7" stroke-linecap="round" fill="none" />
        `,
      },
      {
        // CUSTOMIZE: Paper Mario rounded head silhouette & cel-shaded spiked hair
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 56,
        svgPaths: `
          <path d="M35 33 L30 17 L45 23 L54 10 L64 21 L76 11 L79 24 L92 20 L85 36 Z" fill="url(#rig-protag-hair)" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M48 21 L54 13 L59 20 M70 19 L75 14 L77 21" stroke="#71717a" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.65" />
          <ellipse cx="60" cy="43.5" rx="24.5" ry="22" fill="url(#rig-protag-face)" stroke="#140a1d" />
          <!-- Styled carnival headband -->
          <path d="M38 29 Q60 22 82 29" stroke="${accentColor}" stroke-width="4.2" fill="none" stroke-linecap="round" />
          <path d="M42 27.2 Q60 22.4 78 27.2" stroke="#ffffff" stroke-width="1.2" fill="none" stroke-linecap="round" opacity="0.45" />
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

// CUSTOMIZE: Milenko-Era (1997) Violent J Partner Rig — TTYD shaded vector craft
export const VIOLENT_J_MILENKO_RIG: PaperRigSpec = {
  id: 'partner-violent-j',
  label: 'Violent J (Milenko Era)',
  category: 'party',
  viewBox: '0 0 120 140',
  strokeWidth: 3.3,
  stickerBorderWidth: 3.0,
  parts: [
    {
      // High 1997 Milenko purple carnival collar + shared canonical gradients
      id: 'backProp',
      zIndex: 1,
      pivotX: 60,
      pivotY: 64,
      svgPaths: `
        <defs>
          <radialGradient id="rig-vj-face" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="76%" stop-color="#f3eef9" />
            <stop offset="100%" stop-color="#cfc5de" />
          </radialGradient>
          <linearGradient id="rig-vj-purple" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#a855f7" />
            <stop offset="55%" stop-color="#7e22ce" />
            <stop offset="100%" stop-color="#4c1d95" />
          </linearGradient>
          <linearGradient id="rig-vj-black" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#3f3f46" />
            <stop offset="50%" stop-color="#18181b" />
            <stop offset="100%" stop-color="#09090b" />
          </linearGradient>
          <linearGradient id="rig-vj-gold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fef08a" />
            <stop offset="55%" stop-color="#f59e0b" />
            <stop offset="100%" stop-color="#b45309" />
          </linearGradient>
          <radialGradient id="rig-vj-mic" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#f4f4f5" />
            <stop offset="65%" stop-color="#a1a1aa" />
            <stop offset="100%" stop-color="#52525b" />
          </radialGradient>
        </defs>
        <path d="M29 55 L41 75 L79 75 L91 55 L78 60 L60 53 L42 60 Z" fill="url(#rig-vj-purple)" stroke="#140a1d" stroke-linejoin="round" />
        <path d="M35 58 L44 63 L60 56 L76 63 L85 58" fill="none" stroke="#e9d5ff" stroke-width="1.6" stroke-linecap="round" opacity="0.55" />
      `,
    },
    {
      id: 'leftLeg',
      zIndex: 2,
      pivotX: 47,
      pivotY: 102,
      svgPaths: `
        <rect x="37" y="99" width="18" height="22" rx="5" fill="url(#rig-vj-black)" stroke="#140a1d" />
        <path d="M32 119 Q45 115 57 119 Q60 130 52 131 L34 131 Q29 125 32 119 Z" fill="url(#rig-vj-black)" stroke="#140a1d" stroke-linejoin="round" />
        <path d="M34 127 Q45 128.5 55 127" stroke="#c084fc" stroke-width="2.6" stroke-linecap="round" fill="none" />
      `,
    },
    {
      id: 'rightLeg',
      zIndex: 3,
      pivotX: 73,
      pivotY: 102,
      svgPaths: `
        <rect x="65" y="99" width="18" height="22" rx="5" fill="url(#rig-vj-black)" stroke="#140a1d" />
        <path d="M63 119 Q75 115 88 119 Q91 125 84 131 L65 131 Q60 130 63 119 Z" fill="url(#rig-vj-black)" stroke="#140a1d" stroke-linejoin="round" />
        <path d="M65 127 Q75 128.5 85 127" stroke="#c084fc" stroke-width="2.6" stroke-linecap="round" fill="none" />
      `,
    },
    {
      // Broad Milenko purple/black carnival jersey vest with bevelled gold J emblem
      id: 'torso',
      zIndex: 4,
      pivotX: 60,
      pivotY: 86,
      svgPaths: `
        <path d="M31 64 Q60 57 89 64 L93 104 Q60 111 27 104 Z" fill="url(#rig-vj-black)" stroke="#140a1d" stroke-linejoin="round" />
        <path d="M31 64 L48 62 L46 106 L27 104 Z" fill="url(#rig-vj-purple)" stroke="#140a1d" stroke-linejoin="round" />
        <path d="M89 64 L72 62 L74 106 L93 104 Z" fill="url(#rig-vj-purple)" stroke="#140a1d" stroke-linejoin="round" />
        <!-- Gold carnival trim lines -->
        <line x1="47" y1="65" x2="45.5" y2="103" stroke="#fbbf24" stroke-width="1.6" opacity="0.7" />
        <line x1="73" y1="65" x2="74.5" y2="103" stroke="#fbbf24" stroke-width="1.6" opacity="0.7" />
        <!-- Bold bevelled gold J emblem -->
        <path d="M54 71 L68 71 L68 90 Q68 98 59.5 98 Q52.5 98 52.5 91.5 L58 91.5 Q58 93.5 60 93.5 Q62.5 93.5 62.5 90 L62.5 76.5 L54 76.5 Z" fill="url(#rig-vj-gold)" stroke="#140a1d" stroke-width="2.2" stroke-linejoin="round" />
      `,
    },
    {
      id: 'leftArm',
      zIndex: 5,
      pivotX: 33,
      pivotY: 72,
      svgPaths: `
        <path d="M33 69 L17 89 L26.5 95.5 L38 78 Z" fill="url(#rig-vj-purple)" stroke="#140a1d" stroke-linejoin="round" />
        <circle cx="21.5" cy="94" r="6.8" fill="url(#rig-vj-face)" stroke="#140a1d" />
        <path d="M18.5 93 Q21 91.5 23 94" stroke="#140a1d" stroke-width="1.8" stroke-linecap="round" fill="none" />
      `,
    },
    {
      id: 'rightArm',
      zIndex: 6,
      pivotX: 87,
      pivotY: 72,
      svgPaths: `
        <path d="M87 69 L102 86 L92.5 93.5 L82 78 Z" fill="url(#rig-vj-purple)" stroke="#140a1d" stroke-linejoin="round" />
        <circle cx="96.5" cy="90.5" r="6.8" fill="url(#rig-vj-face)" stroke="#140a1d" />
        <path d="M99.5 89.5 Q97 88 95 90.5" stroke="#140a1d" stroke-width="1.8" stroke-linecap="round" fill="none" />
      `,
    },
    {
      // Spiked dark hair with glossy sheen & classic chalk white paint base
      id: 'head',
      zIndex: 7,
      pivotX: 60,
      pivotY: 54,
      svgPaths: `
        <path d="M33 34 L24 13 L43 22 L50 7 L61 20 L72 6 L78 22 L96 13 L87 34 Z" fill="url(#rig-vj-black)" stroke="#140a1d" stroke-linejoin="round" />
        <path d="M46 19 L50 11 L54 19 M68 18 L72 10 L75 19" stroke="#a855f7" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.55" />
        <ellipse cx="60" cy="43.5" rx="25.5" ry="22.2" fill="url(#rig-vj-face)" stroke="#140a1d" />
      `,
    },
    {
      // Angled black eye-triangles, glossy eyes & upturned Milenko mouth paint
      id: 'faceNeutral',
      zIndex: 8,
      pivotX: 60,
      pivotY: 54,
      svgPaths: `
        <polygon points="39.5,29.5 55.5,36 46,48.5" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
        <polygon points="80.5,29.5 64.5,36 74,48.5" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
        <ellipse cx="48" cy="39.5" rx="3.1" ry="3.8" fill="#ffffff" />
        <ellipse cx="72" cy="39.5" rx="3.1" ry="3.8" fill="#ffffff" />
        <circle cx="48.8" cy="39.5" r="1.4" fill="#140a1d" />
        <circle cx="71.2" cy="39.5" r="1.4" fill="#140a1d" />
        <circle cx="47.4" cy="38" r="0.9" fill="#ffffff" />
        <circle cx="70.6" cy="38" r="0.9" fill="#ffffff" />
        <path d="M43.5 48 Q60 62.5 76.5 48 Q73 60 60 60.5 Q47 60 43.5 48 Z" fill="#140a1d" />
        <path d="M50.5 53 Q60 57.5 69.5 53" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" fill="none" />
      `,
    },
    {
      id: 'faceTalk',
      zIndex: 8,
      pivotX: 60,
      pivotY: 54,
      svgPaths: `
        <polygon points="39.5,28.5 55.5,35 46,48" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
        <polygon points="80.5,28.5 64.5,35 74,48" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
        <ellipse cx="48" cy="39" rx="3.1" ry="3.8" fill="#ffffff" />
        <ellipse cx="72" cy="39" rx="3.1" ry="3.8" fill="#ffffff" />
        <circle cx="48.8" cy="39" r="1.4" fill="#140a1d" />
        <circle cx="71.2" cy="39" r="1.4" fill="#140a1d" />
        <path d="M43.5 47.5 Q60 63.5 76.5 47.5 Q73 61.5 60 62.5 Q47 61.5 43.5 47.5 Z" fill="#140a1d" />
        <ellipse cx="60" cy="54.5" rx="7.2" ry="4.6" fill="#dc2626" />
        <path d="M54.5 52.5 Q60 54.5 65.5 52.5" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" fill="none" />
      `,
    },
    {
      // Handheld shaded stage microphone with purple gem ring
      id: 'frontProp',
      zIndex: 9,
      pivotX: 87,
      pivotY: 72,
      svgPaths: `
        <g transform="translate(91, 55) rotate(20)">
          <rect x="6" y="13" width="6.8" height="22" rx="2.5" fill="url(#rig-vj-black)" stroke="#140a1d" stroke-width="2.4" />
          <circle cx="9.4" cy="8.5" r="7.8" fill="url(#rig-vj-mic)" stroke="#140a1d" stroke-width="2.4" />
          <line x1="2.2" y1="8.5" x2="16.6" y2="8.5" stroke="#140a1d" stroke-width="2.2" />
          <circle cx="9.4" cy="8.5" r="2.4" fill="#a855f7" stroke="#140a1d" stroke-width="1.2" />
          <circle cx="6.8" cy="5.5" r="1.5" fill="#ffffff" opacity="0.8" />
        </g>
      `,
    },
  ],
};
