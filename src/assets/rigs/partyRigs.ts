import type { FacepaintPresetId, PaperRigSpec, PropPresetId, ProtagonistCustomization } from '../../types/game';
import { HATCHETMAN_EMBLEM_RED_DATA_URI } from './hatchetmanEmblems';

function getFacepaintSvg(
  preset: FacepaintPresetId,
  expression: 'neutral' | 'talk' | 'attack' | 'hurt'
): string {
  const talking = expression === 'talk';
  const attack = expression === 'attack';
  const hurt = expression === 'hurt';

  const mouth = talking
    ? `
      <path d="M51 51.5 Q62 63 72.5 51.5 Q62 54.5 51 51.5 Z" fill="#140d14" stroke="#140d14" stroke-width="1.8" stroke-linejoin="round" />
      <ellipse cx="62" cy="57.2" rx="5.2" ry="2.4" fill="#f43f5e" />
      <path d="M55.5 53.2 Q62 54.8 68.5 53.2" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" fill="none" />
    `
    : attack
      ? `
        <path d="M50 51.5 Q62 63.5 74 51.5 L71 59.5 Q62 64.5 53 59.5 Z" fill="#140d14" stroke="#140d14" stroke-width="1.8" stroke-linejoin="round" />
        <path d="M53 53.5 L56.5 57.5 L60 53.8 L64 57.5 L67.5 53.8 L71 57.2 L71.5 53.2 Z" fill="#ffffff" stroke="#140d14" stroke-width="1.1" stroke-linejoin="round" />
      `
      : hurt
        ? `<path d="M53 56.5 L57 53.5 L61 57 L65 53.5 L69 56.5" stroke="#140d14" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round" />`
        : `<path d="M51.5 53 Q62 59.8 72.5 52.5" stroke="#140d14" stroke-width="3.0" stroke-linecap="round" fill="none" />`;

  const renderEyes = (irisFill = '#ffffff') => {
    if (hurt) {
      return `
        <path d="M46.5 36.5 L54.5 40 L46.5 43.5 M77.5 36.5 L69.5 40 L77.5 43.5" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
      `;
    }
    if (attack) {
      return `
        <polygon points="46.5,36.5 55.8,39.5 53,44.2 47.2,42.5" fill="${irisFill}" stroke="#140d14" stroke-width="1.6" stroke-linejoin="round" />
        <polygon points="77.5,36.5 68.2,39.5 71,44.2 76.8,42.5" fill="${irisFill}" stroke="#140d14" stroke-width="1.6" stroke-linejoin="round" />
        <circle cx="52.4" cy="40.4" r="1.8" fill="#140d14" />
        <circle cx="71.6" cy="40.4" r="1.8" fill="#140d14" />
      `;
    }
    return `
      <ellipse cx="50.5" cy="40.2" rx="3.2" ry="4.2" fill="${irisFill}" stroke="#140d14" stroke-width="1.2" />
      <ellipse cx="73.5" cy="40.2" rx="3.2" ry="4.2" fill="${irisFill}" stroke="#140d14" stroke-width="1.2" />
      <ellipse cx="51.4" cy="40.6" rx="1.5" ry="2.1" fill="#140d14" />
      <ellipse cx="74.2" cy="40.6" rx="1.5" ry="2.1" fill="#140d14" />
      <circle cx="49.8" cy="38.4" r="1.05" fill="#ffffff" />
      <circle cx="72.8" cy="38.4" r="1.05" fill="#ffffff" />
    `;
  };

  switch (preset) {
    case 'classic-triangles':
      return `
        <!-- 3/4 Classic wicked eye triangles + crisp TTYD flat-cel eyes -->
        <path d="M43 31.2 L57.5 36.2 L49.8 50.2 Z" fill="#140d14" stroke="#140d14" stroke-width="1.2" stroke-linejoin="round" />
        <path d="M81 31.2 L66.5 36.2 L74.2 50.2 Z" fill="#140d14" stroke="#140d14" stroke-width="1.2" stroke-linejoin="round" />
        ${renderEyes('#ffffff')}
        <polygon points="59.2,43.8 65.2,43.8 62.2,48.6" fill="#140d14" />
        <path d="M46.5 49.4 Q62 61.8 77.5 49.4 L73.4 58.2 Q62 64.2 50.6 58.2 Z" fill="#140d14" />
        ${
          talking
            ? '<ellipse cx="62" cy="55.2" rx="7" ry="4.4" fill="#e11d48" stroke="#140d14" stroke-width="1.2" /><path d="M57 53.2 Q62 55 67 53.2" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round" fill="none" />'
            : attack
              ? '<path d="M53.5 52.8 L57 57 L60.5 53.2 L64 57 L67.5 53.2 L70.5 56.5 L71 52.8 Z" fill="#ffffff" stroke="#140d14" stroke-width="1" stroke-linejoin="round" />'
              : hurt
                ? '<path d="M54 55.5 L58 53.5 L62 56 L66 53.5 L70 55.5" stroke="#ffffff" stroke-width="2.1" fill="none" stroke-linecap="round" />'
                : '<path d="M52 53.4 Q62 58.4 72 53.4" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" fill="none" />'
        }
      `;
    case 'jagged-smiles':
      return `
        <path d="M43 36 L51.5 31.2 L57.5 41.5 L48.5 47.6 Z" fill="#140d14" stroke="#140d14" stroke-width="1.2" stroke-linejoin="round" />
        <path d="M81 36 L72.5 31.2 L66.5 41.5 L75.5 47.6 Z" fill="#140d14" stroke="#140d14" stroke-width="1.2" stroke-linejoin="round" />
        ${renderEyes('#ffffff')}
        <path d="M46.5 49.5 L52 55.8 L57 50.5 L62 56.8 L67 50.5 L72 55.8 L77.5 49.5" stroke="#140d14" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round" />
        ${talking || attack ? '<ellipse cx="62" cy="55.4" rx="6.4" ry="4.2" fill="#140d14" /><ellipse cx="62" cy="56.8" rx="3.9" ry="2.1" fill="#f43f5e" />' : ''}
      `;
    case 'milenko-diamond':
      return `
        <polygon points="50.5,29.2 58.2,40 50.5,49.8 42.8,40" fill="#140d14" />
        <polygon points="73.5,29.2 81.2,40 73.5,49.8 65.8,40" fill="#140d14" />
        ${renderEyes('#d8b4fe')}
        <polygon points="62,25.2 65.8,31 62,36.8 58.2,31" fill="#a855f7" stroke="#140d14" stroke-width="1.3" />
        ${mouth}
      `;
    case 'minimal-goth':
      return `
        <rect x="45.8" y="33.8" width="9.4" height="12.8" rx="3.4" fill="#140d14" />
        <rect x="68.8" y="33.8" width="9.4" height="12.8" rx="3.4" fill="#140d14" />
        ${renderEyes('#ffffff')}
        <line x1="50.5" y1="46.6" x2="50.5" y2="53.8" stroke="#140d14" stroke-width="2.4" stroke-linecap="round" />
        <line x1="73.5" y1="46.6" x2="73.5" y2="53.8" stroke="#140d14" stroke-width="2.4" stroke-linecap="round" />
        ${mouth}
      `;
  }
}

function getHandPropSvg(prop: PropPresetId): string {
  switch (prop) {
    case 'faygo-moon-mist':
      return `
        <g data-part="protag-faygo-moon-mist" transform="translate(86, 58) rotate(12)">
          <path d="M5.2 10.5 L7.4 3.5 L12.6 3.5 L14.8 10.5 Q17.8 12.2 17.8 16 L17.8 34.5 Q17.8 38.5 13.8 38.5 L6.2 38.5 Q2.2 38.5 2.2 34.5 L2.2 16 Q2.2 12.2 5.2 10.5 Z" fill="url(#rig-protag-moonmist)" stroke="#140d14" stroke-width="2.8" stroke-linejoin="round" />
          <path d="M5.6 10.5 L7.6 3.8 L12.4 3.8 L14.4 10.5 Z" fill="#ecfccb" stroke="#140d14" stroke-width="2.1" stroke-linejoin="round" />
          <rect x="6" y="0.2" width="8" height="4" rx="1.4" fill="#15803d" stroke="#140d14" stroke-width="2.1" />
          <rect x="2.8" y="18.2" width="14.4" height="10.2" rx="1.6" fill="#fef08a" stroke="#140d14" stroke-width="1.9" />
          <circle cx="10" cy="23.3" r="3.1" fill="#16a34a" stroke="#140d14" stroke-width="1.1" />
          <line x1="5.4" y1="13" x2="5.4" y2="34" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.72" />
        </g>
      `;
    case 'faygo-redpop':
      return `
        <g data-part="protag-faygo-redpop" transform="translate(86, 58) rotate(12)">
          <path d="M5.2 10.5 L7.4 3.5 L12.6 3.5 L14.8 10.5 Q17.8 12.2 17.8 16 L17.8 34.5 Q17.8 38.5 13.8 38.5 L6.2 38.5 Q2.2 38.5 2.2 34.5 L2.2 16 Q2.2 12.2 5.2 10.5 Z" fill="url(#rig-protag-redpop)" stroke="#140d14" stroke-width="2.8" stroke-linejoin="round" />
          <path d="M5.6 10.5 L7.6 3.8 L12.4 3.8 L14.4 10.5 Z" fill="#fecaca" stroke="#140d14" stroke-width="2.1" stroke-linejoin="round" />
          <rect x="6" y="0.2" width="8" height="4" rx="1.4" fill="#fafaf9" stroke="#140d14" stroke-width="2.1" />
          <rect x="2.8" y="18.2" width="14.4" height="10.2" rx="1.6" fill="#fafaf9" stroke="#140d14" stroke-width="1.9" />
          <path d="M5.8 23.3 L14.2 23.3" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round" />
          <line x1="5.4" y1="13" x2="5.4" y2="34" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.68" />
        </g>
      `;
    case 'rusty-mic':
      return `
        <g data-part="protag-rusty-mic" transform="translate(86, 54) rotate(22)">
          <path d="M7 13 L14 13 L12.8 36 Q10.5 38 8.2 36 Z" fill="url(#rig-protag-metal)" stroke="#140d14" stroke-width="2.6" stroke-linejoin="round" />
          <rect x="7.8" y="21" width="5.4" height="3.2" rx="1" fill="#fbbf24" stroke="#140d14" stroke-width="1.3" />
          <circle cx="10.5" cy="8.2" r="8.2" fill="url(#rig-protag-michead)" stroke="#140d14" stroke-width="2.6" />
          <path d="M3 8.2 L18 8.2" stroke="#140d14" stroke-width="2.2" />
          <path d="M5.8 4.2 L15.2 12 M5.8 12 L15.2 4.2" stroke="#52525b" stroke-width="1.4" />
          <circle cx="7.8" cy="5.1" r="1.7" fill="#ffffff" />
        </g>
      `;
  }
}

/**
 * Protagonist Rig ("Juggalo Soul") — Classic Paper Mario TTYD 3/4 Hero
 * Anchored on PMTTYD Mario (#320328) & Bandit (#320293):
 * - Authentic flat-cel paper cutout with bold #140d14 ink (3.1px), crisp 2-tone cel shadow planes,
 *   zero white sticker border (stickerBorderWidth: 0)
 * - Heroic 3/4 stance, oversized expressive head, draped customizable hoodie, chunky gloved mittens,
 *   stepped rounded sneakers, and all 4 expressions (neutral, talk, attack, hurt)
 */
export function buildProtagonistRig(custom: ProtagonistCustomization): PaperRigSpec {
  const { hoodieColor, accentColor, shoeColor, facepaintPreset, propPreset } = custom;
  return {
    id: 'protagonist-juggalo',
    label: custom.displayName || 'Juggalo Soul',
    category: 'party',
    viewBox: '0 0 120 140',
    strokeWidth: 3.1,
    stickerBorderWidth: 0,
    parts: [
      {
        // Draped 3/4 carnival hood collar + crisp flat-cel stepped defs
        id: 'backProp',
        zIndex: 1,
        pivotX: 60,
        pivotY: 66,
        svgPaths: `
          <defs>
            <linearGradient id="rig-protag-face" x1="0" y1="0" x2="1" y2="0.15">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="76%" stop-color="#ffffff" />
              <stop offset="76.1%" stop-color="#e4dfec" />
              <stop offset="100%" stop-color="#e4dfec" />
            </linearGradient>
            <linearGradient id="rig-protag-glove" x1="0" y1="0" x2="0.2" y2="1">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="70%" stop-color="#ffffff" />
              <stop offset="70.1%" stop-color="#d9d5e2" />
              <stop offset="100%" stop-color="#d9d5e2" />
            </linearGradient>
            <linearGradient id="rig-protag-hair" x1="0" y1="0" x2="0.1" y2="1">
              <stop offset="0%" stop-color="#2e2d3b" />
              <stop offset="62%" stop-color="#2e2d3b" />
              <stop offset="62.1%" stop-color="#140d14" />
              <stop offset="100%" stop-color="#140d14" />
            </linearGradient>
            <linearGradient id="rig-protag-shade" x1="0" y1="0" x2="1" y2="0.2">
              <stop offset="0%" stop-color="#000000" stop-opacity="0" />
              <stop offset="68%" stop-color="#000000" stop-opacity="0" />
              <stop offset="68.1%" stop-color="#090512" stop-opacity="0.28" />
              <stop offset="100%" stop-color="#090512" stop-opacity="0.28" />
            </linearGradient>
            <linearGradient id="rig-protag-pants" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#2e2e3a" />
              <stop offset="66%" stop-color="#2e2e3a" />
              <stop offset="66.1%" stop-color="#181820" />
              <stop offset="100%" stop-color="#181820" />
            </linearGradient>
            <linearGradient id="rig-protag-boot-sole" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="60%" stop-color="#ffffff" />
              <stop offset="60.1%" stop-color="#d6d3d1" />
              <stop offset="100%" stop-color="#d6d3d1" />
            </linearGradient>
            <linearGradient id="rig-protag-moonmist" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#a3e635" />
              <stop offset="62%" stop-color="#a3e635" />
              <stop offset="62.1%" stop-color="#4d7c0f" />
              <stop offset="100%" stop-color="#4d7c0f" />
            </linearGradient>
            <linearGradient id="rig-protag-redpop" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#ef4444" />
              <stop offset="62%" stop-color="#ef4444" />
              <stop offset="62.1%" stop-color="#991b1b" />
              <stop offset="100%" stop-color="#991b1b" />
            </linearGradient>
            <linearGradient id="rig-protag-metal" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#94a3b8" />
              <stop offset="60%" stop-color="#94a3b8" />
              <stop offset="60.1%" stop-color="#475569" />
              <stop offset="100%" stop-color="#475569" />
            </linearGradient>
            <linearGradient id="rig-protag-michead" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#e4e4e7" />
              <stop offset="64%" stop-color="#e4e4e7" />
              <stop offset="64.1%" stop-color="#71717a" />
              <stop offset="100%" stop-color="#71717a" />
            </linearGradient>
          </defs>
          <path data-part="protag-hood-back" d="M29 61 Q44 48 60 51 Q76 48 89 61 Q92 73 85 81 L33 81 Q26 73 29 61 Z" fill="${accentColor}" stroke="#140d14" stroke-linejoin="round" />
          <path d="M29 61 Q44 48 60 51 Q76 48 89 61 Q92 73 85 81 L33 81 Q26 73 29 61 Z" fill="url(#rig-protag-shade)" stroke="none" />
          <path d="M35 61 Q60 53.5 83 61" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.52" />
        `,
      },
      {
        // Far (left) leg + Mario-style bulbous stepped 3/4 sneaker
        id: 'leftLeg',
        zIndex: 2,
        pivotX: 47,
        pivotY: 102,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M38 99 L54 99 L55 117 Q46.5 120 37.5 117 Z" fill="url(#rig-protag-pants)" />
            <path d="M31.5 116 Q43.5 111.5 55.5 117 Q59.5 123.5 56 129.8 Q44 132.5 31 130 Q26.5 124 31.5 116 Z" fill="${shoeColor}" />
            <path d="M31.5 116 Q43.5 111.5 55.5 117 Q59.5 123.5 56 129.8 Q44 132.5 31 130 Q26.5 124 31.5 116 Z" fill="url(#rig-protag-shade)" stroke="none" />
            <path d="M30.5 126 Q43.5 128.4 56 126 L55 130 Q43.5 132 31.5 130 Z" fill="url(#rig-protag-boot-sole)" stroke-width="1.8" />
            <path d="M39 118.2 L46.5 118.4 M38 121.2 L45.5 121.5" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" />
          </g>
        `,
      },
      {
        // Near (right) leg + forward stepped 3/4 sneaker
        id: 'rightLeg',
        zIndex: 3,
        pivotX: 73,
        pivotY: 102,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M64 99 L81 99 L82.5 117 Q73 120 63.5 117 Z" fill="url(#rig-protag-pants)" />
            <path d="M63 117 Q75.5 111.5 88.5 116.5 Q94 124.5 89 130.5 Q75.5 133 62.5 130 Q59 124 63 117 Z" fill="${shoeColor}" />
            <path d="M63 117 Q75.5 111.5 88.5 116.5 Q94 124.5 89 130.5 Q75.5 133 62.5 130 Q59 124 63 117 Z" fill="url(#rig-protag-shade)" stroke="none" />
            <path d="M62.5 126.5 Q76 128.8 89 126.5 L88 130.5 Q76 132.4 63.5 130.2 Z" fill="url(#rig-protag-boot-sole)" stroke-width="1.8" />
            <path d="M74 118.2 L81.5 118.6 M74.8 121.2 L82.2 121.6" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" />
          </g>
        `,
      },
      {
        // 3/4 Oversized TTYD Carnival Hoodie Torso with crisp flat-cel shadow plane
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 86,
        svgPaths: `
          <g data-part="protag-hoodie" stroke="#140d14" stroke-linejoin="round">
            <path d="M34 65 Q60 58 86 65 L90 102 Q60 110 30 102 Z" fill="${hoodieColor}" />
            <path d="M34 65 Q60 58 86 65 L90 102 Q60 110 30 102 Z" fill="url(#rig-protag-shade)" stroke="none" />
            <path d="M31.5 98 Q60 105 88.5 98" fill="none" stroke="#140d14" stroke-width="2.2" />
            <path d="M43 87 L79 87 L76.5 101.5 Q61 105 45.5 101.5 Z" fill="${accentColor}" stroke="#140d14" stroke-width="2.2" />
            <path d="M43 87 L79 87 L76.5 101.5 Q61 105 45.5 101.5 Z" fill="url(#rig-protag-shade)" stroke="none" />
            <path d="M54.5 64.5 Q52.5 74 54.2 84.5 M68 64.5 Q70 74 68.2 84.5" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" fill="none" />
            <rect x="52.6" y="83" width="3.2" height="4.2" rx="1" fill="#fbbf24" stroke="#140d14" stroke-width="1.3" />
            <rect x="66.6" y="83" width="3.2" height="4.2" rx="1" fill="#fbbf24" stroke="#140d14" stroke-width="1.3" />
            <polygon points="61.5,69.5 68,77 61.5,84.5 55,77" fill="${accentColor}" stroke="#140d14" stroke-width="2.2" />
            <polygon points="61.5,72.5 64.6,77 61.5,80.2 58.4,77" fill="#ffffff" stroke="none" opacity="0.45" />
          </g>
        `,
      },
      {
        // Far (left) sleeve + chunky Mario-style flat-cel gloved mitten
        id: 'leftArm',
        zIndex: 5,
        pivotX: 36,
        pivotY: 72,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M37.5 68 L21.5 87.5 L31 95 L42.5 77.5 Z" fill="${hoodieColor}" />
            <path d="M37.5 68 L21.5 87.5 L31 95 L42.5 77.5 Z" fill="url(#rig-protag-shade)" stroke="none" />
            <path d="M22.5 86 L31.5 93" stroke="${accentColor}" stroke-width="2.8" stroke-linecap="round" />
            <path data-part="protag-mitten-left" d="M22 88 C17 90 16.5 96 19.8 99.8 C22.8 102.8 28.4 102.6 31.2 99.6 C33.6 97.2 34.4 94.6 33.2 92.2 C35 90.6 33.6 88 30.6 88.8 L29 90 C27.8 87.2 24.8 86.8 22 88 Z" fill="url(#rig-protag-glove)" stroke-width="2.6" />
            <path d="M22.2 95.4 Q24.8 94 27.2 96.6 M25.4 92.4 Q28 91.8 29.6 94.4" stroke="#140d14" stroke-width="1.6" stroke-linecap="round" fill="none" />
          </g>
        `,
      },
      {
        // Near (right) sleeve + chunky gloved mitten holding active hand prop
        id: 'rightArm',
        zIndex: 6,
        pivotX: 83,
        pivotY: 72,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M82.5 68 L98 86.5 L88.2 94 L77.5 77.5 Z" fill="${hoodieColor}" />
            <path d="M82.5 68 L98 86.5 L88.2 94 L77.5 77.5 Z" fill="url(#rig-protag-shade)" stroke="none" />
            <path d="M97 85 L87.8 92.5" stroke="${accentColor}" stroke-width="2.8" stroke-linecap="round" />
            <path data-part="protag-mitten-right" d="M97 86.4 C101.8 88.6 102.4 94.2 99 98 C96 101 90.8 100.8 88 97.8 C85.8 95.4 85 92.6 86.4 90.2 C85 88.6 86.4 86.2 89.4 87 L90.8 88.2 C92.2 85.6 94.8 85.2 97 86.4 Z" fill="url(#rig-protag-glove)" stroke-width="2.6" />
            <path d="M97 93.4 Q94.4 92.2 92 94.6 M94 90.6 Q91.4 90.2 89.8 92.6" stroke="#140d14" stroke-width="1.6" stroke-linecap="round" fill="none" />
          </g>
        `,
      },
      {
        // 3/4 Expressive Paper Mario Hero Head + Flat-Cel Spiked Hair + Headband
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 56,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M33 34 L27 16 L44 22.5 L54 8.5 L65 20 L78 10 L81 23.5 L94 19 L86.5 36.5 Z" fill="url(#rig-protag-hair)" />
            <path d="M47 20.5 L54 12 L59 19.5 M70.5 18.5 L76.5 13 L78.5 20.5" stroke="#71717a" stroke-width="2" stroke-linecap="round" fill="none" />
            <!-- Far ear peeking in 3/4 -->
            <path d="M36 40 C31 39 30 46 34 49 C36 50.5 38 49 38 46 Z" fill="#e4dfec" />
            <ellipse cx="61" cy="43.5" rx="24.5" ry="22" fill="url(#rig-protag-face)" />
            <path d="M38 29 Q61 21 84 29" stroke="${accentColor}" stroke-width="5" fill="none" stroke-linecap="round" />
            <path d="M42 27 Q61 22 80 27" stroke="#ffffff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity="0.6" />
          </g>
        `,
      },
      {
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 60,
        pivotY: 56,
        svgPaths: getFacepaintSvg(facepaintPreset, 'neutral'),
      },
      {
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 60,
        pivotY: 56,
        svgPaths: getFacepaintSvg(facepaintPreset, 'talk'),
      },
      {
        id: 'faceAttack',
        zIndex: 8,
        pivotX: 60,
        pivotY: 56,
        svgPaths: getFacepaintSvg(facepaintPreset, 'attack'),
      },
      {
        id: 'faceHurt',
        zIndex: 8,
        pivotX: 60,
        pivotY: 56,
        svgPaths: getFacepaintSvg(facepaintPreset, 'hurt'),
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


// CUSTOMIZE: Violent J Partner Rig — Burly Glitz Pit Heavyweight (Anchored on PMTTYD Rawk Hawk #340359, Lord Crump #337519, Macho Grubba #340360)
// Authentic TTYD 3/4 flat-cel paper cutout: bold #140d14 ink contours, crisp 2-tone cel planes, zero white sticker halo,
// broad muscular football-mesh Hatchetman jersey shoulders, chunky dreadlocks, Option 1 paint + Option 5 wicked yellow/red eyes + Option 3 toothed grin,
// wide-planted cargo denim jorts w/ dashed stitching, bulbous work boots, and parented split-layer gloved fist gripping rusty hatchet.
export const VIOLENT_J_MILENKO_RIG: PaperRigSpec = {
  id: 'partner-violent-j',
  label: 'Violent J (Hatchetman Jersey)',
  category: 'party',
  viewBox: '0 0 120 140',
  strokeWidth: 3.2,
  stickerBorderWidth: 0,
  parts: [
    {
      // Scoped SVG flat-cel defs + heavy Glitz Pit back collar yoke & far-shoulder mass
      id: 'backProp',
      zIndex: 1,
      pivotX: 60,
      pivotY: 68,
      svgPaths: `
        <defs>
          <pattern id="rig-vj-mesh" width="4.4" height="4.4" patternUnits="userSpaceOnUse">
            <circle cx="1.2" cy="1.2" r="0.72" fill="#09080c" opacity="0.62" />
            <circle cx="3.4" cy="3.4" r="0.72" fill="#09080c" opacity="0.62" />
            <circle cx="3.4" cy="1.2" r="0.42" fill="#52525b" opacity="0.22" />
          </pattern>
          <linearGradient id="rig-vj-boot" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#d98a3c" />
            <stop offset="68%" stop-color="#d98a3c" />
            <stop offset="69%" stop-color="#a85e1e" />
            <stop offset="100%" stop-color="#8c4b14" />
          </linearGradient>
          <linearGradient id="rig-vj-denim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#1d4ed8" />
            <stop offset="28%" stop-color="#1d4ed8" />
            <stop offset="29%" stop-color="#2563eb" />
            <stop offset="100%" stop-color="#2563eb" />
          </linearGradient>
          <linearGradient id="rig-vj-dread" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#3f1e0d" />
            <stop offset="32%" stop-color="#3f1e0d" />
            <stop offset="33%" stop-color="#6b381b" />
            <stop offset="100%" stop-color="#6b381b" />
          </linearGradient>
          <clipPath id="rig-vj-emblem-clip">
            <circle cx="62" cy="83.5" r="15.8" />
          </clipPath>
        </defs>
        <!-- Grounded heavyweight contact shadow + broad back collar trapezius -->
        <ellipse cx="59" cy="135.2" rx="35" ry="4.2" fill="#09080c" opacity="0.26" stroke="none" />
        <path data-part="jersey-collar-back" d="M35 61 Q60 54 85 61 L82 70 L38 70 Z" fill="#18181d" stroke="#140d14" stroke-linejoin="round" />
      `,
    },
    {
      // Chunky 3/4 cascading brown dreadlocks (heavy cel-cutout silhouette framing broad shoulders)
      id: 'backHair',
      zIndex: 2,
      pivotX: 59,
      pivotY: 36,
      svgPaths: `
        <g data-part="dreadlocks-back" stroke="#140d14" stroke-linejoin="round">
          <!-- Far-left dense dread cluster (swept slightly further back for 3/4 turn) -->
          <path d="M 38 22 C 21 23 11 35 12 52 C 13 62 18 69 25 70 C 31 70 33 63 32 55 C 31 46 35 37 42 31 Z" fill="url(#rig-vj-dread)" />
          <path d="M 41 16 C 27 15 17 25 18 40 C 19 49 24 57 30 59 C 36 60 38 53 37 45 C 36 37 39 29 45 24 Z" fill="url(#rig-vj-dread)" />
          <path d="M 34 38 C 23 44 19 56 23 68 C 26 73 33 73 36 66 C 38 59 38 50 41 44 Z" fill="url(#rig-vj-dread)" />
          <!-- Near-right chunky dread cluster behind ear -->
          <path d="M 81 23 C 96 25 103 37 101 53 C 100 62 95 68 89 69 C 84 69 83 62 84 55 C 85 46 82 37 76 31 Z" fill="url(#rig-vj-dread)" />
          <path d="M 78 17 C 90 17 97 27 95 41 C 94 50 91 57 86 59 C 81 60 80 53 81 46 C 82 37 79 30 73 25 Z" fill="url(#rig-vj-dread)" />
          <!-- Clean flat-cel dreadlock highlight ridges -->
          <path d="M 20 38 Q 17 48 20 59 M 27 30 Q 25 41 28 51 M 95 39 Q 97 49 94 59" fill="none" stroke="#9a5c34" stroke-width="1.8" stroke-linecap="round" />
          <!-- Crimson dread wrap bands -->
          <path d="M 14.5 51 L 27.5 53.5 L 27 58 L 14.8 55.5 Z" fill="#b91c1c" stroke-width="2" />
          <path d="M 88 51.5 L 99.5 49.5 L 99.8 54 L 88.5 56 Z" fill="#b91c1c" stroke-width="2" />
        </g>
      `,
    },
    {
      // Far heavyweight leg: wide-planted cargo denim jort + oversized bulbous PMTTYD work boot (tucked slightly back for 3/4 stance)
      id: 'leftLeg',
      zIndex: 3,
      pivotX: 43,
      pivotY: 100,
      svgPaths: `
        <g stroke="#140d14" stroke-linejoin="round">
          <g data-part="denim-jorts">
            <path d="M 29 94 L 56 96 L 54.5 117.5 L 27.5 116 Z" fill="url(#rig-vj-denim)" />
            <!-- Hard cel shadow fold along inner thigh -->
            <path d="M 48 96 L 56 96 L 54.5 117.5 L 47 117 Z" fill="#172554" opacity="0.35" stroke="none" />
            <!-- Side cargo pocket flap -->
            <path d="M 29.5 101.5 L 41.5 102.5 L 40.8 112.5 L 28.8 111.8 Z" fill="#1d4ed8" stroke-width="2" />
            <line x1="29.5" y1="114" x2="53" y2="115" stroke="#93c5fd" stroke-width="1.4" stroke-dasharray="2.6 2" />
            <line x1="43.5" y1="98.5" x2="43" y2="114.5" stroke="#93c5fd" stroke-width="1.3" stroke-dasharray="2.6 2" />
          </g>
          <!-- Bulbous Glitz Pit work boot (Rawk Hawk / Mario chunky toe silhouette) -->
          <path d="M 28.5 118.5 C 35 113.5 48 114.5 55.5 119.5 C 59.5 124.5 58 131.5 53 133.2 C 42 135 30 134.5 25.5 131.5 C 22 127 23.5 122 28.5 118.5 Z" fill="url(#rig-vj-boot)" />
          <!-- Thick flat-cel dark lug sole -->
          <path d="M 25.5 128.2 Q 41 131 56.2 128.5 L 54.5 133.2 Q 40 135 26 132.5 Z" fill="#18181d" stroke-width="1.9" />
          <!-- Crisp cel specular highlight on toe dome + lace ticks -->
          <path d="M 29.5 123.5 C 32 120.5 36.5 120 39.5 121.5" fill="none" stroke="#fde68a" stroke-width="2" stroke-linecap="round" opacity="0.85" />
          <line x1="43.5" y1="120" x2="48.5" y2="121.2" stroke="#140d14" stroke-width="2" />
          <line x1="44.2" y1="123" x2="49.2" y2="124.2" stroke="#140d14" stroke-width="2" />
        </g>
      `,
    },
    {
      // Near heavyweight leg: forward-planted wide cargo denim jort + oversized bulbous work boot
      id: 'rightLeg',
      zIndex: 4,
      pivotX: 74,
      pivotY: 100,
      svgPaths: `
        <g stroke="#140d14" stroke-linejoin="round">
          <g data-part="denim-jorts">
            <path d="M 59 96 L 88.5 94 L 91 116.5 L 61 118 Z" fill="url(#rig-vj-denim)" />
            <!-- Crisp cel shadow band along crotch seam -->
            <path d="M 59 96 L 67 96 L 68 118 L 61 118 Z" fill="#172554" opacity="0.32" stroke="none" />
            <!-- Oversized cargo pocket -->
            <path d="M 75.5 102 L 87.5 101 L 88.5 112 L 76.5 112.8 Z" fill="#1d4ed8" stroke-width="2" />
            <line x1="63" y1="115" x2="88.5" y2="113.8" stroke="#93c5fd" stroke-width="1.4" stroke-dasharray="2.6 2" />
            <line x1="72.5" y1="98.5" x2="73.2" y2="114.5" stroke="#93c5fd" stroke-width="1.3" stroke-dasharray="2.6 2" />
          </g>
          <!-- Huge foreground bulbous work boot angled 3/4 right -->
          <path d="M 62.5 119 C 71 113.5 85 114.5 93.5 120 C 98 125 96.5 132 91 133.8 C 79 135.8 66 135 61.5 132 C 58.5 127.5 59.5 122.5 62.5 119 Z" fill="url(#rig-vj-boot)" />
          <path d="M 61.5 128.8 Q 78 131.5 94.8 129 L 92.8 133.8 Q 77 135.8 62.2 133 Z" fill="#18181d" stroke-width="1.9" />
          <path d="M 80 122 C 83.5 120.2 88.5 121 91 123.5" fill="none" stroke="#fde68a" stroke-width="2" stroke-linecap="round" opacity="0.85" />
          <line x1="74.5" y1="120.2" x2="79.5" y2="121.4" stroke="#140d14" stroke-width="2" />
          <line x1="75.5" y1="123.2" x2="80.5" y2="124.4" stroke="#140d14" stroke-width="2" />
        </g>
      `,
    },
    {
      // BURLY GLITZ PIT HEAVYWEIGHT TORSO: Broad muscular barrel-chest Black Football Mesh Hatchetman Jersey (Rawk Hawk + Lord Crump mass)
      id: 'torso',
      zIndex: 5,
      pivotX: 60,
      pivotY: 84,
      svgPaths: `
        <g data-part="hatchetman-football-jersey" stroke="#140d14" stroke-linejoin="round">
          <!-- Broad V-tapered heavyweight football jersey silhouette -->
          <path d="M 27 62 C 39 56 81 56 93 62 C 98 70 96 90 90 101.5 C 76 106.5 42 106.5 29 101.5 C 23 90 22 70 27 62 Z" fill="#232329" />
          <!-- Hard flat-cel left shadow crescent + lower-chest depth plane -->
          <path d="M 27 62 C 34 60 39 61 42 63 C 38 75 39 92 43 103.5 C 36 103 31 102 29 101.5 C 23 90 22 70 27 62 Z" fill="#111116" stroke="none" />
          <path d="M 29 94 Q 60 101 91 94 L 90 101.5 C 76 106.5 42 106.5 29 101.5 Z" fill="#111116" stroke="none" />
          <!-- Football mesh overlay -->
          <path d="M 27 62 C 39 56 81 56 93 62 C 98 70 96 90 90 101.5 C 76 106.5 42 106.5 29 101.5 C 23 90 22 70 27 62 Z" fill="url(#rig-vj-mesh)" stroke="none" />
          <!-- Broad muscular football shoulder yoke seam -->
          <path d="M 27 72 Q 60 67.5 93 72" fill="none" stroke="#3f3f46" stroke-width="2" />
          <!-- Bold crimson football jersey hem trim + V-neck collar -->
          <path d="M 29 97.5 Q 60 102.5 90.5 97.5" fill="none" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round" />
          <path d="M 45 61.5 L 62 72.5 L 77 61.5" fill="none" stroke="#dc2626" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M 48 61.5 L 62 70 L 74 61.5 Z" fill="#09080c" stroke="none" />
          <!-- Cropped 600DPI Red Hatchetman Emblem shifted slightly right for 3/4 barrel chest -->
          <image data-part="actual-hatchetman-logo" data-source="hatchetman-emblem-red.png" href="${HATCHETMAN_EMBLEM_RED_DATA_URI}" x="46.2" y="67.7" width="31.6" height="31.6" clip-path="url(#rig-vj-emblem-clip)" preserveAspectRatio="xMidYMid meet" />
        </g>
      `,
    },
    {
      // Far Heavyweight Arm (leftArm): Big muscular Glitz Pit shoulder sleeve w/ twin RED stripes + oversized chunky PMTTYD clenched fist mitten
      id: 'leftArm',
      zIndex: 6,
      pivotX: 31,
      pivotY: 70,
      svgPaths: `
        <g stroke="#140d14" stroke-linejoin="round">
          <!-- Broad rounded football jersey deltoid sleeve -->
          <path d="M 32 63 C 21 65 13 73 11 85 L 25 91 C 28 84 32 78 36 74 Z" fill="#202026" />
          <path d="M 32 63 C 21 65 13 73 11 85 L 25 91 C 28 84 32 78 36 74 Z" fill="url(#rig-vj-mesh)" stroke="none" />
          <!-- Twin crimson football sleeve stripes -->
          <path d="M 14.5 76.5 L 27.5 82.5 M 12.8 81 L 25.8 87" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round" />
          <!-- Chunky Rawk-Hawk / Lord-Crump oversized white gloved fist mitten -->
          <path data-part="heavyweight-fist" d="M 10.5 85.5 C 5.5 88.5 5 96.5 9.5 101.5 C 14 105.5 22 105.2 26 100.8 C 29 97.5 29.2 91.5 25.5 88.5 L 23.5 87.2 C 19.5 84.5 14 83.8 10.5 85.5 Z" fill="#f8fafc" stroke-width="2.8" />
          <!-- Crisp flat-cel shadow crescent on underside of fist -->
          <path d="M 9.2 98.5 C 13.5 102.5 21 102.5 25.2 98.5 C 24 102.2 17 104.2 11.5 102 C 9.8 101 9.2 99.8 9.2 98.5 Z" fill="#cbd5e1" stroke="none" />
          <!-- Chunky thumb fold + bold PMTTYD glove knuckle ticks -->
          <path d="M 22.5 91.5 C 19.5 91.5 18 94.5 19.5 97.5 C 21.5 99.5 25 98.5 26 95.5" fill="#f8fafc" stroke-width="2.2" />
          <path d="M 12.5 94.5 L 14 98.8 M 16.5 95.5 L 17.5 99.8" stroke="#140d14" stroke-width="2.2" stroke-linecap="round" />
        </g>
      `,
    },
    {
      // PARENT BONE: Near Muscular Glitz Pit Deltoid Sleeve (rightArm) overlapping right chest + thick back palm BEHIND hatchet shaft
      id: 'rightArm',
      zIndex: 7,
      pivotX: 86,
      pivotY: 70,
      svgPaths: `
        <g stroke="#140d14" stroke-linejoin="round">
          <!-- Huge Rawk-Hawk rounded shoulder cap & upper arm sleeve -->
          <path d="M 85 62 C 96 63 105 71 107.5 83 L 93 89.5 C 90.5 82.5 86.5 78 81.5 75.5 Z" fill="#232329" />
          <path d="M 85 62 C 96 63 105 71 107.5 83 L 93 89.5 C 90.5 82.5 86.5 78 81.5 75.5 Z" fill="url(#rig-vj-mesh)" stroke="none" />
          <!-- Crisp cel shadow under muscular shoulder -->
          <path d="M 81.5 75.5 C 86.5 78 90.5 82.5 93 89.5 L 98.5 87 C 95 80 90 74.5 83.5 72.5 Z" fill="#111116" stroke="none" />
          <!-- Twin crimson football jersey sleeve stripes -->
          <path d="M 90.5 81 L 103.5 74.5 M 92.8 85.2 L 105.8 78.7" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round" />
          <!-- Heavyweight white glove cuff + back palm BEHIND wooden hatchet handle -->
          <g data-part="grip-palm-back">
            <path d="M 91.5 87 L 104 80.8 L 106.8 85.5 L 94.5 91.5 Z" fill="#f8fafc" stroke-width="2.6" />
            <ellipse cx="99.5" cy="91.5" rx="8.2" ry="7.4" fill="#f8fafc" stroke-width="2.8" />
            <path d="M 93 94.5 Q 99.5 99 106 94.5 C 104 98.5 95 98.5 93 94.5 Z" fill="#cbd5e1" stroke="none" />
          </g>
        </g>
      `,
    },
    {
      // CHILD OF rightArm: Chunky flat-cel pitted rusty hatchet passing cleanly through fist at (99, 91)
      id: 'frontProp',
      parentId: 'rightArm',
      zIndex: 8,
      pivotX: 99,
      pivotY: 91,
      svgPaths: `
        <g data-part="rusty-hatchet" stroke="#140d14" stroke-linejoin="round">
          <!-- Thick carved wooden handle with baked coordinates (zero SVG transform) -->
          <path d="M 103.5 52.5 L 109.2 53.8 L 102.2 91.5 L 100.5 103.2 C 99.8 105.2 93.4 104.2 94 101.8 L 96.4 90.5 Z" fill="#9a5018" stroke-width="2.8" />
          <!-- Hard flat-cel wood shadow stripe -->
          <path d="M 106.5 53.2 L 109.2 53.8 L 102.2 91.5 L 100.5 103.2 L 97.6 103.4 L 99.8 91 Z" fill="#5c2b0a" stroke="none" />
          <line x1="103.2" y1="65" x2="100.2" y2="82" stroke="#451a03" stroke-width="1.4" />
          <!-- Heavy notched rusty steel hatchet blade (bold TTYD cel silhouette) -->
          <path d="M 101.2 54.5 L 109 53.8 C 113.5 53.4 117.2 51 120.5 47.8 C 121.6 51.5 121.2 54.8 120.4 57.5 L 117.8 58.8 L 120.2 61 C 119.8 63.4 119.2 65.5 118.4 67.4 L 116.5 68.4 L 118.2 70.2 C 117.6 71.8 117 73.2 116.2 74.4 C 112 71.6 108 68.8 103.5 67.8 L 99.6 66.8 Z" fill="#64748b" stroke-width="2.8" />
          <!-- Flat-cel oxidized rust band + bright sharpened edge bevel -->
          <path d="M 101.5 61.5 C 107.5 61 113 62.5 118 66.5 L 116.2 74.4 C 112 71.6 108 68.8 103.5 67.8 L 99.6 66.8 Z" fill="#b45309" stroke="none" />
          <path d="M 118 51.2 C 117.6 57.5 116.5 63.8 114.6 70.5" fill="none" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round" />
          <!-- Crisp cel rust spots -->
          <circle cx="109.5" cy="59.2" r="2.1" fill="#c2410c" stroke="none" />
          <circle cx="113.5" cy="64" r="1.7" fill="#ea580c" stroke="none" />
          <circle cx="106.5" cy="63.5" r="1.4" fill="#7c2d12" stroke="none" />
        </g>
      `,
    },
    {
      // CHILD OF rightArm: Chunky cartoon heavyweight thumb + 3 blocky TTYD knuckles wrapping OVER hatchet handle
      id: 'rightHandFront',
      parentId: 'rightArm',
      zIndex: 9,
      pivotX: 99,
      pivotY: 91,
      svgPaths: `
        <g data-part="grip-fingers-front" stroke="#140d14" stroke-linejoin="round">
          <!-- Chunky overlapping thumb -->
          <path d="M 93.8 86.2 C 93.8 83.8 100.2 83.6 103.8 85.4 C 105.4 86.2 105 88.8 102.6 89.2 C 99.2 89.6 93.8 89 93.8 86.2 Z" fill="#f8fafc" stroke-width="2.4" />
          <!-- 3 thick PMTTYD clenched glove knuckles over shaft -->
          <path d="M 95.2 88.8 C 95.2 87.2 103.8 87.2 106 88.8 C 107 89.6 106.8 91.6 105 91.8 L 96.4 91.6 C 95 91.5 94.8 90 95.2 88.8 Z" fill="#f8fafc" stroke-width="2.3" />
          <path d="M 94.6 91.5 C 94.6 90 103.6 90 105.8 91.5 C 106.6 92.3 106.3 94.2 104.5 94.4 L 95.8 94.2 C 94.4 94.1 94.3 92.6 94.6 91.5 Z" fill="#f8fafc" stroke-width="2.3" />
          <path d="M 94.2 94.2 C 94.2 92.8 102.4 92.8 104.4 94.2 C 105.2 95 104.8 96.8 103 97 L 95.4 96.8 C 94.2 96.6 94 95.3 94.2 94.2 Z" fill="#e2e8f0" stroke-width="2.3" />
          <line x1="101.2" y1="89.4" x2="101" y2="91.2" stroke="#140d14" stroke-width="1.6" />
          <line x1="100.8" y1="92" x2="100.6" y2="93.8" stroke="#140d14" stroke-width="1.6" />
        </g>
      `,
    },
    {
      // Heavyweight 3/4 Cartoon Head seated low into broad Glitz Pit shoulders (flat-cel white greasepaint + crisp cel shadow)
      id: 'head',
      zIndex: 10,
      pivotX: 60,
      pivotY: 52,
      svgPaths: `
        <g data-part="ears" stroke="#140d14" stroke-linejoin="round">
          <path d="M 34 35 C 26 33 24 41 28 46.5 C 30.5 49.5 34.5 48.5 36 45 Z" fill="#e2e8f0" />
          <path d="M 85.5 35 C 92.5 33.5 94.5 41 91 46 C 88.5 49 85 48 84 44.5 Z" fill="#fafaf8" />
        </g>
        <!-- Strong square-jawed heavyweight skull angled 3/4 right -->
        <path data-part="skull-jaw" d="M 34 34 C 34 19 45 13 61 13 C 76 13 86 20 86.5 35 C 87.5 42.5 88 48.5 84.5 55 C 80 63.5 71 66.8 59.5 66.8 C 47.5 66.8 39 62.5 35 54.5 C 32 48.5 33 41.5 34 34 Z" fill="#fafaf8" stroke="#140d14" stroke-linejoin="round" />
        <!-- Crisp flat-cel left cheek shadow band (authentic TTYD paper plane) -->
        <path d="M 35.5 34 C 35.5 23 43 16.5 52 15.2 C 44 19.5 41 28 41.5 42 C 42 52 46 60 55 64.8 C 45 64.5 39 60.5 36.2 53.5 C 33.8 48 34.8 41 35.5 34 Z" fill="#dcdce4" stroke="none" />
      `,
    },
    {
      // LOCKED NEUTRAL: 3/4 Option 1 paint (baked polygons, zero transform) + Option 5 wicked yellow/red eyes + Option 3 wide heavyweight toothed grin
      id: 'faceNeutral',
      zIndex: 11,
      pivotX: 60,
      pivotY: 52,
      svgPaths: `
        <g data-part="vj-option1-paint">
          <path d="M36.5 43 C35.5 22 44.5 15 54 18 C57 19 58 25 56 29 C53 28 51 23 47 24 C41 26 38.5 34 38.5 43 Z" fill="#140d14" />
          <path d="M84.5 43 C85.5 22 77 15 68 18 C65 19 64 25 66 29 C69 28 71 23 75 24 C81 26 83 34 83 43 Z" fill="#140d14" />
          <polygon points="46,26 51,28 49,31.5 44,29.5" fill="#140d14" />
          <polygon points="76,26 71,28 73,31.5 78,29.5" fill="#140d14" />
          <polygon points="44.2,41.8 48.6,41.2 49.5,47.3 45.1,47.9" fill="#140d14" />
          <polygon points="73.2,41.2 77.6,41.8 76.7,47.9 72.3,47.3" fill="#140d14" />
        </g>
        <g data-part="vj-option5-eyes">
          <polygon points="41.5,33 56.5,35.2 50.2,41.8 42.5,38.8" fill="#facc15" stroke="#140d14" stroke-width="2.3" stroke-linejoin="round" />
          <polygon points="80.5,33 66.2,35.2 72,41.8 79.5,38.8" fill="#facc15" stroke="#140d14" stroke-width="2.3" stroke-linejoin="round" />
          <circle cx="50" cy="37" r="2.2" fill="#dc2626" />
          <circle cx="72.8" cy="37" r="2.2" fill="#dc2626" />
          <circle cx="50.4" cy="37" r="1.05" fill="#140d14" />
          <circle cx="73.2" cy="37" r="1.05" fill="#140d14" />
        </g>
        <path data-part="nose-black-clown" d="M61.5 38.5 C65.2 40.5 66.2 45.2 61.5 46.2 C56.8 45.2 57.8 40.5 61.5 38.5 Z" fill="#140d14" />
        <circle cx="60.2" cy="41.8" r="1.1" fill="#ffffff" />
        <g data-part="vj-option3-smile-teeth">
          <path d="M37.5 46.8 Q46 53 61.5 50.8 Q76 53 84 46.8 C83 58.2 74 65.8 60.5 66.2 C47.5 65.8 38.5 58.2 37.5 46.8 Z" fill="#140d14" />
          <path d="M44.5 52.5 Q61 57.5 77 52.5 Q74.5 61 61 61.6 Q47.2 61 44.5 52.5 Z" fill="#ffffff" stroke="#140d14" stroke-width="1.9" stroke-linejoin="round" />
          <path d="M49.5 53.8 L49.5 60 M55 54.8 L55 61.1 M61 55.2 L61 61.6 M67 54.8 L67 61.1 M72.5 53.8 L72.5 60" stroke="#140d14" stroke-width="1.7" stroke-linecap="round" />
          <path d="M46.5 57 Q61 59.4 75 57" fill="none" stroke="#140d14" stroke-width="1.2" opacity="0.72" />
        </g>
      `,
    },
    {
      // LOCKED TALK: 3/4 Option 1 paint + Option 5 eyes + Option 3 upper grin + flat-cel lolling tongue
      id: 'faceTalk',
      zIndex: 11,
      pivotX: 60,
      pivotY: 52,
      svgPaths: `
        <g data-part="vj-option1-paint">
          <path d="M36.5 42 C35.5 21 44.5 14 54 17 C57 18 58 24 56 28 C53 27 51 22 47 23 C41 25 38.5 33 38.5 42 Z" fill="#140d14" />
          <path d="M84.5 42 C85.5 21 77 14 68 17 C65 18 64 24 66 28 C69 27 71 22 75 23 C81 25 83 33 83 42 Z" fill="#140d14" />
          <polygon points="46,25 51,27 49,30.5 44,28.5" fill="#140d14" />
          <polygon points="76,25 71,27 73,30.5 78,28.5" fill="#140d14" />
          <polygon points="44.2,41.3 48.6,40.7 49.4,46.5 45,47.1" fill="#140d14" />
          <polygon points="73.2,40.7 77.6,41.3 76.8,47.1 72.4,46.5" fill="#140d14" />
        </g>
        <g data-part="vj-option5-eyes">
          <polygon points="41.5,32.2 56.5,34.4 50.2,41 42.5,38" fill="#facc15" stroke="#140d14" stroke-width="2.3" stroke-linejoin="round" />
          <polygon points="80.5,32.2 66.2,34.4 72,41 79.5,38" fill="#facc15" stroke="#140d14" stroke-width="2.3" stroke-linejoin="round" />
          <circle cx="50" cy="36.2" r="2.2" fill="#dc2626" />
          <circle cx="72.8" cy="36.2" r="2.2" fill="#dc2626" />
          <circle cx="50.4" cy="36.2" r="1.05" fill="#140d14" />
          <circle cx="73.2" cy="36.2" r="1.05" fill="#140d14" />
        </g>
        <path data-part="nose-black-clown" d="M61.5 38 C65.2 40 66.2 44.7 61.5 45.7 C56.8 44.7 57.8 40 61.5 38 Z" fill="#140d14" />
        <g data-part="vj-option3-smile-teeth">
          <path d="M37.5 46.2 Q46 52.2 61.5 50.2 Q76 52.2 84 46.2 C83 58.6 74 66.2 60.5 66.6 C47.5 66.2 38.5 58.6 37.5 46.2 Z" fill="#140d14" />
          <path d="M44.5 51.5 Q61 54.8 77 51.5 L75 57.4 Q61 59.4 46.5 57.4 Z" fill="#ffffff" stroke="#140d14" stroke-width="1.7" stroke-linejoin="round" />
          <path d="M49.5 52.6 L49.5 57.2 M55 53.4 L55 58 M61 53.8 L61 58.4 M67 53.4 L67 58 M72.5 52.6 L72.5 57.2" stroke="#140d14" stroke-width="1.6" stroke-linecap="round" />
        </g>
        <g data-part="tongue-lolling">
          <path d="M52 57.8 C50.5 65.4 54.5 72.5 61 72.8 C67.5 72.5 71.5 65.4 70 57.8 Z" fill="#e11d48" stroke="#140d14" stroke-width="2.2" />
          <path d="M55 59.5 C54.5 64 56.5 68 59.5 69.5" fill="none" stroke="#fb7185" stroke-width="2" stroke-linecap="round" />
          <path d="M61 59.5 L61 68.5" stroke="#881337" stroke-width="1.6" stroke-linecap="round" />
        </g>
      `,
    },
    {
      // LOCKED ATTACK: Fierce Glitz Pit battle roar with blazing eyes & jagged chomp
      id: 'faceAttack',
      zIndex: 11,
      pivotX: 60,
      pivotY: 52,
      svgPaths: `
        <g data-part="vj-option1-paint">
          <path d="M36.5 41 C35.5 21 44.5 15 55 19 L57 31 C53 28 49 24 46 25 C41 27 38.5 34 38.5 41 Z" fill="#140d14" />
          <path d="M84.5 41 C85.5 21 77 15 67 19 L65 31 C69 28 73 24 76 25 C81 27 83 34 83 41 Z" fill="#140d14" />
          <polygon points="44.2,41.8 48.6,41.2 49.5,47.2 45.1,47.8" fill="#140d14" />
          <polygon points="73.2,41.2 77.6,41.8 76.7,47.8 72.3,47.2" fill="#140d14" />
        </g>
        <g data-part="vj-option5-eyes">
          <polygon points="41,33 56.8,36.8 49.8,41.8 42,38.2" fill="#facc15" stroke="#140d14" stroke-width="2.3" stroke-linejoin="round" />
          <polygon points="81,33 65.8,36.8 72.5,41.8 80,38.2" fill="#facc15" stroke="#140d14" stroke-width="2.3" stroke-linejoin="round" />
          <circle cx="50.2" cy="37.4" r="2.3" fill="#dc2626" />
          <circle cx="72.4" cy="37.4" r="2.3" fill="#dc2626" />
        </g>
        <path data-part="nose-black-clown" d="M61.5 38.4 C65.2 40.4 66.2 45 61.5 46 C56.8 45 57.8 40.4 61.5 38.4 Z" fill="#140d14" />
        <g data-part="wide-yell">
          <path d="M37 45.8 Q46 51.8 61.5 49.8 Q76 51.8 84.5 45.8 C83.5 59.2 74 66.8 60.5 67.2 C47.5 66.8 38 59.2 37 45.8 Z" fill="#140d14" />
          <path d="M44 51.2 L47.8 57 L52 52.2 L56.5 57 L61 52.2 L65.5 57 L70 52.2 L74 57 L77.5 51.2 Z" fill="#ffffff" stroke="#140d14" stroke-width="1.5" stroke-linejoin="round" />
          <path data-part="tongue-lolling" d="M52 58.2 C50.5 65.8 54.5 73 61.2 73.4 C68 72.8 71.5 65.8 70 58.2 Z" fill="#e11d48" stroke="#140d14" stroke-width="2.2" />
        </g>
      `,
    },
    {
      // LOCKED HURT: Option 1 paint + pinched >< eyes + clenched flat-cel teeth
      id: 'faceHurt',
      zIndex: 11,
      pivotX: 60,
      pivotY: 52,
      svgPaths: `
        <g data-part="vj-option1-paint">
          <path d="M36.5 42 C35.5 22 44.5 15 54 18 C57 19 58 25 56 29 C53 28 51 23 47 24 C41 26 38.5 34 38.5 42 Z" fill="#140d14" />
          <path d="M84.5 42 C85.5 22 77 15 68 18 C65 19 64 25 66 29 C69 28 71 23 75 24 C81 26 83 34 83 42 Z" fill="#140d14" />
          <polygon points="44.5,41.5 48.9,41.5 48.9,47.3 44.5,47.3" fill="#140d14" />
          <polygon points="73,41.5 77.4,41.5 77.4,47.3 73,47.3" fill="#140d14" />
        </g>
        <path d="M43 34 L53.5 38.2 L43 42.4 M79 34 L69 38.2 L79 42.4" fill="none" stroke="#140d14" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
        <path data-part="nose-black-clown" d="M61.5 38.5 C65.2 40.5 66.2 45.2 61.5 46.2 C56.8 45.2 57.8 40.5 61.5 38.5 Z" fill="#140d14" />
        <path d="M37.5 47.2 Q46 52.8 61.5 50.8 Q76 52.8 84 47.2 C83 58 74 65.6 60.5 66.2 C47.5 65.6 38.5 58 37.5 47.2 Z" fill="#140d14" />
        <path d="M45.5 54.4 L50.8 52.2 L56 55.2 L61 52.2 L66 55.2 L71.2 52.2 L76 54.4 L75 60 L46.5 60 Z" fill="#ffffff" stroke="#140d14" stroke-width="1.8" stroke-linejoin="round" />
      `,
    },
    {
      // Foreground chunky dreadlock crown framing 3/4 brow
      id: 'frontHair',
      zIndex: 12,
      pivotX: 60,
      pivotY: 18,
      svgPaths: `
        <g data-part="dreadlocks-front" stroke="#140d14" stroke-linejoin="round">
          <path d="M33.5 25 C32.5 12 43 6 54.5 9 C50 14 43.5 19.5 37 27.5 Z" fill="url(#rig-vj-dread)" />
          <path d="M46.5 11 C52 4.5 64 4 71 9.5 C65.5 13.8 58.5 15.8 51 15.8 Z" fill="url(#rig-vj-dread)" />
          <path d="M65.5 9.5 C76 6.5 87 13 88 26 C81.5 19.5 75.5 14.5 67.5 12.5 Z" fill="url(#rig-vj-dread)" />
          <path d="M52 10.2 Q60.5 8.2 67 11.2 M39.5 18 Q44 13.2 50 11.2 M73.5 11.5 Q79.5 14.5 83.5 19.5" fill="none" stroke="#9a5c34" stroke-width="1.7" stroke-linecap="round" />
        </g>
      `,
    },
  ],
};
