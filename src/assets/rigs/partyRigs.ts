import type { FacepaintPresetId, PaperRigSpec, PropPresetId, ProtagonistCustomization } from '../../types/game';

function getFacepaintSvg(preset: FacepaintPresetId, talking: boolean): string {
  // CUSTOMIZE: Edit protagonist facepaint SVG paths per preset here
  const mouth = talking
    ? `
      <path d="M49.5 51 Q60 63 70.5 51 Q60 54.2 49.5 51 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.8" stroke-linejoin="round" />
      <ellipse cx="60" cy="56.8" rx="5.4" ry="2.5" fill="#f43f5e" />
      <path d="M54 52.8 Q60 54.5 66 52.8" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" fill="none" />
    `
    : `<path d="M49.5 52.5 Q60 60 70.5 52.5" stroke="#140a1d" stroke-width="3.2" stroke-linecap="round" fill="none" />`;

  switch (preset) {
    case 'classic-triangles':
      return `
        <!-- Classic wicked eye triangles + expressive TTYD glossy eyes -->
        <path d="M40.5 31.2 L54.6 36.2 L47.2 50.2 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
        <path d="M79.5 31.2 L65.4 36.2 L72.8 50.2 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
        <ellipse cx="48" cy="40.5" rx="3.2" ry="4" fill="#ffffff" />
        <ellipse cx="72" cy="40.5" rx="3.2" ry="4" fill="#ffffff" />
        <ellipse cx="48.9" cy="40.8" rx="1.5" ry="2" fill="#140a1d" />
        <ellipse cx="71.1" cy="40.8" rx="1.5" ry="2" fill="#140a1d" />
        <circle cx="47.2" cy="38.8" r="1.05" fill="#ffffff" />
        <circle cx="70.4" cy="38.8" r="1.05" fill="#ffffff" />
        <!-- Painted nose diamond -->
        <polygon points="57,44 63,44 60,48.8" fill="#140a1d" />
        <!-- Classic upturned dark mouth paint -->
        <path d="M44.5 49.2 Q60 62 75.5 49.2 L71.4 58 Q60 64.2 48.6 58 Z" fill="#140a1d" />
        ${
          talking
            ? '<ellipse cx="60" cy="55" rx="7" ry="4.5" fill="#e11d48" stroke="#140a1d" stroke-width="1.2" /><path d="M55 53 Q60 54.8 65 53" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round" fill="none" />'
            : '<path d="M50 53.2 Q60 58.2 70 53.2" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" fill="none" />'
        }
      `;
    case 'jagged-smiles':
      return `
        <path d="M40.5 36 L49 31.2 L55 41.5 L46 47.6 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
        <path d="M79.5 36 L71 31.2 L65 41.5 L74 47.6 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
        <ellipse cx="48" cy="39.5" rx="3" ry="3.7" fill="#ffffff" />
        <ellipse cx="72" cy="39.5" rx="3" ry="3.7" fill="#ffffff" />
        <ellipse cx="48.6" cy="39.8" rx="1.4" ry="1.8" fill="#140a1d" />
        <ellipse cx="71.4" cy="39.8" rx="1.4" ry="1.8" fill="#140a1d" />
        <circle cx="47.3" cy="38.2" r="0.95" fill="#ffffff" />
        <circle cx="70.7" cy="38.2" r="0.95" fill="#ffffff" />
        <path d="M44.5 49.5 L50 55.8 L55 50.5 L60 56.8 L65 50.5 L70 55.8 L75.5 49.5" stroke="#140a1d" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round" />
        ${talking ? '<ellipse cx="60" cy="55.2" rx="6.4" ry="4.4" fill="#140a1d" /><ellipse cx="60" cy="56.8" rx="3.9" ry="2.1" fill="#f43f5e" />' : ''}
      `;
    case 'milenko-diamond':
      return `
        <polygon points="48,29.2 55.8,40 48,49.8 40.2,40" fill="#140a1d" />
        <polygon points="72,29.2 79.8,40 72,49.8 64.2,40" fill="#140a1d" />
        <ellipse cx="48" cy="40" rx="3" ry="3.8" fill="#d8b4fe" />
        <ellipse cx="72" cy="40" rx="3" ry="3.8" fill="#d8b4fe" />
        <circle cx="48.5" cy="40.3" r="1.2" fill="#140a1d" />
        <circle cx="71.5" cy="40.3" r="1.2" fill="#140a1d" />
        <circle cx="47.1" cy="38.4" r="1.05" fill="#ffffff" />
        <circle cx="71.1" cy="38.4" r="1.05" fill="#ffffff" />
        <polygon points="60,25.2 63.8,31 60,36.8 56.2,31" fill="#a855f7" stroke="#140a1d" stroke-width="1.2" />
        ${mouth}
      `;
    case 'minimal-goth':
      return `
        <rect x="43.2" y="33.8" width="9.4" height="12.8" rx="3.6" fill="#140a1d" />
        <rect x="67.4" y="33.8" width="9.4" height="12.8" rx="3.6" fill="#140a1d" />
        <ellipse cx="48" cy="40" rx="2.7" ry="3.4" fill="#ffffff" />
        <ellipse cx="72" cy="40" rx="2.7" ry="3.4" fill="#ffffff" />
        <circle cx="48.5" cy="40.2" r="1.2" fill="#140a1d" />
        <circle cx="71.5" cy="40.2" r="1.2" fill="#140a1d" />
        <circle cx="47.2" cy="38.7" r="0.85" fill="#ffffff" />
        <circle cx="70.8" cy="38.7" r="0.85" fill="#ffffff" />
        <line x1="48" y1="46.6" x2="48" y2="53.8" stroke="#140a1d" stroke-width="2.4" stroke-linecap="round" />
        <line x1="72" y1="46.6" x2="72" y2="53.8" stroke="#140a1d" stroke-width="2.4" stroke-linecap="round" />
        ${mouth}
      `;
  }
}

function getHandPropSvg(prop: PropPresetId): string {
  // CUSTOMIZE: Edit protagonist hand prop geometry here
  switch (prop) {
    case 'faygo-moon-mist':
      return `
        <g transform="translate(86, 59) rotate(12)">
          <path d="M5.2 10.5 L7.4 3.5 L12.6 3.5 L14.8 10.5 Q17.8 12.2 17.8 16 L17.8 34.5 Q17.8 38.5 13.8 38.5 L6.2 38.5 Q2.2 38.5 2.2 34.5 L2.2 16 Q2.2 12.2 5.2 10.5 Z" fill="url(#rig-protag-moonmist)" stroke="#140a1d" stroke-width="2.6" stroke-linejoin="round" />
          <path d="M5.6 10.5 L7.6 3.8 L12.4 3.8 L14.4 10.5 Z" fill="#ecfccb" stroke="#140a1d" stroke-width="2" stroke-linejoin="round" />
          <rect x="6" y="0.2" width="8" height="4" rx="1.4" fill="#15803d" stroke="#140a1d" stroke-width="2" />
          <rect x="2.8" y="18.2" width="14.4" height="10.2" rx="1.8" fill="#fef08a" stroke="#140a1d" stroke-width="1.8" />
          <circle cx="10" cy="23.3" r="3.1" fill="#16a34a" stroke="#140a1d" stroke-width="1" />
          <path d="M5.5 13 L5.5 34.5" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.62" />
          <circle cx="13.5" cy="14" r="1.2" fill="#ffffff" opacity="0.7" />
        </g>
      `;
    case 'faygo-redpop':
      return `
        <g transform="translate(86, 59) rotate(12)">
          <path d="M5.2 10.5 L7.4 3.5 L12.6 3.5 L14.8 10.5 Q17.8 12.2 17.8 16 L17.8 34.5 Q17.8 38.5 13.8 38.5 L6.2 38.5 Q2.2 38.5 2.2 34.5 L2.2 16 Q2.2 12.2 5.2 10.5 Z" fill="url(#rig-protag-redpop)" stroke="#140a1d" stroke-width="2.6" stroke-linejoin="round" />
          <path d="M5.6 10.5 L7.6 3.8 L12.4 3.8 L14.4 10.5 Z" fill="#fecaca" stroke="#140a1d" stroke-width="2" stroke-linejoin="round" />
          <rect x="6" y="0.2" width="8" height="4" rx="1.4" fill="#fafaf9" stroke="#140a1d" stroke-width="2" />
          <rect x="2.8" y="18.2" width="14.4" height="10.2" rx="1.8" fill="#fafaf9" stroke="#140a1d" stroke-width="1.8" />
          <path d="M5.8 23.3 L14.2 23.3" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round" />
          <path d="M5.5 13 L5.5 34.5" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.58" />
        </g>
      `;
    case 'rusty-mic':
      return `
        <g transform="translate(86, 55) rotate(22)">
          <path d="M7 13 L14 13 L12.8 36 Q10.5 38 8.2 36 Z" fill="url(#rig-protag-metal)" stroke="#140a1d" stroke-width="2.4" stroke-linejoin="round" />
          <rect x="7.8" y="21" width="5.4" height="3.2" rx="1" fill="#fbbf24" stroke="#140a1d" stroke-width="1.2" />
          <circle cx="10.5" cy="8.2" r="8.2" fill="url(#rig-protag-michead)" stroke="#140a1d" stroke-width="2.4" />
          <path d="M3 8.2 L18 8.2" stroke="#140a1d" stroke-width="2.2" />
          <path d="M5.8 4.2 L15.2 12 M5.8 12 L15.2 4.2" stroke="#52525b" stroke-width="1.3" opacity="0.72" />
          <circle cx="7.8" cy="5.1" r="1.7" fill="#ffffff" opacity="0.78" />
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
        // CUSTOMIZE: Plush TTYD draped back hood collar with layered fold & scoped defs
        id: 'backProp',
        zIndex: 1,
        pivotX: 60,
        pivotY: 66,
        svgPaths: `
          <defs>
            <radialGradient id="rig-protag-face" cx="36%" cy="28%" r="72%">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="72%" stop-color="#f5f1fa" />
              <stop offset="100%" stop-color="#cbc1db" />
            </radialGradient>
            <radialGradient id="rig-protag-glove" cx="34%" cy="28%" r="72%">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="68%" stop-color="#f4f1f8" />
              <stop offset="100%" stop-color="#c4bbd3" />
            </radialGradient>
            <linearGradient id="rig-protag-hair" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#4b4b57" />
              <stop offset="52%" stop-color="#1b1a23" />
              <stop offset="100%" stop-color="#09080e" />
            </linearGradient>
            <linearGradient id="rig-protag-shade" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.26" />
              <stop offset="52%" stop-color="#ffffff" stop-opacity="0" />
              <stop offset="100%" stop-color="#09090b" stop-opacity="0.38" />
            </linearGradient>
            <linearGradient id="rig-protag-pants" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#454552" />
              <stop offset="58%" stop-color="#22222c" />
              <stop offset="100%" stop-color="#101016" />
            </linearGradient>
            <linearGradient id="rig-protag-boot-sole" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fafaf9" />
              <stop offset="100%" stop-color="#d6d3d1" />
            </linearGradient>
            <linearGradient id="rig-protag-moonmist" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#bef264" />
              <stop offset="62%" stop-color="#65a30d" />
              <stop offset="100%" stop-color="#365314" />
            </linearGradient>
            <linearGradient id="rig-protag-redpop" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#fca5a5" />
              <stop offset="58%" stop-color="#dc2626" />
              <stop offset="100%" stop-color="#7f1d1d" />
            </linearGradient>
            <linearGradient id="rig-protag-metal" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#a1a1aa" />
              <stop offset="55%" stop-color="#52525b" />
              <stop offset="100%" stop-color="#27272a" />
            </linearGradient>
            <radialGradient id="rig-protag-michead" cx="35%" cy="28%" r="70%">
              <stop offset="0%" stop-color="#f4f4f5" />
              <stop offset="68%" stop-color="#a1a1aa" />
              <stop offset="100%" stop-color="#52525b" />
            </radialGradient>
          </defs>
          <!-- Draped plush back hood silhouette with inner collar fold -->
          <path d="M31 61 Q44 49 60 51 Q76 49 89 61 Q92 73 86 81 L34 81 Q28 73 31 61 Z" fill="${accentColor}" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M31 61 Q44 49 60 51 Q76 49 89 61 Q92 73 86 81 L34 81 Q28 73 31 61 Z" fill="url(#rig-protag-shade)" stroke="none" />
          <path d="M36 62 Q60 53.5 84 62" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity="0.48" />
        `,
      },
      {
        // CUSTOMIZE: Left leg & sculpted TTYD rounded high-top sneaker
        id: 'leftLeg',
        zIndex: 2,
        pivotX: 48,
        pivotY: 102,
        svgPaths: `
          <path d="M40 99 L55 99 L56 118 Q48 121 39 118 Z" fill="url(#rig-protag-pants)" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M41.5 113 Q48 114.8 54.5 113" stroke="#71717a" stroke-width="1.4" stroke-linecap="round" fill="none" opacity="0.55" />
          <!-- Sculpted chunky TTYD boot with toe box, laces & thick midsole -->
          <path d="M34.5 116.5 Q45.5 112.5 56.5 117.5 Q60.5 123.5 57.5 129.5 Q46 132 33.5 130 Q29 124.5 34.5 116.5 Z" fill="${shoeColor}" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M34.5 116.5 Q45.5 112.5 56.5 117.5 Q60.5 123.5 57.5 129.5 Q46 132 33.5 130 Q29 124.5 34.5 116.5 Z" fill="url(#rig-protag-shade)" stroke="none" />
          <path d="M33 126.2 Q45 128.4 57 126.2 L56.2 130 Q45 131.8 34 130 Z" fill="url(#rig-protag-boot-sole)" stroke="#140a1d" stroke-width="1.6" stroke-linejoin="round" />
          <path d="M41 118.4 L48 118.4 M40 121.4 L47.2 121.4" stroke="#fafaf9" stroke-width="1.7" stroke-linecap="round" />
          <path d="M36 121 Q39.5 118 44 118" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="0.55" fill="none" />
        `,
      },
      {
        // CUSTOMIZE: Right leg & sculpted TTYD rounded high-top sneaker
        id: 'rightLeg',
        zIndex: 3,
        pivotX: 72,
        pivotY: 102,
        svgPaths: `
          <path d="M65 99 L80 99 L81 118 Q72 121 64 118 Z" fill="url(#rig-protag-pants)" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M65.5 113 Q72 114.8 78.5 113" stroke="#71717a" stroke-width="1.4" stroke-linecap="round" fill="none" opacity="0.55" />
          <!-- Sculpted chunky TTYD boot with toe box, laces & thick midsole -->
          <path d="M63.5 117.5 Q74.5 112.5 85.5 116.5 Q91 124.5 86.5 130 Q74 132 62.5 129.5 Q59.5 123.5 63.5 117.5 Z" fill="${shoeColor}" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M63.5 117.5 Q74.5 112.5 85.5 116.5 Q91 124.5 86.5 130 Q74 132 62.5 129.5 Q59.5 123.5 63.5 117.5 Z" fill="url(#rig-protag-shade)" stroke="none" />
          <path d="M63 126.2 Q75 128.4 87 126.2 L86 130 Q75 131.8 63.8 130 Z" fill="url(#rig-protag-boot-sole)" stroke="#140a1d" stroke-width="1.6" stroke-linejoin="round" />
          <path d="M72 118.4 L79 118.4 M72.8 121.4 L80 121.4" stroke="#fafaf9" stroke-width="1.7" stroke-linecap="round" />
          <path d="M76 118 Q80.5 118 84 121" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="0.55" fill="none" />
        `,
      },
      {
        // CUSTOMIZE: Oversized shaded TTYD carnival hoodie torso with ribbed hem & drawstrings
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 86,
        svgPaths: `
          <path d="M34.5 65.5 Q60 58 85.5 65.5 L89.5 102.5 Q60 110.5 30.5 102.5 Z" fill="${hoodieColor}" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M34.5 65.5 Q60 58 85.5 65.5 L89.5 102.5 Q60 110.5 30.5 102.5 Z" fill="url(#rig-protag-shade)" stroke="none" />
          <!-- Ribbed hoodie hem trim -->
          <path d="M32 98.5 Q60 105.5 88 98.5" fill="none" stroke="#140a1d" stroke-width="2" opacity="0.7" />
          <!-- Front kangaroo pocket with stitch accent -->
          <path d="M42.5 87 L77.5 87 L75 101.5 Q60 105 45 101.5 Z" fill="${accentColor}" opacity="0.34" stroke="#140a1d" stroke-width="2.2" stroke-linejoin="round" />
          <path d="M46 89.2 L74 89.2" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round" opacity="0.4" />
          <!-- Curved hoodie drawstrings + metallic aglets -->
          <path d="M53.5 64.5 Q51.5 74 53.2 84.5 M66.5 64.5 Q68.5 74 66.8 84.5" stroke="#fafaf9" stroke-width="2.4" stroke-linecap="round" fill="none" />
          <rect x="51.6" y="83" width="3.2" height="4.2" rx="1.2" fill="#fbbf24" stroke="#140a1d" stroke-width="1.2" />
          <rect x="65.2" y="83" width="3.2" height="4.2" rx="1.2" fill="#fbbf24" stroke="#140a1d" stroke-width="1.2" />
          <!-- Beveled carnival chest diamond crest -->
          <polygon points="60,69.8 66.4,77.2 60,84.6 53.6,77.2" fill="${accentColor}" stroke="#140a1d" stroke-width="2.1" stroke-linejoin="round" />
          <polygon points="60,72.4 63.2,77.2 60,80.4 56.8,77.2" fill="#ffffff" opacity="0.38" stroke="none" />
        `,
      },
      {
        // CUSTOMIZE: Left sleeve + sculpted TTYD puffy gloved mitten (thumb + knuckles + cuff)
        id: 'leftArm',
        zIndex: 5,
        pivotX: 37,
        pivotY: 72,
        svgPaths: `
          <path d="M38 68.5 L22.5 87.5 L31.8 94.8 L42.5 77.5 Z" fill="${hoodieColor}" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M38 68.5 L22.5 87.5 L31.8 94.8 L42.5 77.5 Z" fill="url(#rig-protag-shade)" stroke="none" />
          <path d="M23.5 86.2 L32.2 93.2" stroke="${accentColor}" stroke-width="2.4" stroke-linecap="round" />
          <!-- Sculpted TTYD gloved mitten with curved thumb & finger lobes -->
          <path d="M23 88.2 C18.5 90.2 17.6 95.6 20.8 99.4 C23.6 102.2 28.4 102.2 31.2 99.4 C33.4 97.2 34.4 94.8 33.4 92.6 C35 91 33.6 88.4 30.8 89.2 L29.4 90.2 C28.2 87.6 25.4 87 23 88.2 Z" fill="url(#rig-protag-glove)" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M22.8 95.2 Q25.2 93.8 27.6 96.4 M25.8 92.4 Q28.2 92 29.8 94.4" stroke="#140a1d" stroke-width="1.5" stroke-linecap="round" fill="none" />
          <path d="M22 91 Q24.5 89.5 27 90.8" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round" opacity="0.7" fill="none" />
        `,
      },
      {
        // CUSTOMIZE: Right sleeve + sculpted TTYD puffy gloved mitten (thumb + knuckles + cuff)
        id: 'rightArm',
        zIndex: 6,
        pivotX: 83,
        pivotY: 72,
        svgPaths: `
          <path d="M82 68.5 L97 86.5 L87.8 93.8 L77.5 77.5 Z" fill="${hoodieColor}" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M82 68.5 L97 86.5 L87.8 93.8 L77.5 77.5 Z" fill="url(#rig-protag-shade)" stroke="none" />
          <path d="M96 85.2 L87.4 92.2" stroke="${accentColor}" stroke-width="2.4" stroke-linecap="round" />
          <!-- Sculpted TTYD gloved mitten gripping prop -->
          <path d="M96.4 86.6 C100.8 88.8 101.6 94 98.4 97.6 C95.6 100.4 90.8 100.2 88.2 97.4 C86 95.2 85.2 92.6 86.4 90.4 C85 88.8 86.4 86.4 89.2 87.2 L90.4 88.2 C91.8 85.8 94.4 85.4 96.4 86.6 Z" fill="url(#rig-protag-glove)" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M96.6 93.4 Q94.2 92.2 91.8 94.6 M93.8 90.8 Q91.4 90.4 89.8 92.6" stroke="#140a1d" stroke-width="1.5" stroke-linecap="round" fill="none" />
          <path d="M97.4 89.4 Q95 87.8 92.5 89.2" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round" opacity="0.7" fill="none" />
        `,
      },
      {
        // CUSTOMIZE: Paper Mario rounded head silhouette & cel-shaded spiked hair
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 56,
        svgPaths: `
          <path d="M34 34 L28.5 16.5 L44.5 22.8 L54 9.2 L64.5 20.6 L76.8 10.5 L79.8 23.8 L93.2 19.5 L85.8 36.5 Z" fill="url(#rig-protag-hair)" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M47.5 21 L54 12.6 L59.2 20 M70 19 L75.6 13.6 L77.6 21" stroke="#a1a1aa" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.72" />
          <ellipse cx="60" cy="43.5" rx="24.8" ry="22.2" fill="url(#rig-protag-face)" stroke="#140a1d" />
          <path d="M41.5 53.5 Q60 64.2 78.5 53.5" fill="none" stroke="#c4b5fd" stroke-width="1.6" stroke-linecap="round" opacity="0.32" />
          <!-- Styled carnival headband with specular highlight -->
          <path d="M37.5 29 Q60 21.5 82.5 29" stroke="${accentColor}" stroke-width="4.6" fill="none" stroke-linecap="round" />
          <path d="M41.5 27 Q60 22 78.5 27" stroke="#ffffff" stroke-width="1.4" fill="none" stroke-linecap="round" opacity="0.52" />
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

// CUSTOMIZE: Milenko-Era (1997) Violent J Partner Rig — TTYD cel-shaded vector craft
export const VIOLENT_J_MILENKO_RIG: PaperRigSpec = {
  id: 'partner-violent-j',
  label: 'Violent J (Milenko Era)',
  category: 'party',
  viewBox: '0 0 120 140',
  strokeWidth: 3.3,
  stickerBorderWidth: 3.0,
  parts: [
    {
      // Dramatic 1997 Milenko high notched velvet collar + fluttering coat-tails + scoped defs
      id: 'backProp',
      zIndex: 1,
      pivotX: 60,
      pivotY: 64,
      svgPaths: `
        <defs>
          <radialGradient id="rig-vj-face" cx="36%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="72%" stop-color="#f4effb" />
            <stop offset="100%" stop-color="#c6bad8" />
          </radialGradient>
          <radialGradient id="rig-vj-glove" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="68%" stop-color="#f3eef9" />
            <stop offset="100%" stop-color="#beb3d1" />
          </radialGradient>
          <linearGradient id="rig-vj-purple" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#c084fc" />
            <stop offset="52%" stop-color="#7e22ce" />
            <stop offset="100%" stop-color="#3b0764" />
          </linearGradient>
          <linearGradient id="rig-vj-velvet" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#6b21a8" />
            <stop offset="55%" stop-color="#3b0764" />
            <stop offset="100%" stop-color="#19052b" />
          </linearGradient>
          <linearGradient id="rig-vj-black" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#454552" />
            <stop offset="50%" stop-color="#18181f" />
            <stop offset="100%" stop-color="#09080e" />
          </linearGradient>
          <linearGradient id="rig-vj-gold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fef9c3" />
            <stop offset="48%" stop-color="#f59e0b" />
            <stop offset="100%" stop-color="#92400e" />
          </linearGradient>
          <radialGradient id="rig-vj-mic" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#fafafa" />
            <stop offset="62%" stop-color="#a1a1aa" />
            <stop offset="100%" stop-color="#3f3f46" />
          </radialGradient>
          <radialGradient id="rig-vj-gem" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#f5d0fe" />
            <stop offset="55%" stop-color="#a855f7" />
            <stop offset="100%" stop-color="#581c87" />
          </radialGradient>
        </defs>
        <!-- Fluttering 1997 Milenko gothic coat-tails behind legs -->
        <path d="M29 94 L20.5 117.5 Q31 121 39 113 L45 100 Z" fill="url(#rig-vj-velvet)" stroke="#140a1d" stroke-linejoin="round" />
        <path d="M91 94 L99.5 117.5 Q89 121 81 113 L75 100 Z" fill="url(#rig-vj-velvet)" stroke="#140a1d" stroke-linejoin="round" />
        <path d="M24 114 Q31 116 37 110 M96 114 Q89 116 83 110" fill="none" stroke="#fbbf24" stroke-width="1.5" stroke-linecap="round" opacity="0.68" />
        <!-- High notched royal-purple Milenko velvet collar -->
        <path d="M26 51.5 L35 62 L39 76 L81 76 L85 62 L94 51.5 L78.5 58.5 L60 51.5 L41.5 58.5 Z" fill="url(#rig-vj-purple)" stroke="#140a1d" stroke-linejoin="round" />
        <path d="M31.5 55.2 L42.5 61.2 L60 54.4 L77.5 61.2 L88.5 55.2" fill="none" stroke="#f3e8ff" stroke-width="1.7" stroke-linecap="round" opacity="0.65" />
      `,
    },
    {
      id: 'leftLeg',
      zIndex: 2,
      pivotX: 47,
      pivotY: 102,
      svgPaths: `
        <path d="M37 99 L55 99 L56 119.5 Q46 122.5 36 119.5 Z" fill="url(#rig-vj-black)" stroke="#140a1d" stroke-linejoin="round" />
        <!-- Chunky TTYD stage boot with raised toe cap & purple tread trim -->
        <path d="M31.5 118.5 Q44.5 113.5 57 118.5 Q60.5 125 56.5 130.5 Q44.5 133 32 130.8 Q28 125 31.5 118.5 Z" fill="url(#rig-vj-black)" stroke="#140a1d" stroke-linejoin="round" />
        <path d="M32 126.5 Q44.5 129 56.5 126.5 L55.5 130.4 Q44.5 132.4 33 130.5 Z" fill="url(#rig-vj-purple)" stroke="#140a1d" stroke-width="1.5" stroke-linejoin="round" />
        <path d="M38.5 119.5 L46.5 119.5 M37.5 122.4 L45.8 122.4" stroke="#d8b4fe" stroke-width="1.7" stroke-linecap="round" />
        <path d="M34 122 Q37 119 41 119" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round" opacity="0.45" fill="none" />
      `,
    },
    {
      id: 'rightLeg',
      zIndex: 3,
      pivotX: 73,
      pivotY: 102,
      svgPaths: `
        <path d="M65 99 L83 99 L84 119.5 Q74 122.5 64 119.5 Z" fill="url(#rig-vj-black)" stroke="#140a1d" stroke-linejoin="round" />
        <!-- Chunky TTYD stage boot with raised toe cap & purple tread trim -->
        <path d="M63 118.5 Q75.5 113.5 88.5 118.5 Q92 125 88 130.8 Q75.5 133 63.5 130.5 Q59.5 125 63 118.5 Z" fill="url(#rig-vj-black)" stroke="#140a1d" stroke-linejoin="round" />
        <path d="M63.5 126.5 Q75.5 129 88 126.5 L87 130.5 Q75.5 132.4 64.5 130.4 Z" fill="url(#rig-vj-purple)" stroke="#140a1d" stroke-width="1.5" stroke-linejoin="round" />
        <path d="M73.5 119.5 L81.5 119.5 M74.2 122.4 L82.5 122.4" stroke="#d8b4fe" stroke-width="1.7" stroke-linecap="round" />
        <path d="M79 119 Q83 119 86 122" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round" opacity="0.45" fill="none" />
      `,
    },
    {
      // Broad Milenko quilted purple/black carnival vest with notched lapels & beveled gold J emblem
      id: 'torso',
      zIndex: 4,
      pivotX: 60,
      pivotY: 86,
      svgPaths: `
        <path d="M30.5 63.5 Q60 56 89.5 63.5 L93.5 104 Q60 112 26.5 104 Z" fill="url(#rig-vj-black)" stroke="#140a1d" stroke-linejoin="round" />
        <!-- Quilted purple stage jacket lapels -->
        <path d="M30.5 63.5 L49 61.5 L45.5 106.5 L26.5 104 Z" fill="url(#rig-vj-purple)" stroke="#140a1d" stroke-linejoin="round" />
        <path d="M89.5 63.5 L71 61.5 L74.5 106.5 L93.5 104 Z" fill="url(#rig-vj-purple)" stroke="#140a1d" stroke-linejoin="round" />
        <!-- Subtle quilted diagonal velvet seam stitches -->
        <path d="M33 73 L46 80 M31 85 L45 92 M87 73 L74 80 M89 85 L75 92" stroke="#3b0764" stroke-width="1.3" opacity="0.58" stroke-linecap="round" />
        <!-- Gold carnival piping + lapel highlight -->
        <line x1="47.5" y1="64" x2="45" y2="104" stroke="#fbbf24" stroke-width="1.9" stroke-linecap="round" opacity="0.88" />
        <line x1="72.5" y1="64" x2="75" y2="104" stroke="#fbbf24" stroke-width="1.9" stroke-linecap="round" opacity="0.88" />
        <!-- Bold beveled metallic gold J emblem -->
        <path d="M53.5 70.5 L68.5 70.5 L68.5 90 Q68.5 98.5 59.5 98.5 Q52 98.5 52 91.5 L57.8 91.5 Q57.8 93.8 60 93.8 Q62.8 93.8 62.8 90 L62.8 76.2 L53.5 76.2 Z" fill="url(#rig-vj-gold)" stroke="#140a1d" stroke-width="2.2" stroke-linejoin="round" />
        <path d="M55.2 72.5 L66.2 72.5" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="0.72" />
      `,
    },
    {
      // Velvet purple sleeve with gold cuff & sculpted TTYD white gloved mitten
      id: 'leftArm',
      zIndex: 5,
      pivotX: 33,
      pivotY: 72,
      svgPaths: `
        <path d="M33 68.5 L16.2 88.5 L26.2 95.5 L38.5 77.5 Z" fill="url(#rig-vj-purple)" stroke="#140a1d" stroke-linejoin="round" />
        <path d="M17.5 87.2 L26.8 94" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round" />
        <!-- Sculpted TTYD puffy gloved mitten with curved thumb & knuckles -->
        <path d="M17.4 88.6 C12.6 90.8 11.8 96.4 15.2 100.2 C18.2 103.2 23.2 103 26.2 100 C28.4 97.8 29.2 95 28.2 92.8 C29.8 91.2 28.2 88.4 25.4 89.2 L24 90.4 C22.6 87.6 19.8 87.2 17.4 88.6 Z" fill="url(#rig-vj-glove)" stroke="#140a1d" stroke-linejoin="round" />
        <path d="M17.2 95.8 Q19.8 94.2 22.4 96.8 M20.2 92.8 Q22.8 92.4 24.4 94.8" stroke="#140a1d" stroke-width="1.6" stroke-linecap="round" fill="none" />
        <path d="M16.4 91.4 Q19 89.8 21.6 91.2" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="0.72" fill="none" />
      `,
    },
    {
      // Velvet purple sleeve with gold cuff & sculpted TTYD white gloved mitten gripping stage mic
      id: 'rightArm',
      zIndex: 6,
      pivotX: 87,
      pivotY: 72,
      svgPaths: `
        <path d="M87 68.5 L103 85.5 L93 93.2 L81.5 77.5 Z" fill="url(#rig-vj-purple)" stroke="#140a1d" stroke-linejoin="round" />
        <path d="M101.8 84.4 L92.6 91.8" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round" />
        <!-- Sculpted TTYD puffy gloved mitten gripping microphone -->
        <path d="M100.8 85.8 C105.4 88 106.2 93.6 102.8 97.4 C99.8 100.4 94.8 100.2 91.8 97.2 C89.6 95 88.8 92.2 90 90 C88.6 88.4 90.2 85.6 93 86.4 L94.2 87.6 C95.6 84.8 98.4 84.4 100.8 85.8 Z" fill="url(#rig-vj-glove)" stroke="#140a1d" stroke-linejoin="round" />
        <path d="M100.8 92.8 Q98.2 91.4 95.6 94 M97.8 90 Q95.2 89.6 93.6 92" stroke="#140a1d" stroke-width="1.6" stroke-linecap="round" fill="none" />
        <path d="M101.6 88.6 Q99 87 96.4 88.4" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="0.72" fill="none" />
      `,
    },
    {
      // Spiked dark hair with electric-violet sheen & sculpted chalk-white TTYD head silhouette
      id: 'head',
      zIndex: 7,
      pivotX: 60,
      pivotY: 54,
      svgPaths: `
        <path d="M32.5 34.5 L23 12 L42.5 21.8 L50 6.2 L61.2 19.6 L72.5 5.6 L78.5 21.8 L97 12 L87.5 34.5 Z" fill="url(#rig-vj-black)" stroke="#140a1d" stroke-linejoin="round" />
        <path d="M45.5 19 L50 10.2 L54.5 19 M67.5 18 L72.2 9.4 L75.6 18.8" stroke="#c084fc" stroke-width="1.9" stroke-linecap="round" fill="none" opacity="0.65" />
        <ellipse cx="60" cy="43.5" rx="25.8" ry="22.4" fill="url(#rig-vj-face)" stroke="#140a1d" />
        <path d="M40.5 53.5 Q60 64.5 79.5 53.5" fill="none" stroke="#c4b5fd" stroke-width="1.8" stroke-linecap="round" opacity="0.36" />
      `,
    },
    {
      // Sharply arched Milenko black eye-triangles, glossy dual-glint eyes & bold upturned grin
      id: 'faceNeutral',
      zIndex: 8,
      pivotX: 60,
      pivotY: 54,
      svgPaths: `
        <path d="M38.8 29.2 L55.8 35.8 L46 49.2 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
        <path d="M81.2 29.2 L64.2 35.8 L74 49.2 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
        <ellipse cx="48" cy="39.5" rx="3.2" ry="4" fill="#ffffff" />
        <ellipse cx="72" cy="39.5" rx="3.2" ry="4" fill="#ffffff" />
        <ellipse cx="48.9" cy="39.8" rx="1.5" ry="2" fill="#140a1d" />
        <ellipse cx="71.1" cy="39.8" rx="1.5" ry="2" fill="#140a1d" />
        <circle cx="47.2" cy="37.8" r="1.05" fill="#ffffff" />
        <circle cx="70.4" cy="37.8" r="1.05" fill="#ffffff" />
        <path d="M43 47.8 Q60 63 77 47.8 Q73.4 60.5 60 61.2 Q46.6 60.5 43 47.8 Z" fill="#140a1d" />
        <path d="M50 53.2 Q60 58 70 53.2" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" fill="none" />
      `,
    },
    {
      id: 'faceTalk',
      zIndex: 8,
      pivotX: 60,
      pivotY: 54,
      svgPaths: `
        <path d="M38.8 28.2 L55.8 34.8 L46 48.6 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
        <path d="M81.2 28.2 L64.2 34.8 L74 48.6 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
        <ellipse cx="48" cy="39" rx="3.2" ry="4" fill="#ffffff" />
        <ellipse cx="72" cy="39" rx="3.2" ry="4" fill="#ffffff" />
        <ellipse cx="48.9" cy="39.3" rx="1.5" ry="2" fill="#140a1d" />
        <ellipse cx="71.1" cy="39.3" rx="1.5" ry="2" fill="#140a1d" />
        <circle cx="47.2" cy="37.4" r="1.05" fill="#ffffff" />
        <circle cx="70.4" cy="37.4" r="1.05" fill="#ffffff" />
        <path d="M43 47.2 Q60 64 77 47.2 Q73.4 62 60 63 Q46.6 62 43 47.2 Z" fill="#140a1d" />
        <ellipse cx="60" cy="54.8" rx="7.4" ry="4.7" fill="#dc2626" />
        <path d="M54 52.5 Q60 54.8 66 52.5" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" fill="none" />
      `,
    },
    {
      // Detailed chrome-mesh stage microphone with beveled purple Milenko gem ring
      id: 'frontProp',
      zIndex: 9,
      pivotX: 87,
      pivotY: 72,
      svgPaths: `
        <g transform="translate(91, 53) rotate(20)">
          <path d="M6.2 13.5 L13.4 13.5 L12.2 35.5 Q9.8 37.5 7.4 35.5 Z" fill="url(#rig-vj-black)" stroke="#140a1d" stroke-width="2.4" stroke-linejoin="round" />
          <rect x="7.1" y="21.5" width="5.4" height="3.2" rx="1" fill="url(#rig-vj-gold)" stroke="#140a1d" stroke-width="1.2" />
          <circle cx="9.8" cy="8.5" r="8.2" fill="url(#rig-vj-mic)" stroke="#140a1d" stroke-width="2.4" />
          <line x1="2" y1="8.5" x2="17.6" y2="8.5" stroke="#140a1d" stroke-width="2.3" />
          <path d="M5.2 4.5 L14.4 12.5 M5.2 12.5 L14.4 4.5" stroke="#52525b" stroke-width="1.15" opacity="0.65" />
          <circle cx="9.8" cy="8.5" r="2.6" fill="url(#rig-vj-gem)" stroke="#140a1d" stroke-width="1.2" />
          <circle cx="6.8" cy="5.2" r="1.7" fill="#ffffff" opacity="0.86" />
        </g>
      `,
    },
  ],
};
