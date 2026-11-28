import type { PaperRigSpec } from '../../types/game';
import {
  CARNIVAL_OF_CARNAGE_FACE_NEUTRAL_SVG,
  CARNIVAL_OF_CARNAGE_FACE_TALK_SVG,
  CARNIVAL_OF_CARNAGE_HEAD_SVG,
  CARNIVAL_OF_CARNAGE_TORSO_SVG,
} from './carnivalOfCarnageVector';
import {
  RINGMASTER_FACE_NEUTRAL_SVG,
  RINGMASTER_FACE_TALK_SVG,
  RINGMASTER_HEAD_SVG,
  RINGMASTER_LEFT_ARM_SVG,
  RINGMASTER_RIGHT_ARM_SVG,
  RINGMASTER_TORSO_SVG,
} from './ringmasterVector';
import {
  RIDDLE_BOX_FACE_NEUTRAL_SVG,
  RIDDLE_BOX_FACE_TALK_SVG,
  RIDDLE_BOX_HEAD_SVG,
  RIDDLE_BOX_TORSO_SVG,
} from './riddleBoxVector';
import {
  GREAT_MILENKO_FACE_NEUTRAL_SVG,
  GREAT_MILENKO_FACE_TALK_SVG,
  GREAT_MILENKO_HEAD_SVG,
  GREAT_MILENKO_LEFT_ARM_SVG,
  GREAT_MILENKO_RIGHT_ARM_SVG,
  GREAT_MILENKO_TORSO_SVG,
} from './greatMilenkoVector';

// All 8 First Deck Joker's Card Star Spirit Modular Paper-Doll Rigs
// (Card #5 splits into dual Jake & Jack Jeckel; Card #6 splits into Shangri-La & Hell's Pit)

export const SPIRIT_RIGS: PaperRigSpec[] = [
  // 1. CARNIVAL OF CARNAGE (1992) — Authentic Raw Vector Integration
  {
    id: 'spirit-carnival-of-carnage',
    label: 'Carnival of Carnage',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.5,
    stickerBorderWidth: 3.0,
    auraColor: '#f0027f',
    parts: [
      {
        // Authentic dual magenta/cyan chains + split ICP medallion plaque
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 96,
        svgPaths: CARNIVAL_OF_CARNAGE_TORSO_SVG,
      },
      {
        // Authentic split hot-magenta/electric-cyan jester head, bells & puffy curls
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 62,
        svgPaths: CARNIVAL_OF_CARNAGE_HEAD_SVG,
      },
      {
        // Authentic furrowed black brows, squinted eyes & fanged cyan grin
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 60,
        pivotY: 62,
        svgPaths: CARNIVAL_OF_CARNAGE_FACE_NEUTRAL_SVG,
      },
      {
        // Animated open-grin talking variant for DialogueBox
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 60,
        pivotY: 62,
        svgPaths: CARNIVAL_OF_CARNAGE_FACE_TALK_SVG,
      },
    ],
  },

  // 2. RINGMASTER (1994) — Authentic OG CD Raw Vector Integration
  {
    id: 'spirit-ringmaster',
    label: 'Ringmaster',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.5,
    stickerBorderWidth: 3.0,
    auraColor: '#a4874d',
    parts: [
      {
        // Solid black collar/neck bridge uniting the outstretched sleeves behind the chin
        id: 'torso',
        zIndex: 3,
        pivotX: 60,
        pivotY: 106,
        svgPaths: RINGMASTER_TORSO_SVG,
      },
      {
        // Authentic outstretched left clawed hand & sleeve (sways menacingly)
        id: 'leftArm',
        zIndex: 5,
        pivotX: 54,
        pivotY: 106,
        svgPaths: RINGMASTER_LEFT_ARM_SVG,
      },
      {
        // Authentic outstretched right clawed hand & sleeve (gestures when speaking)
        id: 'rightArm',
        zIndex: 5,
        pivotX: 66,
        pivotY: 106,
        svgPaths: RINGMASTER_RIGHT_ARM_SVG,
      },
      {
        // Authentic tall antique-gold top hat, brim, pointed ears, and razor chin
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 78,
        svgPaths: RINGMASTER_HEAD_SVG,
      },
      {
        // Authentic sinister gold eyes, hooked nose & fanged grin
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 60,
        pivotY: 78,
        svgPaths: RINGMASTER_FACE_NEUTRAL_SVG,
      },
      {
        // Animated laughing/chattering grin variant for DialogueBox
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 60,
        pivotY: 78,
        svgPaths: RINGMASTER_FACE_TALK_SVG,
      },
    ],
  },

  // 3. RIDDLE BOX (1995) — Authentic Full Art Raw Vector Integration
  {
    id: 'spirit-riddle-box',
    label: 'Riddle Box',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.5,
    stickerBorderWidth: 3.0,
    auraColor: '#8cd024',
    parts: [
      {
        // Authentic purple & neon-green jack-in-the-box with side crank and '?' mark
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 108,
        svgPaths: RIDDLE_BOX_TORSO_SVG,
      },
      {
        // Authentic springing jack-in-the-box clown head, slouchy green cap, purple hair & ruffled collar
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 92,
        svgPaths: RIDDLE_BOX_HEAD_SVG,
      },
      {
        // Authentic furrowed purple brows, pitch-black eyes, clown nose, fanged grin & forked tongue
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 60,
        pivotY: 92,
        svgPaths: RIDDLE_BOX_FACE_NEUTRAL_SVG,
      },
      {
        // Animated cackling grin & flicking forked tongue variant for DialogueBox
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 60,
        pivotY: 92,
        svgPaths: RIDDLE_BOX_FACE_TALK_SVG,
      },
    ],
  },

  // 4. THE GREAT MILENKO (1997) — Authentic Holographic 4-Foil Raw Vector Integration
  {
    id: 'spirit-great-milenko',
    label: 'The Great Milenko',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.5,
    stickerBorderWidth: 3.0,
    auraColor: '#ef4fc9',
    parts: [
      {
        // Detached floating head anchor (keeps white sticker halo cleanly around head & floating hands)
        id: 'torso',
        zIndex: 3,
        pivotX: 60,
        pivotY: 88,
        svgPaths: GREAT_MILENKO_TORSO_SVG,
      },
      {
        // Authentic star-studded silver turban, curled feather, gem, flowing hair & goatee
        id: 'head',
        zIndex: 5,
        pivotX: 58,
        pivotY: 66,
        svgPaths: GREAT_MILENKO_HEAD_SVG,
      },
      {
        // Free-floating left gloved hand with perched holographic bird
        id: 'leftArm',
        zIndex: 6,
        pivotX: 24,
        pivotY: 106,
        svgPaths: GREAT_MILENKO_LEFT_ARM_SVG,
      },
      {
        // Free-floating right gloved hand twirling holographic magic wand
        id: 'rightArm',
        zIndex: 6,
        pivotX: 92,
        pivotY: 104,
        svgPaths: GREAT_MILENKO_RIGHT_ARM_SVG,
      },
      {
        // Authentic X-eye, winking eye, curled mustache, nose ring & open laughing grin
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 58,
        pivotY: 66,
        svgPaths: GREAT_MILENKO_FACE_NEUTRAL_SVG,
      },
      {
        // Animated cackling grin & bouncing mustache variant for DialogueBox
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 58,
        pivotY: 66,
        svgPaths: GREAT_MILENKO_FACE_TALK_SVG,
      },
    ],
  },

  // 5A. JAKE JECKEL (1999 — Smiling Candle Brother + Warm Fireballs)
  {
    id: 'spirit-jeckel-jake',
    label: 'Jake Jeckel',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.5,
    stickerBorderWidth: 3.0,
    auraColor: '#f97316',
    parts: [
      {
        // Juggled warm fireballs arcing overhead
        id: 'backProp',
        zIndex: 1,
        pivotX: 60,
        pivotY: 52,
        svgPaths: `
          <circle cx="18" cy="46" r="8" fill="#fb923c" stroke="#09090b" stroke-width="2.2" />
          <circle cx="18" cy="45" r="4" fill="#fef08a" />
          <circle cx="60" cy="14" r="8.5" fill="#f97316" stroke="#09090b" stroke-width="2.2" />
          <circle cx="60" cy="13" r="4" fill="#fef08a" />
          <circle cx="102" cy="46" r="8" fill="#fb923c" stroke="#09090b" stroke-width="2.2" />
          <circle cx="102" cy="45" r="4" fill="#fef08a" />
        `,
      },
      {
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 96,
        svgPaths: `
          <path d="M38 80 L82 80 L76 120 L60 126 L44 120 Z" fill="#18181b" stroke="#09090b" />
          <path d="M52 80 L60 98 L68 80 Z" fill="#f97316" stroke="#09090b" stroke-width="2" />
        `,
      },
      {
        id: 'leftArm',
        zIndex: 5,
        pivotX: 38,
        pivotY: 84,
        svgPaths: `<path d="M38 82 L20 68 L26 62 L42 75 Z" fill="#27272a" stroke="#09090b" />`,
      },
      {
        id: 'rightArm',
        zIndex: 5,
        pivotX: 82,
        pivotY: 84,
        svgPaths: `<path d="M82 82 L100 68 L94 62 L78 75 Z" fill="#27272a" stroke="#09090b" />`,
      },
      {
        // Melted candle head + warm golden flame
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 58,
        svgPaths: `
          <path d="M60 22 Q70 32 66 42 Q60 46 54 42 Q50 32 60 22 Z" fill="#f97316" stroke="#09090b" />
          <path d="M60 29 Q64 35 62 40 Q60 42 58 40 Q56 35 60 29 Z" fill="#fef08a" />
          <rect x="42" y="42" width="36" height="38" rx="6" fill="#fef3c7" stroke="#09090b" />
          <path d="M42 46 Q47 54 52 46 Q57 52 62 46 Q67 55 72 46 L78 46" fill="#fde68a" stroke="#09090b" stroke-width="2" />
        `,
      },
      {
        // Smiling face (Jake = just/good brother)
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 60,
        pivotY: 58,
        svgPaths: `
          <circle cx="52" cy="59" r="3.4" fill="#09090b" />
          <circle cx="68" cy="59" r="3.4" fill="#09090b" />
          <circle cx="51" cy="58" r="1.2" fill="#fafaf9" />
          <circle cx="67" cy="58" r="1.2" fill="#fafaf9" />
          <path d="M49 68 Q60 76 71 68" stroke="#09090b" stroke-width="3" fill="none" stroke-linecap="round" />
        `,
      },
      {
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 60,
        pivotY: 58,
        svgPaths: `
          <circle cx="52" cy="59" r="3.4" fill="#09090b" />
          <circle cx="68" cy="59" r="3.4" fill="#09090b" />
          <ellipse cx="60" cy="70" rx="6.5" ry="4.5" fill="#ea580c" stroke="#09090b" stroke-width="2" />
        `,
      },
    ],
  },

  // 5B. JACK JECKEL (1999 — Scowling Candle Brother + Crimson Fireballs)
  {
    id: 'spirit-jeckel-jack',
    label: 'Jack Jeckel',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.5,
    stickerBorderWidth: 3.0,
    auraColor: '#ef4444',
    parts: [
      {
        // 3 crimson juggled fireballs
        id: 'backProp',
        zIndex: 1,
        pivotX: 60,
        pivotY: 52,
        svgPaths: `
          <circle cx="18" cy="50" r="8" fill="#dc2626" stroke="#09090b" stroke-width="2.2" />
          <circle cx="18" cy="49" r="3.8" fill="#fca5a5" />
          <circle cx="60" cy="14" r="8.5" fill="#b91c1c" stroke="#09090b" stroke-width="2.2" />
          <circle cx="60" cy="13" r="3.8" fill="#fb923c" />
          <circle cx="102" cy="50" r="8" fill="#dc2626" stroke="#09090b" stroke-width="2.2" />
          <circle cx="102" cy="49" r="3.8" fill="#fca5a5" />
        `,
      },
      {
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 96,
        svgPaths: `
          <path d="M38 80 L82 80 L76 120 L60 126 L44 120 Z" fill="#450a0a" stroke="#09090b" />
          <path d="M52 80 L60 98 L68 80 Z" fill="#dc2626" stroke="#09090b" stroke-width="2" />
        `,
      },
      {
        id: 'leftArm',
        zIndex: 5,
        pivotX: 38,
        pivotY: 84,
        svgPaths: `<path d="M38 82 L20 68 L26 62 L42 75 Z" fill="#7f1d1d" stroke="#09090b" />`,
      },
      {
        id: 'rightArm',
        zIndex: 5,
        pivotX: 82,
        pivotY: 84,
        svgPaths: `<path d="M82 82 L100 68 L94 62 L78 75 Z" fill="#7f1d1d" stroke="#09090b" />`,
      },
      {
        // Crimson flame candle head
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 58,
        svgPaths: `
          <path d="M60 20 Q71 32 66 42 Q60 46 54 42 Q49 32 60 20 Z" fill="#dc2626" stroke="#09090b" />
          <path d="M60 28 Q64 35 62 40 Q60 42 58 40 Q56 35 60 28 Z" fill="#fb923c" />
          <rect x="42" y="42" width="36" height="38" rx="6" fill="#f5f5f4" stroke="#09090b" />
          <path d="M42 46 Q48 55 53 46 Q59 53 64 46 Q70 55 78 46" fill="#fecaca" stroke="#09090b" stroke-width="2" />
        `,
      },
      {
        // Furrowed scowl (Jack = sinister brother)
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 60,
        pivotY: 58,
        svgPaths: `
          <line x1="46" y1="53" x2="57" y2="57" stroke="#09090b" stroke-width="3.2" stroke-linecap="round" />
          <line x1="74" y1="53" x2="63" y2="57" stroke="#09090b" stroke-width="3.2" stroke-linecap="round" />
          <circle cx="52" cy="60" r="2.8" fill="#dc2626" />
          <circle cx="68" cy="60" r="2.8" fill="#dc2626" />
          <path d="M49 72 Q60 65 71 72" stroke="#09090b" stroke-width="3" fill="none" stroke-linecap="round" />
        `,
      },
      {
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 60,
        pivotY: 58,
        svgPaths: `
          <line x1="46" y1="52" x2="57" y2="57" stroke="#09090b" stroke-width="3.2" stroke-linecap="round" />
          <line x1="74" y1="52" x2="63" y2="57" stroke="#09090b" stroke-width="3.2" stroke-linecap="round" />
          <circle cx="52" cy="60" r="3" fill="#ef4444" />
          <circle cx="68" cy="60" r="3" fill="#ef4444" />
          <path d="M50 71 Q60 64 70 71 L67 75 Q60 72 53 75 Z" fill="#09090b" />
        `,
      },
    ],
  },

  // 6. THE WRAITH: SHANGRI-LA (2002 — Light Aspect)
  {
    id: 'spirit-wraith-shangri-la',
    label: 'The Wraith: Shangri-La',
    category: 'spirit',
    viewBox: '0 0 120 140',
    strokeWidth: 3.5,
    stickerBorderWidth: 3.0,
    auraColor: '#38bdf8',
    parts: [
      {
        // Celestial radiant halo
        id: 'backProp',
        zIndex: 1,
        pivotX: 60,
        pivotY: 50,
        svgPaths: `
          <circle cx="60" cy="48" r="36" fill="#38bdf8" opacity="0.22" stroke="#fde047" stroke-width="2.5" />
          <circle cx="60" cy="48" r="44" fill="none" stroke="#bae6fd" stroke-width="1.5" stroke-dasharray="5 6" />
        `,
      },
      {
        // Flowing celestial blue/indigo shroud
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 90,
        svgPaths: `
          <path d="M32 66 L88 66 L96 120 Q78 112 60 128 Q42 112 24 120 Z" fill="#1d4ed8" stroke="#09090b" stroke-linejoin="round" />
          <path d="M46 68 L60 122 L74 68 Z" fill="#38bdf8" opacity="0.4" />
        `,
      },
      {
        id: 'leftArm',
        zIndex: 5,
        pivotX: 36,
        pivotY: 78,
        svgPaths: `<path d="M36 74 L18 86 L24 94 L40 84 Z" fill="#1e40af" stroke="#09090b" />`,
      },
      {
        // Outstretched welcoming hand in golden light
        id: 'rightArm',
        zIndex: 6,
        pivotX: 84,
        pivotY: 78,
        svgPaths: `
          <path d="M84 74 L104 68 L102 79 L84 85 Z" fill="#2563eb" stroke="#09090b" />
          <circle cx="105" cy="72" r="7" fill="#fef08a" stroke="#09090b" />
        `,
      },
      {
        // Deep shadowed blue cowl
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <path d="M32 62 Q30 16 60 14 Q90 16 88 62 Q72 68 60 68 Q48 68 32 62 Z" fill="#1e3a8a" stroke="#09090b" />
          <ellipse cx="60" cy="46" rx="18" ry="18" fill="#09090b" stroke="#38bdf8" stroke-width="2" />
        `,
      },
      {
        // Glowing golden eyes inside shadow
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <ellipse cx="52" cy="45" rx="4.2" ry="3.2" fill="#fde047" />
          <ellipse cx="68" cy="45" rx="4.2" ry="3.2" fill="#fde047" />
        `,
      },
      {
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <ellipse cx="52" cy="44" rx="5.2" ry="4.2" fill="#fef08a" />
          <ellipse cx="68" cy="44" rx="5.2" ry="4.2" fill="#fef08a" />
          <path d="M54 55 Q60 58 66 55" stroke="#fde047" stroke-width="2" fill="none" />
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
    strokeWidth: 3.5,
    stickerBorderWidth: 3.0,
    auraColor: '#b91c1c',
    parts: [
      {
        // Rising pit flames behind shroud
        id: 'backProp',
        zIndex: 1,
        pivotX: 60,
        pivotY: 96,
        svgPaths: `
          <path d="M22 126 Q26 96 36 112 Q44 86 60 106 Q76 86 84 112 Q94 96 98 126 Z" fill="#ea580c" opacity="0.55" stroke="#09090b" stroke-width="2" />
        `,
      },
      {
        // Tattered crimson-black shroud
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 92,
        svgPaths: `
          <path d="M30 66 L90 66 L96 122 L82 110 L72 128 L60 112 L48 128 L38 110 L24 122 Z" fill="#1c080a" stroke="#09090b" stroke-linejoin="round" />
          <path d="M44 68 L60 110 L76 68 Z" fill="#991b1b" opacity="0.65" />
        `,
      },
      {
        id: 'leftArm',
        zIndex: 5,
        pivotX: 35,
        pivotY: 78,
        svgPaths: `<path d="M35 74 L14 84 L20 94 L38 85 Z" fill="#7f1d1d" stroke="#09090b" />`,
      },
      {
        id: 'rightArm',
        zIndex: 5,
        pivotX: 85,
        pivotY: 78,
        svgPaths: `<path d="M85 74 L106 84 L100 94 L82 85 Z" fill="#7f1d1d" stroke="#09090b" />`,
      },
      {
        // Tattered cowl pierced by jagged crimson horns
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <path d="M40 30 L24 8 L46 20 Z" fill="#b91c1c" stroke="#09090b" stroke-linejoin="round" />
          <path d="M80 30 L96 8 L74 20 Z" fill="#b91c1c" stroke="#09090b" stroke-linejoin="round" />
          <path d="M31 62 Q30 18 60 16 Q90 18 89 62 L76 69 L60 66 L44 69 Z" fill="#450a0a" stroke="#09090b" />
          <ellipse cx="60" cy="47" rx="18" ry="18" fill="#09090b" stroke="#b91c1c" stroke-width="2" />
        `,
      },
      {
        // Glowing ember eyes
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <polygon points="46,43 56,47 48,50" fill="#fb923c" />
          <polygon points="74,43 64,47 72,50" fill="#fb923c" />
        `,
      },
      {
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <polygon points="45,42 57,47 48,51" fill="#fde047" />
          <polygon points="75,42 63,47 72,51" fill="#fde047" />
          <path d="M51 56 L55 53 L60 57 L65 53 L69 56" stroke="#ef4444" stroke-width="2.2" fill="none" />
        `,
      },
    ],
  },
];
