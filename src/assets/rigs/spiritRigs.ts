import type { PaperRigSpec } from '../../types/game';
import {
  buildFaithfulCocParts,
  buildFaithfulJackParts,
  buildFaithfulJakeParts,
  buildFaithfulMilenkoParts,
  buildFaithfulRiddleBoxParts,
  buildFaithfulRingmasterParts,
} from './faithfulVectorRestyler';

// All 8 First Deck Joker's Card Star Spirit Modular Paper-Doll Rigs
// (Card #5 splits into dual Jake & Jack Jeckel; Card #6 splits into Shangri-La & Hell's Pit)

export const SPIRIT_RIGS: PaperRigSpec[] = [
  // 1. CARNIVAL OF CARNAGE (1992) — TTYD Airbrush Faithful Raw Vector Integration
  {
    id: 'spirit-carnival-of-carnage',
    label: 'Carnival of Carnage',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.5,
    stickerBorderWidth: 3.0,
    auraColor: '#f0027f',
    parts: buildFaithfulCocParts(),
  },

  // 2. RINGMASTER (1994) — TTYD Airbrush Faithful OG CD Raw Vector Integration
  {
    id: 'spirit-ringmaster',
    label: 'Ringmaster',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.5,
    stickerBorderWidth: 3.0,
    auraColor: '#a4874d',
    parts: buildFaithfulRingmasterParts(),
  },

  // 3. RIDDLE BOX (1995) — TTYD Airbrush Faithful Full Art Raw Vector Integration
  {
    id: 'spirit-riddle-box',
    label: 'Riddle Box',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.5,
    stickerBorderWidth: 3.0,
    auraColor: '#8cd024',
    parts: buildFaithfulRiddleBoxParts(),
  },

  // 4. THE GREAT MILENKO (1997) — TTYD Airbrush Faithful + Holographic 4-Foil Raw Vector Integration
  {
    id: 'spirit-great-milenko',
    label: 'The Great Milenko',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.5,
    stickerBorderWidth: 3.0,
    auraColor: '#ef4fc9',
    parts: buildFaithfulMilenkoParts(),
  },

  // 5A. JAKE JECKEL (1999) — TTYD Airbrush Faithful Raw Vector Integration
  {
    id: 'spirit-jeckel-jake',
    label: 'Jake Jeckel',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.5,
    stickerBorderWidth: 3.0,
    auraColor: '#f97316',
    parts: buildFaithfulJakeParts(),
  },

  // 5B. JACK JECKEL (1999) — TTYD Airbrush Faithful Raw Vector Integration
  {
    id: 'spirit-jeckel-jack',
    label: 'Jack Jeckel',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.5,
    stickerBorderWidth: 3.0,
    auraColor: '#ef4444',
    parts: buildFaithfulJackParts(),
  },

  // 6. THE WRAITH: SHANGRI-LA (2002 — Light Aspect)
  {
    id: 'spirit-wraith-shangri-la',
    label: 'The Wraith: Shangri-La',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.3,
    stickerBorderWidth: 3.0,
    auraColor: '#38bdf8',
    parts: [
      {
        // Crisp solid celestial star halo rays (clean white die-cut sticker outline, zero blobbing)
        id: 'backProp',
        zIndex: 1,
        pivotX: 60,
        pivotY: 46,
        svgPaths: `
          <defs>
            <linearGradient id="rig-shangrila-robe" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#38bdf8" />
              <stop offset="52%" stop-color="#1d4ed8" />
              <stop offset="100%" stop-color="#172554" />
            </linearGradient>
            <linearGradient id="rig-shangrila-cowl" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#2563eb" />
              <stop offset="60%" stop-color="#1e3a8a" />
              <stop offset="100%" stop-color="#0f172a" />
            </linearGradient>
            <linearGradient id="rig-shangrila-gold" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fef9c3" />
              <stop offset="55%" stop-color="#facc15" />
              <stop offset="100%" stop-color="#ca8a04" />
            </linearGradient>
          </defs>
          <g data-twinkle="true">
            <polygon points="60,4 65,20 82,12 72,27 92,29 76,38 92,48 74,49 78,60 60,52 42,60 46,49 28,48 44,38 28,29 48,27 38,12 55,20" fill="url(#rig-shangrila-gold)" stroke="#140a1d" stroke-width="2.2" stroke-linejoin="round" />
          </g>
        `,
      },
      {
        // Flowing celestial blue/indigo shroud with luminous stole
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 90,
        svgPaths: `
          <path d="M31 66 L89 66 L96 121 Q78 112 60 129 Q42 112 24 121 Z" fill="url(#rig-shangrila-robe)" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M46 67 L60 123 L74 67 Z" fill="#7dd3fc" stroke="#140a1d" stroke-width="2" stroke-linejoin="round" />
          <path d="M54 67 L60 108 L66 67 Z" fill="#fef08a" opacity="0.85" />
        `,
      },
      {
        id: 'leftArm',
        zIndex: 5,
        pivotX: 36,
        pivotY: 78,
        svgPaths: `
          <path d="M36 74 L17 86 L23.5 95 L40 84 Z" fill="url(#rig-shangrila-cowl)" stroke="#140a1d" stroke-linejoin="round" />
          <circle cx="19" cy="91" r="5.2" fill="#e0f2fe" stroke="#140a1d" stroke-width="2.4" />
        `,
      },
      {
        // Outstretched welcoming hand bathed in golden Shangri-La light
        id: 'rightArm',
        zIndex: 6,
        pivotX: 84,
        pivotY: 78,
        svgPaths: `
          <path d="M84 74 L103 67 L101 79 L84 85 Z" fill="url(#rig-shangrila-robe)" stroke="#140a1d" stroke-linejoin="round" />
          <circle cx="105" cy="72" r="7.2" fill="url(#rig-shangrila-gold)" stroke="#140a1d" stroke-width="2.6" />
          <circle cx="103.5" cy="70" r="2.2" fill="#ffffff" />
        `,
      },
      {
        // Deep shadowed blue cowl with gold trim
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <path d="M31 62 Q29 15 60 13 Q91 15 89 62 Q72 69 60 69 Q48 69 31 62 Z" fill="url(#rig-shangrila-cowl)" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M38 59 Q37 24 60 22 Q83 24 82 59 Q70 64 60 64 Q50 64 38 59 Z" fill="#090714" stroke="#7dd3fc" stroke-width="2.2" />
        `,
      },
      {
        // Glowing golden eyes inside deep shadow
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <ellipse cx="52" cy="45" rx="4.4" ry="3.4" fill="#fde047" />
          <ellipse cx="68" cy="45" rx="4.4" ry="3.4" fill="#fde047" />
          <circle cx="51" cy="44" r="1.3" fill="#ffffff" />
          <circle cx="67" cy="44" r="1.3" fill="#ffffff" />
        `,
      },
      {
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <path d="M47.5 45 Q52 40.5 56.5 45" stroke="#fef08a" stroke-width="3" fill="none" stroke-linecap="round" />
          <path d="M63.5 45 Q68 40.5 72.5 45" stroke="#fef08a" stroke-width="3" fill="none" stroke-linecap="round" />
          <path d="M53.5 54 Q60 59.5 66.5 54" stroke="#fde047" stroke-width="2.4" fill="none" stroke-linecap="round" />
        `,
      },
    ],
  },

  // 7. THE WRAITH: HELL'S PIT (2004 — Dark Aspect)
  {
    id: 'spirit-wraith-hells-pit',
    label: "The Wraith: Hell's Pit",
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.3,
    stickerBorderWidth: 3.0,
    auraColor: '#b91c1c',
    parts: [
      {
        // Crisp solid rising pit flames behind tattered shroud (no translucent halo-blob)
        id: 'backProp',
        zIndex: 1,
        pivotX: 60,
        pivotY: 96,
        svgPaths: `
          <defs>
            <linearGradient id="rig-hellspit-flame" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stop-color="#991b1b" />
              <stop offset="55%" stop-color="#ea580c" />
              <stop offset="100%" stop-color="#fde047" />
            </linearGradient>
            <linearGradient id="rig-hellspit-shroud" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#450a0a" />
              <stop offset="55%" stop-color="#1c080a" />
              <stop offset="100%" stop-color="#090305" />
            </linearGradient>
            <linearGradient id="rig-hellspit-horn" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stop-color="#7f1d1d" />
              <stop offset="60%" stop-color="#dc2626" />
              <stop offset="100%" stop-color="#fca5a5" />
            </linearGradient>
          </defs>
          <g data-twinkle="true">
            <path d="M20 124 Q22 92 34 108 Q42 82 60 100 Q78 82 86 108 Q98 92 100 124 Z" fill="url(#rig-hellspit-flame)" stroke="#140a1d" stroke-width="2.4" stroke-linejoin="round" />
          </g>
        `,
      },
      {
        // Tattered charred crimson-black shroud with ember core
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 92,
        svgPaths: `
          <path d="M29 66 L91 66 L96 123 L82 110 L72 129 L60 112 L48 129 L38 110 L24 123 Z" fill="url(#rig-hellspit-shroud)" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M44 67 L60 110 L76 67 Z" fill="#b91c1c" stroke="#140a1d" stroke-width="2" stroke-linejoin="round" />
          <path d="M53 67 L60 96 L67 67 Z" fill="#f97316" opacity="0.85" />
        `,
      },
      {
        id: 'leftArm',
        zIndex: 5,
        pivotX: 35,
        pivotY: 78,
        svgPaths: `
          <path d="M35 74 L14 84 L20 94.5 L38 85 Z" fill="#7f1d1d" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M14 84 L8 88 L15 90 L11 95 L20 94.5 Z" fill="#1c080a" stroke="#140a1d" stroke-width="2.2" stroke-linejoin="round" />
        `,
      },
      {
        id: 'rightArm',
        zIndex: 5,
        pivotX: 85,
        pivotY: 78,
        svgPaths: `
          <path d="M85 74 L106 84 L100 94.5 L82 85 Z" fill="#7f1d1d" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M106 84 L112 88 L105 90 L109 95 L100 94.5 Z" fill="#1c080a" stroke="#140a1d" stroke-width="2.2" stroke-linejoin="round" />
        `,
      },
      {
        // Tattered cowl pierced by curved shaded crimson horns
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <path d="M40 31 Q28 20 22 7 Q38 14 48 22 Z" fill="url(#rig-hellspit-horn)" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M80 31 Q92 20 98 7 Q82 14 72 22 Z" fill="url(#rig-hellspit-horn)" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M30 62 Q29 17 60 15 Q91 17 90 62 L76 70 L60 66.5 L44 70 Z" fill="url(#rig-hellspit-shroud)" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M38 59 Q38 25 60 24 Q82 25 82 59 L70 64 L60 61.5 L50 64 Z" fill="#090305" stroke="#dc2626" stroke-width="2.2" />
        `,
      },
      {
        // Fierce glowing ember eyes
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <polygon points="45,42 56.5,47 47.5,50.5" fill="#fb923c" />
          <polygon points="75,42 63.5,47 72.5,50.5" fill="#fb923c" />
          <circle cx="51" cy="46.5" r="1.4" fill="#fef08a" />
          <circle cx="69" cy="46.5" r="1.4" fill="#fef08a" />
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
          <path d="M50 56.5 L54.5 53 L60 57.5 L65.5 53 L70 56.5" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        `,
      },
    ],
  },
];
