import type { PaperRigSpec } from '../../types/game';
import {
  buildFaithfulCocParts,
  buildFaithfulJackParts,
  buildFaithfulJakeParts,
  buildFaithfulMilenkoParts,
  buildFaithfulRiddleBoxParts,
  buildFaithfulRingmasterParts,
} from './faithfulVectorRestyler';

/**
 * All 8 First Deck Joker's Card Star Spirit Modular Paper-Doll Rigs
 * Authentic Paper Mario: TTYD flat-cel paper cutouts (stickerBorderWidth: 0, bold #140d14 ink,
 * crisp 2-tone flat-cel planes, and floating 50% 50% pivots).
 */
export const SPIRIT_RIGS: PaperRigSpec[] = [
  // 1. CARNIVAL OF CARNAGE (1992) — Anchored on Doopliss (#343080) & Vivian (#343078)
  {
    id: 'spirit-carnival-of-carnage',
    label: 'Carnival of Carnage',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.2,
    stickerBorderWidth: 0,
    auraColor: '#f0027f',
    parts: buildFaithfulCocParts(),
  },

  // 2. RINGMASTER (1994) — Anchored on Grodus (#345783) & Beldam (#335329)
  {
    id: 'spirit-ringmaster',
    label: 'Ringmaster',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.2,
    stickerBorderWidth: 0,
    auraColor: '#a4874d',
    parts: buildFaithfulRingmasterParts(),
  },

  // 3. RIDDLE BOX (1995) — Anchored on Bobbery (#343254) & Cortez (#343257)
  {
    id: 'spirit-riddle-box',
    label: 'Riddle Box',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.2,
    stickerBorderWidth: 0,
    auraColor: '#8cd024',
    parts: buildFaithfulRiddleBoxParts(),
  },

  // 4. THE GREAT MILENKO (1997) — Anchored on Magikoopa (#326454) & Shadow Queen (#347284)
  {
    id: 'spirit-great-milenko',
    label: 'The Great Milenko',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.2,
    stickerBorderWidth: 0,
    auraColor: '#ef4fc9',
    parts: buildFaithfulMilenkoParts(),
  },

  // 5A. JAKE JECKEL (1999) — Anchored on Atomic Boo (#320329) & Vivian (#343078)
  {
    id: 'spirit-jeckel-jake',
    label: 'Jake Jeckel',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.2,
    stickerBorderWidth: 0,
    auraColor: '#f97316',
    parts: buildFaithfulJakeParts(),
  },

  // 5B. JACK JECKEL (1999) — Anchored on Atomic Boo (#320329) & Vivian (#343078)
  {
    id: 'spirit-jeckel-jack',
    label: 'Jack Jeckel',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.2,
    stickerBorderWidth: 0,
    auraColor: '#ef4444',
    parts: buildFaithfulJackParts(),
  },

  // 6. THE WRAITH: SHANGRI-LA (2002) — Anchored on Shadow Queen (#347284) & Vivian (#343078)
  {
    id: 'spirit-wraith-shangri-la',
    label: 'The Wraith: Shangri-La',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.1,
    stickerBorderWidth: 0,
    auraColor: '#38bdf8',
    parts: [
      {
        // Crisp solid golden starburst halo (zero translucent circle blobs)
        id: 'backProp',
        zIndex: 1,
        pivotX: 60,
        pivotY: 46,
        svgPaths: `
          <defs>
            <linearGradient id="rig-shangrila-robe" x1="0" y1="0" x2="1" y2="0.15">
              <stop offset="0%" stop-color="#2563eb" />
              <stop offset="68%" stop-color="#2563eb" />
              <stop offset="68.1%" stop-color="#172554" />
              <stop offset="100%" stop-color="#172554" />
            </linearGradient>
            <linearGradient id="rig-shangrila-cowl" x1="0" y1="0" x2="1" y2="0.15">
              <stop offset="0%" stop-color="#1d4ed8" />
              <stop offset="66%" stop-color="#1d4ed8" />
              <stop offset="66.1%" stop-color="#0f172a" />
              <stop offset="100%" stop-color="#0f172a" />
            </linearGradient>
            <linearGradient id="rig-shangrila-gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fef08a" />
              <stop offset="56%" stop-color="#facc15" />
              <stop offset="56.1%" stop-color="#ca8a04" />
              <stop offset="100%" stop-color="#ca8a04" />
            </linearGradient>
          </defs>
          <g data-twinkle="true">
            <polygon points="60,4 65,20 82,12 72,27 92,29 76,38 92,48 74,49 78,60 60,52 42,60 46,49 28,48 44,38 28,29 48,27 38,12 55,20" fill="url(#rig-shangrila-gold)" stroke="#140d14" stroke-width="2.4" stroke-linejoin="round" />
          </g>
        `,
      },
      {
        // Sweeping 3/4 celestial shroud with luminous stole
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 90,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M30 66 L90 66 L97 121 Q79 112 60 129 Q41 112 23 121 Z" fill="url(#rig-shangrila-robe)" />
            <path d="M46 67 L60 123 L74 67 Z" fill="#7dd3fc" stroke-width="2.2" />
            <path d="M54 67 L60 108 L66 67 Z" fill="#fef08a" stroke="none" />
          </g>
        `,
      },
      {
        id: 'leftArm',
        zIndex: 5,
        pivotX: 36,
        pivotY: 78,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M36 74 L16 86 L23 95.5 L40 84 Z" fill="url(#rig-shangrila-cowl)" />
            <path d="M16 86 C11 88 10.5 94 14 96.5 C17 98.5 22 97 23.5 93.5 Z" fill="#e0f2fe" stroke-width="2.5" />
          </g>
        `,
      },
      {
        // Outstretched welcoming hand bathed in golden Shangri-La light
        id: 'rightArm',
        zIndex: 6,
        pivotX: 84,
        pivotY: 78,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M84 74 L104 66 L101.5 79 L84 85 Z" fill="url(#rig-shangrila-robe)" />
            <circle cx="105.5" cy="71.5" r="7.4" fill="url(#rig-shangrila-gold)" stroke-width="2.7" />
            <circle cx="103.5" cy="69.5" r="2.2" fill="#ffffff" stroke="none" />
          </g>
        `,
      },
      {
        // Deep shadowed blue cowl with sky-gold trim
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M30 62 Q28 14 60 12 Q92 14 90 62 Q72 69 60 69 Q48 69 30 62 Z" fill="url(#rig-shangrila-cowl)" />
            <path d="M38 59 Q37 24 60 22 Q83 24 82 59 Q70 64 60 64 Q50 64 38 59 Z" fill="#0b0918" stroke="#7dd3fc" stroke-width="2.4" />
          </g>
        `,
      },
      {
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <ellipse cx="52" cy="45" rx="4.4" ry="3.4" fill="#fde047" />
          <ellipse cx="68" cy="45" rx="4.4" ry="3.4" fill="#fde047" />
          <circle cx="51" cy="44" r="1.4" fill="#ffffff" />
          <circle cx="67" cy="44" r="1.4" fill="#ffffff" />
        `,
      },
      {
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <path d="M47.5 45 Q52 40.5 56.5 45" stroke="#fef08a" stroke-width="3.2" fill="none" stroke-linecap="round" />
          <path d="M63.5 45 Q68 40.5 72.5 45" stroke="#fef08a" stroke-width="3.2" fill="none" stroke-linecap="round" />
          <path d="M53.5 54 Q60 59.5 66.5 54" stroke="#fde047" stroke-width="2.6" fill="none" stroke-linecap="round" />
        `,
      },
      {
        id: 'faceAttack',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <polygon points="46,43 57,46 49,49.5" fill="#ffffff" />
          <polygon points="74,43 63,46 71,49.5" fill="#ffffff" />
          <polygon points="60,51 64,55 60,59 56,55" fill="#fde047" />
        `,
      },
      {
        id: 'faceHurt',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <path d="M47 42 L54 46 L47 50 M73 42 L66 46 L73 50" fill="none" stroke="#fde047" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
        `,
      },
    ],
  },

  // 7. THE WRAITH: HELL'S PIT (2004) — Anchored on Shadow Queen (#347284) & Cortez (#343257)
  {
    id: 'spirit-wraith-hells-pit',
    label: "The Wraith: Hell's Pit",
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.1,
    stickerBorderWidth: 0,
    auraColor: '#b91c1c',
    parts: [
      {
        // Crisp flat-cel rising pit flames (zero translucent circle blobs)
        id: 'backProp',
        zIndex: 1,
        pivotX: 60,
        pivotY: 96,
        svgPaths: `
          <defs>
            <linearGradient id="rig-hellspit-flame" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stop-color="#b91c1c" />
              <stop offset="52%" stop-color="#ea580c" />
              <stop offset="52.1%" stop-color="#facc15" />
              <stop offset="100%" stop-color="#facc15" />
            </linearGradient>
            <linearGradient id="rig-hellspit-shroud" x1="0" y1="0" x2="1" y2="0.15">
              <stop offset="0%" stop-color="#3b0c12" />
              <stop offset="68%" stop-color="#3b0c12" />
              <stop offset="68.1%" stop-color="#14090d" />
              <stop offset="100%" stop-color="#14090d" />
            </linearGradient>
            <linearGradient id="rig-hellspit-horn" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stop-color="#991b1b" />
              <stop offset="60%" stop-color="#dc2626" />
              <stop offset="60.1%" stop-color="#f87171" />
              <stop offset="100%" stop-color="#f87171" />
            </linearGradient>
          </defs>
          <g data-twinkle="true">
            <path d="M19 124 Q21 91 34 107 Q42 81 60 99 Q78 81 86 107 Q99 91 101 124 Z" fill="url(#rig-hellspit-flame)" stroke="#140d14" stroke-width="2.6" stroke-linejoin="round" />
          </g>
        `,
      },
      {
        // Tattered flat-cel crimson-obsidian shroud with ember core
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 92,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M28 66 L92 66 L97 123 L82 110 L72 129 L60 112 L48 129 L38 110 L23 123 Z" fill="url(#rig-hellspit-shroud)" />
            <path d="M44 67 L60 110 L76 67 Z" fill="#b91c1c" stroke-width="2.2" />
            <path d="M53 67 L60 96 L67 67 Z" fill="#f97316" stroke="none" />
          </g>
        `,
      },
      {
        id: 'leftArm',
        zIndex: 5,
        pivotX: 35,
        pivotY: 78,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M35 74 L14 84 L20 94.5 L38 85 Z" fill="#7f1d1d" />
            <path d="M14 84 L7 88 L14.5 90 L10.5 95.5 L20 94.5 Z" fill="#180a0e" stroke-width="2.4" />
          </g>
        `,
      },
      {
        id: 'rightArm',
        zIndex: 5,
        pivotX: 85,
        pivotY: 78,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M85 74 L106 84 L100 94.5 L82 85 Z" fill="#7f1d1d" />
            <path d="M106 84 L113 88 L105.5 90 L109.5 95.5 L100 94.5 Z" fill="#180a0e" stroke-width="2.4" />
          </g>
        `,
      },
      {
        // Tattered cowl pierced by swept crimson horns
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M40 31 Q27 20 21 6 Q38 13 48 22 Z" fill="url(#rig-hellspit-horn)" />
            <path d="M80 31 Q93 20 99 6 Q82 13 72 22 Z" fill="url(#rig-hellspit-horn)" />
            <path d="M29 62 Q28 16 60 14 Q92 16 91 62 L76 70 L60 66.5 L44 70 Z" fill="url(#rig-hellspit-shroud)" />
            <path d="M38 59 Q38 25 60 24 Q82 25 82 59 L70 64 L60 61.5 L50 64 Z" fill="#0d0508" stroke="#dc2626" stroke-width="2.4" />
          </g>
        `,
      },
      {
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <polygon points="45,42 56.5,47 47.5,50.5" fill="#fb923c" />
          <polygon points="75,42 63.5,47 72.5,50.5" fill="#fb923c" />
          <circle cx="51" cy="46.5" r="1.5" fill="#fef08a" />
          <circle cx="69" cy="46.5" r="1.5" fill="#fef08a" />
        `,
      },
      {
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <polygon points="44.5,41 57,47 47.5,51" fill="#fde047" />
          <polygon points="75.5,41 63,47 72.5,51" fill="#fde047" />
          <path d="M50 56.5 L54.5 53 L60 57.5 L65.5 53 L70 56.5" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        `,
      },
      {
        id: 'faceAttack',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <polygon points="43,40 57.5,47 46.5,51.5" fill="#fef08a" />
          <polygon points="77,40 62.5,47 73.5,51.5" fill="#fef08a" />
          <path d="M48 56 L53 52 L58 57 L62 52 L67 57 L72 56 L68 62 L52 62 Z" fill="#f97316" />
        `,
      },
      {
        id: 'faceHurt',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <path d="M46 42 L54 46.5 L46 51 M74 42 L66 46.5 L74 51" fill="none" stroke="#fb923c" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
        `,
      },
    ],
  },
];
