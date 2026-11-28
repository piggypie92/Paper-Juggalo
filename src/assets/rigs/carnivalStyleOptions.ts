import type { PaperRigSpec } from '../../types/game';

export interface StylizedCardOption {
  id: string;
  optionNumber: 1 | 2 | 3 | 4 | 5;
  title: string;
  archetype: string;
  styleInspiration: string;
  highlights: string[];
  recommendedAnim: 'float' | 'idle' | 'walk';
  rig: PaperRigSpec;
}

/**
 * Five distinct Paper Mario: The Thousand-Year Door (TTYD) stylized interpretations
 * of Card #1 — Carnival of Carnage (1992).
 *
 * Every option applies authentic TTYD sprite craftsmanship observed in the reference sheets:
 * - Soft radial/linear airbrushed cel-shading gradients inside every modular piece
 * - Thick, consistent warm-dark ink outlines (#1b0f24) with crisp white die-cut sticker halo
 * - Articulated Paper-Doll limbs, expressive eyes, and animated talking face swaps
 * - Iconic Carnival of Carnage split Hot Magenta (#f0027f) / Electric Cyan (#00a0c6) & ICP chain DNA
 */
export const CARNIVAL_STYLE_OPTIONS: StylizedCardOption[] = [
  // =========================================================================
  // OPTION 1: TTYD STAR SPIRIT / SPECTRAL JESTER
  // Inspired by Lady Bow, Ghost T., and Madame Flurrie
  // =========================================================================
  {
    id: 'coc-style-1-spirit',
    optionNumber: 1,
    title: 'Spectral Jester Wisp',
    archetype: 'Floating Boo-Wisp Spirit',
    styleInspiration: 'Lady Bow · Ghost T. · Madame Flurrie',
    highlights: [
      'Plump pearl-shaded floating orb head with soft lavender rim lighting',
      'Curled glossy split magenta/cyan jester prongs & bouncy jingle bells',
      'Detached scalloped-cuff gloves & bobbing ICP medallion charm',
    ],
    recommendedAnim: 'float',
    rig: {
      id: 'spirit-carnival-of-carnage',
      label: 'Carnival of Carnage (Style 1)',
      category: 'spirit',
      viewBox: '0 0 120 140',
      strokeWidth: 3.2,
      stickerBorderWidth: 3.0,
      auraColor: '#f0027f',
      parts: [
        {
          // Floating tapered ghostly tail + chunky split ICP amulet
          id: 'torso',
          zIndex: 4,
          pivotX: 60,
          pivotY: 96,
          svgPaths: `
            <defs>
              <radialGradient id="coc1-face" cx="38%" cy="32%" r="68%">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="72%" stop-color="#f2ecfa" />
                <stop offset="100%" stop-color="#d2c3e6" />
              </radialGradient>
              <linearGradient id="coc1-mag" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ff5ab3" />
                <stop offset="55%" stop-color="#f0027f" />
                <stop offset="100%" stop-color="#9b0452" />
              </linearGradient>
              <linearGradient id="coc1-cyn" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#5be4ff" />
                <stop offset="55%" stop-color="#00a0c6" />
                <stop offset="100%" stop-color="#045d78" />
              </linearGradient>
              <radialGradient id="coc1-bell" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stop-color="#fff3b0" />
                <stop offset="65%" stop-color="#fbbf24" />
                <stop offset="100%" stop-color="#b45309" />
              </radialGradient>
            </defs>
            <!-- Soft swooping Lady Bow / Flurrie wisp tail -->
            <path d="M39 85 C39 109 49 124 66 126 C77 127 86 120 84 113 C82 108 75 112 72 107 C79 101 82 93 81 85 Z" fill="url(#coc1-face)" stroke="#1b0f24" stroke-width="3.2" stroke-linejoin="round" />
            <!-- Split ruffle jester collar -->
            <path d="M36 83 L47 95 L60 87 L48 80 Z" fill="url(#coc1-mag)" stroke="#1b0f24" stroke-width="2.6" stroke-linejoin="round" />
            <path d="M84 83 L73 95 L60 87 L72 80 Z" fill="url(#coc1-cyn)" stroke="#1b0f24" stroke-width="2.6" stroke-linejoin="round" />
            <!-- Bead chain + glossy split ICP emblem -->
            <path d="M46 89 Q60 104 74 89" fill="none" stroke="#1b0f24" stroke-width="5" stroke-linecap="round" />
            <path d="M46 89 Q60 104 74 89" fill="none" stroke="#e2e8f0" stroke-width="2.4" stroke-dasharray="3.5 3.5" stroke-linecap="round" />
            <rect x="44" y="98" width="32" height="17" rx="5" fill="url(#coc1-cyn)" stroke="#1b0f24" stroke-width="2.8" />
            <path d="M49 98 L60 98 L60 115 L49 115 Q44 115 44 110 L44 103 Q44 98 49 98 Z" fill="url(#coc1-mag)" stroke="none" />
            <rect x="44" y="98" width="32" height="17" rx="5" fill="none" stroke="#1b0f24" stroke-width="2.8" />
            <text x="60" y="110.5" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="900" font-size="11.5" fill="#ffffff" stroke="#1b0f24" stroke-width="2.6" paint-order="stroke fill">ICP</text>
          `,
        },
        {
          // Floating left gloved hand with cyan cuff
          id: 'leftArm',
          zIndex: 6,
          pivotX: 30,
          pivotY: 92,
          svgPaths: `
            <path d="M29 84 C20 82 14 89 16 96 C18 101 25 102 31 99 C35 97 37 92 34 87 Z" fill="url(#coc1-face)" stroke="#1b0f24" stroke-width="3" stroke-linejoin="round" />
            <path d="M18 92 Q21 90 23 93" fill="none" stroke="#1b0f24" stroke-width="2" stroke-linecap="round" />
            <ellipse cx="33" cy="91" rx="4.2" ry="6.5" fill="url(#coc1-mag)" stroke="#1b0f24" stroke-width="2.4" />
          `,
        },
        {
          // Floating right gloved hand with magenta cuff
          id: 'rightArm',
          zIndex: 6,
          pivotX: 90,
          pivotY: 92,
          svgPaths: `
            <path d="M91 84 C100 82 106 89 104 96 C102 101 95 102 89 99 C85 97 83 92 86 87 Z" fill="url(#coc1-face)" stroke="#1b0f24" stroke-width="3" stroke-linejoin="round" />
            <path d="M102 92 Q99 90 97 93" fill="none" stroke="#1b0f24" stroke-width="2" stroke-linecap="round" />
            <ellipse cx="87" cy="91" rx="4.2" ry="6.5" fill="url(#coc1-cyn)" stroke="#1b0f24" stroke-width="2.4" />
          `,
        },
        {
          // Plump TTYD orb clown head + glossy twin jester horns
          id: 'head',
          zIndex: 7,
          pivotX: 60,
          pivotY: 62,
          svgPaths: `
            <!-- Left Magenta Jester Horn -->
            <path d="M58 38 C46 14 18 12 16 32 C15 41 25 46 31 40 C34 36 33 30 39 32 C44 34 45 43 44 48 Z" fill="url(#coc1-mag)" stroke="#1b0f24" stroke-width="3.2" stroke-linejoin="round" />
            <path d="M24 27 Q35 20 47 28" fill="none" stroke="#ff9bd2" stroke-width="2.4" stroke-linecap="round" opacity="0.7" />
            <circle cx="17" cy="39" r="6" fill="url(#coc1-bell)" stroke="#1b0f24" stroke-width="2.6" />
            <!-- Right Cyan Jester Horn -->
            <path d="M62 38 C74 14 102 12 104 32 C105 41 95 46 89 40 C86 36 87 30 81 32 C76 34 75 43 76 48 Z" fill="url(#coc1-cyn)" stroke="#1b0f24" stroke-width="3.2" stroke-linejoin="round" />
            <path d="M96 27 Q85 20 73 28" fill="none" stroke="#aef4ff" stroke-width="2.4" stroke-linecap="round" opacity="0.7" />
            <circle cx="103" cy="39" r="6" fill="url(#coc1-bell)" stroke="#1b0f24" stroke-width="2.6" />
            <!-- Plump rounded face orb -->
            <ellipse cx="60" cy="64" rx="26" ry="24" fill="url(#coc1-face)" stroke="#1b0f24" stroke-width="3.2" />
            <!-- Split crown headband -->
            <path d="M36 51 Q48 42 60 46 Q49 36 37 44 Z" fill="url(#coc1-mag)" stroke="#1b0f24" stroke-width="2.6" stroke-linejoin="round" />
            <path d="M84 51 Q72 42 60 46 Q71 36 83 44 Z" fill="url(#coc1-cyn)" stroke="#1b0f24" stroke-width="2.6" stroke-linejoin="round" />
            <circle cx="60" cy="45" r="4.5" fill="url(#coc1-bell)" stroke="#1b0f24" stroke-width="2.4" />
          `,
        },
        {
          id: 'faceNeutral',
          zIndex: 8,
          pivotX: 60,
          pivotY: 62,
          svgPaths: `
            <!-- Painted diamond eye markings (magenta left, cyan right) -->
            <polygon points="48,50 54,61 48,70 42,61" fill="url(#coc1-mag)" stroke="#1b0f24" stroke-width="1.6" stroke-linejoin="round" />
            <polygon points="72,50 78,61 72,70 66,61" fill="url(#coc1-cyn)" stroke="#1b0f24" stroke-width="1.6" stroke-linejoin="round" />
            <!-- Expressive glossy TTYD eyes + mischievous brows -->
            <ellipse cx="48.5" cy="60.5" rx="3.4" ry="5.5" fill="#1b0f24" />
            <ellipse cx="71.5" cy="60.5" rx="3.4" ry="5.5" fill="#1b0f24" />
            <circle cx="47.4" cy="58.2" r="1.4" fill="#ffffff" />
            <circle cx="70.4" cy="58.2" r="1.4" fill="#ffffff" />
            <path d="M42 52.5 L54 55" stroke="#1b0f24" stroke-width="2.6" stroke-linecap="round" />
            <path d="M78 52.5 L66 55" stroke="#1b0f24" stroke-width="2.6" stroke-linecap="round" />
            <!-- Cheek blushes & bulbous clown nose -->
            <ellipse cx="40" cy="69" rx="3.8" ry="2.2" fill="#f0027f" opacity="0.35" />
            <ellipse cx="80" cy="69" rx="3.8" ry="2.2" fill="#00a0c6" opacity="0.35" />
            <ellipse cx="60" cy="66.5" rx="5.2" ry="4.1" fill="url(#coc1-mag)" stroke="#1b0f24" stroke-width="2.2" />
            <circle cx="58.3" cy="65.2" r="1.3" fill="#ffffff" opacity="0.85" />
            <!-- Mischievous TTYD curved grin -->
            <path d="M46 74 Q60 84 74 74 Q60 77 46 74 Z" fill="#1b0f24" stroke="#1b0f24" stroke-width="1.8" stroke-linejoin="round" />
            <path d="M54 77.5 Q60 82 66 77.5 Q60 79.5 54 77.5 Z" fill="#f43f5e" />
          `,
        },
        {
          id: 'faceTalk',
          zIndex: 8,
          pivotX: 60,
          pivotY: 62,
          svgPaths: `
            <polygon points="48,49 54,60 48,69 42,60" fill="url(#coc1-mag)" stroke="#1b0f24" stroke-width="1.6" stroke-linejoin="round" />
            <polygon points="72,49 78,60 72,69 66,60" fill="url(#coc1-cyn)" stroke="#1b0f24" stroke-width="1.6" stroke-linejoin="round" />
            <path d="M45 60 Q48.5 55 52 60" fill="none" stroke="#1b0f24" stroke-width="2.8" stroke-linecap="round" />
            <path d="M68 60 Q71.5 55 75 60" fill="none" stroke="#1b0f24" stroke-width="2.8" stroke-linecap="round" />
            <ellipse cx="60" cy="65.5" rx="5.2" ry="4.1" fill="url(#coc1-mag)" stroke="#1b0f24" stroke-width="2.2" />
            <circle cx="58.3" cy="64.2" r="1.3" fill="#ffffff" opacity="0.85" />
            <path d="M47 73 Q60 87 73 73 Q60 75 47 73 Z" fill="#1b0f24" stroke="#1b0f24" stroke-width="2" stroke-linejoin="round" />
            <ellipse cx="60" cy="79.5" rx="6.5" ry="3.2" fill="#f43f5e" />
          `,
        },
      ],
    },
  },

  // =========================================================================
  // OPTION 2: TTYD SHAMAN ROBED ORACLE
  // Inspired by Merlon, Merlee, Merluvlee, and Chet Rippo
  // =========================================================================
  {
    id: 'coc-style-2-shaman',
    optionNumber: 2,
    title: 'Dark Carnival Shaman',
    archetype: 'Hooded Mystic Oracle',
    styleInspiration: 'Merlon · Merlee · Merluvlee · Chet Rippo',
    highlights: [
      'Sweeping bell-shaped split magenta/cyan mystic cloak with stitched hem',
      'Deep shadowy hood cavity with glowing dual-color vertical pill eyes',
      'Oversized circular ICP chest brooch & stubby pointed carnival slippers',
    ],
    recommendedAnim: 'float',
    rig: {
      id: 'spirit-carnival-of-carnage',
      label: 'Carnival of Carnage (Style 2)',
      category: 'spirit',
      viewBox: '0 0 120 140',
      strokeWidth: 3.2,
      stickerBorderWidth: 3.0,
      auraColor: '#00a0c6',
      parts: [
        {
          // Pointed mystic slippers under robe
          id: 'leftLeg',
          zIndex: 2,
          pivotX: 46,
          pivotY: 118,
          svgPaths: `
            <path d="M49 116 L32 121 Q27 123 30 127 Q41 130 53 125 Z" fill="#9b0452" stroke="#1b0f24" stroke-width="3" stroke-linejoin="round" />
          `,
        },
        {
          id: 'rightLeg',
          zIndex: 2,
          pivotX: 74,
          pivotY: 118,
          svgPaths: `
            <path d="M71 116 L88 121 Q93 123 90 127 Q79 130 67 125 Z" fill="#045d78" stroke="#1b0f24" stroke-width="3" stroke-linejoin="round" />
          `,
        },
        {
          // Bell-shaped split shaman cloak + oversized ICP brooch
          id: 'torso',
          zIndex: 4,
          pivotX: 60,
          pivotY: 94,
          svgPaths: `
            <defs>
              <linearGradient id="coc2-robe-l" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ff49a8" />
                <stop offset="60%" stop-color="#d60070" />
                <stop offset="100%" stop-color="#7c0240" />
              </linearGradient>
              <linearGradient id="coc2-robe-r" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#43dcff" />
                <stop offset="60%" stop-color="#0095b8" />
                <stop offset="100%" stop-color="#034c63" />
              </linearGradient>
              <radialGradient id="coc2-hood-void" cx="50%" cy="62%" r="60%">
                <stop offset="0%" stop-color="#3a1c52" />
                <stop offset="65%" stop-color="#190b28" />
                <stop offset="100%" stop-color="#09040f" />
              </radialGradient>
              <linearGradient id="coc2-brooch" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fde68a" />
                <stop offset="55%" stop-color="#f59e0b" />
                <stop offset="100%" stop-color="#92400e" />
              </linearGradient>
            </defs>
            <!-- Left Magenta Cloak Panel -->
            <path d="M60 66 L36 70 Q28 98 24 118 Q42 124 60 122 Z" fill="url(#coc2-robe-l)" stroke="#1b0f24" stroke-width="3.2" stroke-linejoin="round" />
            <!-- Right Cyan Cloak Panel -->
            <path d="M60 66 L84 70 Q92 98 96 118 Q78 124 60 122 Z" fill="url(#coc2-robe-r)" stroke="#1b0f24" stroke-width="3.2" stroke-linejoin="round" />
            <!-- Cream scalloped robe trim -->
            <path d="M26 112 Q42 117 60 115 Q78 117 94 112" fill="none" stroke="#f8fafc" stroke-width="3.2" stroke-linecap="round" />
            <path d="M25 117 Q42 122 60 120 Q78 122 95 117" fill="none" stroke="#1b0f24" stroke-width="2" />
            <!-- Center seam & silver chain drape -->
            <path d="M40 75 Q60 89 80 75" fill="none" stroke="#cbd5e1" stroke-width="3.2" stroke-dasharray="4 3" stroke-linecap="round" />
            <!-- Oversized Merlon-style circular ICP chest brooch -->
            <circle cx="60" cy="87" r="14" fill="url(#coc2-brooch)" stroke="#1b0f24" stroke-width="3" />
            <circle cx="60" cy="87" r="10.2" fill="#180c24" stroke="#1b0f24" stroke-width="1.6" />
            <text x="60" y="90.8" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="900" font-size="10.5" fill="#ffffff">ICP</text>
          `,
        },
        {
          // Floating gloved shaman hands (Merlon style)
          id: 'leftArm',
          zIndex: 6,
          pivotX: 28,
          pivotY: 92,
          svgPaths: `
            <path d="M22 86 C14 85 12 95 18 100 C23 104 31 101 32 95 C33 90 28 86 22 86 Z" fill="#f8fafc" stroke="#1b0f24" stroke-width="3" stroke-linejoin="round" />
            <path d="M18 93 Q21 91 23 94" fill="none" stroke="#1b0f24" stroke-width="2" stroke-linecap="round" />
          `,
        },
        {
          id: 'rightArm',
          zIndex: 6,
          pivotX: 92,
          pivotY: 92,
          svgPaths: `
            <path d="M98 86 C106 85 108 95 102 100 C97 104 89 101 88 95 C87 90 92 86 98 86 Z" fill="#f8fafc" stroke="#1b0f24" stroke-width="3" stroke-linejoin="round" />
            <path d="M102 93 Q99 91 97 94" fill="none" stroke="#1b0f24" stroke-width="2" stroke-linecap="round" />
          `,
        },
        {
          // Deep shaman jester hood with twin draped horns
          id: 'head',
          zIndex: 7,
          pivotX: 60,
          pivotY: 54,
          svgPaths: `
            <!-- Twin jester hood ears -->
            <path d="M56 30 C41 11 16 14 14 35 C13 44 24 47 29 41 C33 35 37 36 42 42 Z" fill="url(#coc2-robe-l)" stroke="#1b0f24" stroke-width="3.2" stroke-linejoin="round" />
            <circle cx="15" cy="40" r="5.5" fill="url(#coc2-brooch)" stroke="#1b0f24" stroke-width="2.6" />
            <path d="M64 30 C79 11 104 14 106 35 C107 44 96 47 91 41 C87 35 83 36 78 42 Z" fill="url(#coc2-robe-r)" stroke="#1b0f24" stroke-width="3.2" stroke-linejoin="round" />
            <circle cx="105" cy="40" r="5.5" fill="url(#coc2-brooch)" stroke="#1b0f24" stroke-width="2.6" />
            <!-- Main hood dome -->
            <path d="M33 66 Q32 30 60 28 Q88 30 87 66 Q76 74 60 74 Q44 74 33 66 Z" fill="url(#coc2-robe-r)" stroke="#1b0f24" stroke-width="3.2" stroke-linejoin="round" />
            <path d="M33 66 Q32 30 60 28 L60 74 Q44 74 33 66 Z" fill="url(#coc2-robe-l)" stroke="none" />
            <path d="M33 66 Q32 30 60 28 Q88 30 87 66 Q76 74 60 74 Q44 74 33 66 Z" fill="none" stroke="#1b0f24" stroke-width="3.2" stroke-linejoin="round" />
            <!-- Deep mystical shadow face cavity -->
            <path d="M40 62 Q40 40 60 40 Q80 40 80 62 Q72 70 60 70 Q48 70 40 62 Z" fill="url(#coc2-hood-void)" stroke="#1b0f24" stroke-width="3" />
            <!-- Scalloped clown ruff collar below hood cavity -->
            <path d="M31 71 Q41 66 51 74 Q42 81 32 76 Z" fill="#f8fafc" stroke="#1b0f24" stroke-width="2.6" stroke-linejoin="round" />
            <path d="M89 71 Q79 66 69 74 Q78 81 88 76 Z" fill="#f8fafc" stroke="#1b0f24" stroke-width="2.6" stroke-linejoin="round" />
          `,
        },
        {
          // Glowing Merlon-style vertical pill eyes (split magenta & cyan!)
          id: 'faceNeutral',
          zIndex: 8,
          pivotX: 60,
          pivotY: 54,
          svgPaths: `
            <rect x="46.5" y="47.5" width="9.2" height="15.5" rx="4.6" fill="#ff49a8" opacity="0.28" />
            <rect x="64.3" y="47.5" width="9.2" height="15.5" rx="4.6" fill="#43dcff" opacity="0.28" />
            <rect x="48" y="49" width="6.2" height="12.5" rx="3.1" fill="#ff49a8" stroke="#1b0f24" stroke-width="1.6" />
            <rect x="65.8" y="49" width="6.2" height="12.5" rx="3.1" fill="#43dcff" stroke="#1b0f24" stroke-width="1.6" />
            <circle cx="50.5" cy="52" r="1.4" fill="#ffffff" />
            <circle cx="68.3" cy="52" r="1.4" fill="#ffffff" />
            <path d="M51 64.5 Q60 69.5 69 64.5" fill="none" stroke="#fde047" stroke-width="2.4" stroke-linecap="round" />
          `,
        },
        {
          id: 'faceTalk',
          zIndex: 8,
          pivotX: 60,
          pivotY: 54,
          svgPaths: `
            <path d="M47 55 Q51 49 55 55" fill="none" stroke="#ff49a8" stroke-width="3.2" stroke-linecap="round" />
            <path d="M65 55 Q69 49 73 55" fill="none" stroke="#43dcff" stroke-width="3.2" stroke-linecap="round" />
            <path d="M51.5 62.5 Q60 70.5 68.5 62.5 Q60 64.5 51.5 62.5 Z" fill="#fde047" stroke="#1b0f24" stroke-width="1.6" stroke-linejoin="round" />
          `,
        },
      ],
    },
  },

  // =========================================================================
  // OPTION 3: TTYD CHIBI MIDWAY PARTNER
  // Inspired by Mario, Koops, Goombella, and Dupree
  // =========================================================================
  {
    id: 'coc-style-3-partner',
    optionNumber: 3,
    title: 'Chibi Harlequin Partner',
    archetype: 'Playable TTYD Hero Style',
    styleInspiration: 'Mario · Koops · Goombella · Dupree',
    highlights: [
      'Chunky 1:1 TTYD hero proportions that match Juggalo Soul & Violent J',
      'Split magenta/cyan harlequin hoodie with glossy ICP chain & shoes',
      'Full walking legs & swinging arms ready for field or battle animations',
    ],
    recommendedAnim: 'walk',
    rig: {
      id: 'spirit-carnival-of-carnage',
      label: 'Carnival of Carnage (Style 3)',
      category: 'spirit',
      viewBox: '0 0 120 140',
      strokeWidth: 3.2,
      stickerBorderWidth: 3.0,
      auraColor: '#f0027f',
      parts: [
        {
          // Chunky TTYD rounded clown shoes
          id: 'leftLeg',
          zIndex: 2,
          pivotX: 48,
          pivotY: 112,
          svgPaths: `
            <path d="M36 114 C34 124 44 127 55 125 C58 124 58 116 54 112 Z" fill="url(#coc3-mag)" stroke="#1b0f24" stroke-width="3" stroke-linejoin="round" />
            <path d="M37 122 Q46 125 56 123" fill="none" stroke="#fafaf9" stroke-width="2.4" stroke-linecap="round" />
          `,
        },
        {
          id: 'rightLeg',
          zIndex: 2,
          pivotX: 72,
          pivotY: 112,
          svgPaths: `
            <path d="M66 112 C62 116 62 124 65 125 C76 127 86 124 84 114 Z" fill="url(#coc3-cyn)" stroke="#1b0f24" stroke-width="3" stroke-linejoin="round" />
            <path d="M64 123 Q74 125 83 122" fill="none" stroke="#fafaf9" stroke-width="2.4" stroke-linecap="round" />
          `,
        },
        {
          // Split harlequin hoodie torso + chunky chain + ICP badge
          id: 'torso',
          zIndex: 4,
          pivotX: 60,
          pivotY: 94,
          svgPaths: `
            <defs>
              <radialGradient id="coc3-skin" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="78%" stop-color="#f3f0f8" />
                <stop offset="100%" stop-color="#d4cce0" />
              </radialGradient>
              <linearGradient id="coc3-mag" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ff5eb5" />
                <stop offset="58%" stop-color="#f0027f" />
                <stop offset="100%" stop-color="#9e0355" />
              </linearGradient>
              <linearGradient id="coc3-cyn" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#5ae6ff" />
                <stop offset="58%" stop-color="#00a0c6" />
                <stop offset="100%" stop-color="#035e78" />
              </linearGradient>
              <linearGradient id="coc3-glove" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="100%" stop-color="#cbd5e1" />
              </linearGradient>
            </defs>
            <!-- Rounded Mario/Koops bean torso -->
            <rect x="37" y="76" width="46" height="40" rx="14" fill="url(#coc3-cyn)" stroke="#1b0f24" stroke-width="3.2" />
            <path d="M51 76 L60 76 L60 116 L51 116 Q37 116 37 102 L37 90 Q37 76 51 76 Z" fill="url(#coc3-mag)" stroke="none" />
            <rect x="37" y="76" width="46" height="40" rx="14" fill="none" stroke="#1b0f24" stroke-width="3.2" />
            <!-- Jester collar points -->
            <polygon points="39,77 48,89 57,80" fill="#ffffff" stroke="#1b0f24" stroke-width="2.4" stroke-linejoin="round" />
            <polygon points="81,77 72,89 63,80" fill="#ffffff" stroke="#1b0f24" stroke-width="2.4" stroke-linejoin="round" />
            <!-- Silver chain + ICP tag -->
            <path d="M46 82 Q60 95 74 82" fill="none" stroke="#1b0f24" stroke-width="4.5" stroke-linecap="round" />
            <path d="M46 82 Q60 95 74 82" fill="none" stroke="#e2e8f0" stroke-width="2.2" stroke-dasharray="3 3" stroke-linecap="round" />
            <rect x="46" y="92" width="28" height="15" rx="4" fill="#180c24" stroke="#fbbf24" stroke-width="2.2" />
            <text x="60" y="103" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="900" font-size="10.5" fill="#ffffff">ICP</text>
          `,
        },
        {
          id: 'leftArm',
          zIndex: 5,
          pivotX: 39,
          pivotY: 84,
          svgPaths: `
            <path d="M39 81 L24 91 L30 98 L41 90 Z" fill="url(#coc3-mag)" stroke="#1b0f24" stroke-width="2.8" stroke-linejoin="round" />
            <circle cx="24" cy="96" r="7" fill="url(#coc3-glove)" stroke="#1b0f24" stroke-width="2.8" />
          `,
        },
        {
          id: 'rightArm',
          zIndex: 5,
          pivotX: 81,
          pivotY: 84,
          svgPaths: `
            <path d="M81 81 L96 91 L90 98 L79 90 Z" fill="url(#coc3-cyn)" stroke="#1b0f24" stroke-width="2.8" stroke-linejoin="round" />
            <circle cx="96" cy="96" r="7" fill="url(#coc3-glove)" stroke="#1b0f24" stroke-width="2.8" />
          `,
        },
        {
          // Oversized chibi clown head + floppy jester hat
          id: 'head',
          zIndex: 7,
          pivotX: 60,
          pivotY: 56,
          svgPaths: `
            <path d="M58 34 C44 10 18 14 18 34 C18 42 29 44 35 37 C39 32 45 36 47 44 Z" fill="url(#coc3-mag)" stroke="#1b0f24" stroke-width="3.2" stroke-linejoin="round" />
            <circle cx="19" cy="39" r="5.2" fill="#fbbf24" stroke="#1b0f24" stroke-width="2.6" />
            <path d="M62 34 C76 10 102 14 102 34 C102 42 91 44 85 37 C81 32 75 36 73 44 Z" fill="url(#coc3-cyn)" stroke="#1b0f24" stroke-width="3.2" stroke-linejoin="round" />
            <circle cx="101" cy="39" r="5.2" fill="#fbbf24" stroke="#1b0f24" stroke-width="2.6" />
            <!-- Soft rounded chibi face -->
            <path d="M36 56 C36 38 46 33 60 33 C74 33 84 38 84 56 C84 72 72 79 60 79 C48 79 36 72 36 56 Z" fill="url(#coc3-skin)" stroke="#1b0f24" stroke-width="3.2" />
            <!-- Split jester cap rim -->
            <path d="M35 47 Q47 36 60 40 L60 32 Q46 28 35 41 Z" fill="url(#coc3-mag)" stroke="#1b0f24" stroke-width="2.8" stroke-linejoin="round" />
            <path d="M85 47 Q73 36 60 40 L60 32 Q74 28 85 41 Z" fill="url(#coc3-cyn)" stroke="#1b0f24" stroke-width="2.8" stroke-linejoin="round" />
          `,
        },
        {
          id: 'faceNeutral',
          zIndex: 8,
          pivotX: 60,
          pivotY: 56,
          svgPaths: `
            <!-- Classic TTYD Goombella/Mario expressive eyes + wicked paint -->
            <polygon points="48,44 53,54 48,64 43,54" fill="url(#coc3-mag)" />
            <polygon points="72,44 77,54 72,64 67,54" fill="url(#coc3-cyn)" />
            <ellipse cx="49" cy="54" rx="4.2" ry="6.2" fill="#ffffff" stroke="#1b0f24" stroke-width="2.2" />
            <ellipse cx="71" cy="54" rx="4.2" ry="6.2" fill="#ffffff" stroke="#1b0f24" stroke-width="2.2" />
            <ellipse cx="50.2" cy="54.5" rx="2.1" ry="3.6" fill="#1b0f24" />
            <ellipse cx="69.8" cy="54.5" rx="2.1" ry="3.6" fill="#1b0f24" />
            <circle cx="49.5" cy="52.6" r="1" fill="#ffffff" />
            <circle cx="69.1" cy="52.6" r="1" fill="#ffffff" />
            <!-- Angled confident eyebrows -->
            <path d="M42 47 L54 49.5" stroke="#1b0f24" stroke-width="3" stroke-linecap="round" />
            <path d="M78 47 L66 49.5" stroke="#1b0f24" stroke-width="3" stroke-linecap="round" />
            <!-- Round nose + cheeky grin -->
            <circle cx="60" cy="61" r="4" fill="url(#coc3-mag)" stroke="#1b0f24" stroke-width="2.2" />
            <path d="M47 68 Q60 76 73 68" fill="none" stroke="#1b0f24" stroke-width="3" stroke-linecap="round" />
            <polygon points="52,70 55,74 58,70.5" fill="#ffffff" stroke="#1b0f24" stroke-width="1.2" />
          `,
        },
        {
          id: 'faceTalk',
          zIndex: 8,
          pivotX: 60,
          pivotY: 56,
          svgPaths: `
            <polygon points="48,43 53,53 48,63 43,53" fill="url(#coc3-mag)" />
            <polygon points="72,43 77,53 72,63 67,53" fill="url(#coc3-cyn)" />
            <ellipse cx="49" cy="53" rx="4.2" ry="6.2" fill="#ffffff" stroke="#1b0f24" stroke-width="2.2" />
            <ellipse cx="71" cy="53" rx="4.2" ry="6.2" fill="#ffffff" stroke="#1b0f24" stroke-width="2.2" />
            <ellipse cx="50.2" cy="53.5" rx="2.1" ry="3.6" fill="#1b0f24" />
            <ellipse cx="69.8" cy="53.5" rx="2.1" ry="3.6" fill="#1b0f24" />
            <path d="M42 45.5 L54 48" stroke="#1b0f24" stroke-width="3" stroke-linecap="round" />
            <path d="M78 45.5 L66 48" stroke="#1b0f24" stroke-width="3" stroke-linecap="round" />
            <circle cx="60" cy="60" r="4" fill="url(#coc3-mag)" stroke="#1b0f24" stroke-width="2.2" />
            <path d="M48 67 Q60 78 72 67 Z" fill="#1b0f24" stroke="#1b0f24" stroke-width="2" stroke-linejoin="round" />
            <ellipse cx="60" cy="72.5" rx="6" ry="2.8" fill="#fb7185" />
          `,
        },
      ],
    },
  },

  // =========================================================================
  // OPTION 4: TTYD TWILIGHT PATCHWORK DOLL
  // Inspired by Eve, Eve's Children, Stranded Toad, and Admiral Bobbery
  // =========================================================================
  {
    id: 'coc-style-4-twilight',
    optionNumber: 4,
    title: 'Twilight Patchwork Jester',
    archetype: 'Twilight Town Plush Doll',
    styleInspiration: 'Eve · Twilight Town · Bobbery',
    highlights: [
      'Chapter 4 Twilight Town gothic-cute stitched seam aesthetic',
      'Deep shadowed upper mask with glowing golden eyes & stitched cyan/magenta halves',
      'Hand-sewn patchwork tunic with quilted ICP tag & stuffed mittens',
    ],
    recommendedAnim: 'idle',
    rig: {
      id: 'spirit-carnival-of-carnage',
      label: 'Carnival of Carnage (Style 4)',
      category: 'spirit',
      viewBox: '0 0 120 140',
      strokeWidth: 3.3,
      stickerBorderWidth: 3.0,
      auraColor: '#c026d3',
      parts: [
        {
          id: 'leftLeg',
          zIndex: 2,
          pivotX: 48,
          pivotY: 116,
          svgPaths: `
            <ellipse cx="47" cy="122" rx="10" ry="6.5" fill="#2e1938" stroke="#110817" stroke-width="3" />
          `,
        },
        {
          id: 'rightLeg',
          zIndex: 2,
          pivotX: 72,
          pivotY: 116,
          svgPaths: `
            <ellipse cx="73" cy="122" rx="10" ry="6.5" fill="#2e1938" stroke="#110817" stroke-width="3" />
          `,
        },
        {
          // Stitched Twilight Town patchwork apron/tunic
          id: 'torso',
          zIndex: 4,
          pivotX: 60,
          pivotY: 96,
          svgPaths: `
            <defs>
              <radialGradient id="coc4-mag" cx="35%" cy="30%" r="75%">
                <stop offset="0%" stop-color="#f472b6" />
                <stop offset="55%" stop-color="#db2777" />
                <stop offset="100%" stop-color="#701040" />
              </radialGradient>
              <radialGradient id="coc4-cyn" cx="35%" cy="30%" r="75%">
                <stop offset="0%" stop-color="#67e8f9" />
                <stop offset="55%" stop-color="#0891b2" />
                <stop offset="100%" stop-color="#0e475c" />
              </radialGradient>
              <radialGradient id="coc4-void" cx="50%" cy="40%" r="65%">
                <stop offset="0%" stop-color="#271738" />
                <stop offset="100%" stop-color="#0d0614" />
              </radialGradient>
            </defs>
            <path d="M35 80 Q60 76 85 80 L90 116 Q60 123 30 116 Z" fill="url(#coc4-void)" stroke="#110817" stroke-width="3.2" stroke-linejoin="round" />
            <!-- Patchwork split cloth overlay -->
            <path d="M36 82 L60 82 L60 118 Q44 119 32 114 Z" fill="url(#coc4-mag)" stroke="#110817" stroke-width="2.4" />
            <path d="M60 82 L84 82 L88 114 Q76 119 60 118 Z" fill="url(#coc4-cyn)" stroke="#110817" stroke-width="2.4" />
            <!-- Stitched center seam -->
            <line x1="60" y1="82" x2="60" y2="118" stroke="#110817" stroke-width="2.4" />
            <path d="M56 88 L64 88 M56 95 L64 95 M56 112 L64 112" stroke="#110817" stroke-width="2" stroke-linecap="round" />
            <!-- Sewn cloth ICP patch -->
            <rect x="44" y="96" width="32" height="16" rx="4" fill="#f1f5f9" stroke="#110817" stroke-width="2.4" />
            <path d="M47 94 L47 98 M73 94 L73 98 M47 110 L47 114 M73 110 L73 114" stroke="#110817" stroke-width="1.8" stroke-linecap="round" />
            <text x="60" y="107.8" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="900" font-size="11" fill="#110817">ICP</text>
          `,
        },
        {
          id: 'leftArm',
          zIndex: 5,
          pivotX: 35,
          pivotY: 88,
          svgPaths: `
            <path d="M35 84 Q20 92 22 104 Q28 109 34 102 Q37 96 36 88 Z" fill="url(#coc4-cyn)" stroke="#110817" stroke-width="3" stroke-linejoin="round" />
          `,
        },
        {
          id: 'rightArm',
          zIndex: 5,
          pivotX: 85,
          pivotY: 88,
          svgPaths: `
            <path d="M85 84 Q100 92 98 104 Q92 109 86 102 Q83 96 84 88 Z" fill="url(#coc4-mag)" stroke="#110817" stroke-width="3" stroke-linejoin="round" />
          `,
        },
        {
          // Rounded plush Twilight hood + stitched jester horns + shadowy upper face
          id: 'head',
          zIndex: 7,
          pivotX: 60,
          pivotY: 58,
          svgPaths: `
            <!-- Stitched droopy horns -->
            <path d="M55 34 C41 16 17 20 17 38 C17 45 27 48 33 41 C38 35 43 38 46 44 Z" fill="url(#coc4-mag)" stroke="#110817" stroke-width="3.2" stroke-linejoin="round" />
            <path d="M27 28 L31 34 M36 25 L38 31" stroke="#110817" stroke-width="1.8" stroke-linecap="round" />
            <circle cx="17" cy="43" r="5" fill="#fde047" stroke="#110817" stroke-width="2.4" />
            <path d="M65 34 C79 16 103 20 103 38 C103 45 93 48 87 41 C82 35 77 38 74 44 Z" fill="url(#coc4-cyn)" stroke="#110817" stroke-width="3.2" stroke-linejoin="round" />
            <path d="M93 28 L89 34 M84 25 L82 31" stroke="#110817" stroke-width="1.8" stroke-linecap="round" />
            <circle cx="103" cy="43" r="5" fill="#fde047" stroke="#110817" stroke-width="2.4" />
            <!-- Plump Eve-style dark plush head with stitched pale lower muzzle -->
            <ellipse cx="60" cy="59" rx="28" ry="25" fill="url(#coc4-void)" stroke="#110817" stroke-width="3.4" />
            <path d="M35 61 Q47 54 60 60 Q73 54 85 61 Q82 82 60 83 Q38 82 35 61 Z" fill="#dff8f9" stroke="#110817" stroke-width="2.8" stroke-linejoin="round" />
            <!-- Split blush tint & vertical center doll stitch -->
            <path d="M36 62 Q47 56 60 61 L60 82 Q40 81 36 62 Z" fill="#f9a8d4" opacity="0.35" />
            <line x1="60" y1="60" x2="60" y2="83" stroke="#110817" stroke-width="2.2" />
            <path d="M56 76 L64 76 M57 80 L63 80" stroke="#110817" stroke-width="1.9" stroke-linecap="round" />
          `,
        },
        {
          // Glowing Twilight Town yellow/gold round eyes + stitched red grin
          id: 'faceNeutral',
          zIndex: 8,
          pivotX: 60,
          pivotY: 58,
          svgPaths: `
            <circle cx="48.5" cy="49.5" r="5" fill="#fde047" stroke="#110817" stroke-width="2" />
            <circle cx="71.5" cy="49.5" r="5" fill="#fde047" stroke="#110817" stroke-width="2" />
            <circle cx="47.2" cy="47.9" r="1.5" fill="#ffffff" />
            <circle cx="70.2" cy="47.9" r="1.5" fill="#ffffff" />
            <!-- Small stitched button clown nose -->
            <circle cx="60" cy="60.5" r="3.4" fill="#f0027f" stroke="#110817" stroke-width="2" />
            <path d="M47 68.5 Q60 76.5 73 68.5" fill="none" stroke="#110817" stroke-width="3" stroke-linecap="round" />
            <path d="M51 67.5 L51 72.5 M69 67.5 L69 72.5" stroke="#110817" stroke-width="2" stroke-linecap="round" />
          `,
        },
        {
          id: 'faceTalk',
          zIndex: 8,
          pivotX: 60,
          pivotY: 58,
          svgPaths: `
            <path d="M44 49.5 Q48.5 44.5 53 49.5" fill="none" stroke="#fde047" stroke-width="3.2" stroke-linecap="round" />
            <path d="M67 49.5 Q71.5 44.5 76 49.5" fill="none" stroke="#fde047" stroke-width="3.2" stroke-linecap="round" />
            <circle cx="60" cy="60" r="3.4" fill="#f0027f" stroke="#110817" stroke-width="2" />
            <path d="M49 67.5 Q60 80 71 67.5 Q60 69.5 49 67.5 Z" fill="#110817" stroke="#110817" stroke-width="2.2" stroke-linejoin="round" />
            <ellipse cx="60" cy="73.5" rx="5.5" ry="2.6" fill="#f43f5e" />
          `,
        },
      ],
    },
  },

  // =========================================================================
  // OPTION 5: TTYD GLITZ PIT SHOWSTOPPER
  // Inspired by Grubba, Wonky, and Dazzle
  // =========================================================================
  {
    id: 'coc-style-5-showstopper',
    optionNumber: 5,
    title: 'Glitz Pit Showstopper',
    archetype: 'Loud Midway Promoter',
    styleInspiration: 'Grubba · Wonky · Dazzle',
    highlights: [
      'Broad theatrical cartoon jaw with big segmented glossy teeth grin',
      'Flashy spiked star-crown jester hood & diamond carnival shades',
      'Heavy gold-link bling ICP chain & big gesturing 4-finger showman hands',
    ],
    recommendedAnim: 'idle',
    rig: {
      id: 'spirit-carnival-of-carnage',
      label: 'Carnival of Carnage (Style 5)',
      category: 'spirit',
      viewBox: '0 0 120 140',
      strokeWidth: 3.3,
      stickerBorderWidth: 3.0,
      auraColor: '#fbbf24',
      parts: [
        {
          // Broad showman tux torso + heavy gold chain + ICP plaque
          id: 'torso',
          zIndex: 4,
          pivotX: 60,
          pivotY: 100,
          svgPaths: `
            <defs>
              <linearGradient id="coc5-mag" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ff5ab3" />
                <stop offset="55%" stop-color="#f0027f" />
                <stop offset="100%" stop-color="#8b0349" />
              </linearGradient>
              <linearGradient id="coc5-cyn" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#67e8f9" />
                <stop offset="55%" stop-color="#00a0c6" />
                <stop offset="100%" stop-color="#045269" />
              </linearGradient>
              <linearGradient id="coc5-gold" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#fef08a" />
                <stop offset="55%" stop-color="#f59e0b" />
                <stop offset="100%" stop-color="#b45309" />
              </linearGradient>
              <radialGradient id="coc5-face" cx="42%" cy="32%" r="68%">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="78%" stop-color="#efeaf6" />
                <stop offset="100%" stop-color="#cabfe0" />
              </radialGradient>
            </defs>
            <!-- Broad harlequin jacket -->
            <path d="M29 82 L91 82 L84 123 Q60 129 36 123 Z" fill="url(#coc5-cyn)" stroke="#1b0f24" stroke-width="3.2" stroke-linejoin="round" />
            <path d="M29 82 L60 82 L60 126 Q47 126 36 123 Z" fill="url(#coc5-mag)" stroke="none" />
            <path d="M29 82 L91 82 L84 123 Q60 129 36 123 Z" fill="none" stroke="#1b0f24" stroke-width="3.2" stroke-linejoin="round" />
            <!-- Tux lapels -->
            <polygon points="41,82 55,98 46,102 35,88" fill="#180c24" stroke="#1b0f24" stroke-width="2.2" stroke-linejoin="round" />
            <polygon points="79,82 65,98 74,102 85,88" fill="#180c24" stroke="#1b0f24" stroke-width="2.2" stroke-linejoin="round" />
            <!-- Heavy gold bling chain -->
            <path d="M41 85 Q60 105 79 85" fill="none" stroke="#1b0f24" stroke-width="6.2" stroke-linecap="round" />
            <path d="M41 85 Q60 105 79 85" fill="none" stroke="url(#coc5-gold)" stroke-width="3.2" stroke-dasharray="4 2.8" stroke-linecap="round" />
            <!-- Gold-framed ICP medallion -->
            <rect x="42" y="99" width="36" height="19" rx="4" fill="url(#coc5-gold)" stroke="#1b0f24" stroke-width="2.8" />
            <rect x="45.5" y="102.5" width="29" height="12" rx="2" fill="#180c24" />
            <text x="60" y="112" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="900" font-size="11" fill="#ffffff">ICP</text>
          `,
        },
        {
          // Big expressive gesturing showman left hand
          id: 'leftArm',
          zIndex: 6,
          pivotX: 30,
          pivotY: 94,
          svgPaths: `
            <path d="M31 87 C22 83 14 87 13 94 C12 100 18 106 26 105 C32 104 35 98 34 91 Z" fill="#ffffff" stroke="#1b0f24" stroke-width="3" stroke-linejoin="round" />
            <path d="M16 93 L22 95 M16 98 L23 99" stroke="#1b0f24" stroke-width="2" stroke-linecap="round" />
          `,
        },
        {
          // Big expressive gesturing showman right hand
          id: 'rightArm',
          zIndex: 6,
          pivotX: 90,
          pivotY: 94,
          svgPaths: `
            <path d="M89 87 C98 83 106 87 107 94 C108 100 102 106 94 105 C88 104 85 98 86 91 Z" fill="#ffffff" stroke="#1b0f24" stroke-width="3" stroke-linejoin="round" />
            <path d="M104 93 L98 95 M104 98 L97 99" stroke="#1b0f24" stroke-width="2" stroke-linecap="round" />
          `,
        },
        {
          // Dramatic swept jester crown + bold angular showman head
          id: 'head',
          zIndex: 7,
          pivotX: 60,
          pivotY: 56,
          svgPaths: `
            <!-- Swept sharp jester horns with floating star charms (Dazzle nod) -->
            <path d="M58 34 L36 12 Q16 14 13 33 Q24 38 35 32 L45 43 Z" fill="url(#coc5-mag)" stroke="#1b0f24" stroke-width="3.2" stroke-linejoin="round" />
            <polygon points="15,38 18,44 24,44 19,48 21,54 15,50 9,54 11,48 6,44 12,44" fill="url(#coc5-gold)" stroke="#1b0f24" stroke-width="2.2" stroke-linejoin="round" />
            <path d="M62 34 L84 12 Q104 14 107 33 Q96 38 85 32 L75 43 Z" fill="url(#coc5-cyn)" stroke="#1b0f24" stroke-width="3.2" stroke-linejoin="round" />
            <polygon points="105,38 108,44 114,44 109,48 111,54 105,50 99,54 101,48 96,44 102,44" fill="url(#coc5-gold)" stroke="#1b0f24" stroke-width="2.2" stroke-linejoin="round" />
            <!-- Broad expressive Grubba/Wonky silhouette head -->
            <path d="M32 58 C32 37 44 31 60 31 C76 31 88 37 88 58 C88 76 76 85 60 85 C44 85 32 76 32 58 Z" fill="url(#coc5-face)" stroke="#1b0f24" stroke-width="3.2" />
            <!-- Split crown visor -->
            <path d="M33 44 Q46 34 60 38 L60 30 Q45 27 33 38 Z" fill="url(#coc5-mag)" stroke="#1b0f24" stroke-width="2.6" stroke-linejoin="round" />
            <path d="M87 44 Q74 34 60 38 L60 30 Q75 27 87 38 Z" fill="url(#coc5-cyn)" stroke="#1b0f24" stroke-width="2.6" stroke-linejoin="round" />
          `,
        },
        {
          // Sharp showman eyes + big Wonky-style grinning teeth bar
          id: 'faceNeutral',
          zIndex: 8,
          pivotX: 60,
          pivotY: 56,
          svgPaths: `
            <!-- Vertical pointed clown diamond paint + expressive Grubba/Wonky eyes -->
            <polygon points="47,42 54.5,53.5 47,64.5 39.5,53.5" fill="url(#coc5-mag)" stroke="#1b0f24" stroke-width="1.8" stroke-linejoin="round" />
            <polygon points="73,42 80.5,53.5 73,64.5 65.5,53.5" fill="url(#coc5-cyn)" stroke="#1b0f24" stroke-width="1.8" stroke-linejoin="round" />
            <ellipse cx="47.5" cy="53.5" rx="4.5" ry="5.5" fill="#ffffff" stroke="#1b0f24" stroke-width="2.2" />
            <ellipse cx="72.5" cy="53.5" rx="4.5" ry="5.5" fill="#ffffff" stroke="#1b0f24" stroke-width="2.2" />
            <circle cx="48.4" cy="54" r="2.4" fill="#1b0f24" />
            <circle cx="71.6" cy="54" r="2.4" fill="#1b0f24" />
            <circle cx="47.6" cy="52.6" r="0.95" fill="#ffffff" />
            <circle cx="70.8" cy="52.6" r="0.95" fill="#ffffff" />
            <!-- Confident showman eyebrows -->
            <path d="M39 46.5 L55 50" stroke="#1b0f24" stroke-width="3.2" stroke-linecap="round" />
            <path d="M81 46.5 L65 50" stroke="#1b0f24" stroke-width="3.2" stroke-linecap="round" />
            <!-- Big glossy clown nose -->
            <ellipse cx="60" cy="60.5" rx="5.5" ry="4" fill="url(#coc5-mag)" stroke="#1b0f24" stroke-width="2.4" />
            <circle cx="58.2" cy="59.3" r="1.2" fill="#ffffff" opacity="0.85" />
            <!-- Wide segmented Wonky/Grubba cartoon grin -->
            <path d="M39 68 Q60 80 81 68 Q78 79 60 80 Q42 79 39 68 Z" fill="#ffffff" stroke="#1b0f24" stroke-width="2.8" stroke-linejoin="round" />
            <line x1="49" y1="71" x2="49" y2="78" stroke="#1b0f24" stroke-width="2" />
            <line x1="56" y1="73" x2="56" y2="79.5" stroke="#1b0f24" stroke-width="2" />
            <line x1="64" y1="73" x2="64" y2="79.5" stroke="#1b0f24" stroke-width="2" />
            <line x1="71" y1="71" x2="71" y2="78" stroke="#1b0f24" stroke-width="2" />
          `,
        },
        {
          id: 'faceTalk',
          zIndex: 8,
          pivotX: 60,
          pivotY: 56,
          svgPaths: `
            <polygon points="47,41 54.5,52.5 47,63.5 39.5,52.5" fill="url(#coc5-mag)" stroke="#1b0f24" stroke-width="1.8" stroke-linejoin="round" />
            <polygon points="73,41 80.5,52.5 73,63.5 65.5,52.5" fill="url(#coc5-cyn)" stroke="#1b0f24" stroke-width="1.8" stroke-linejoin="round" />
            <ellipse cx="47.5" cy="52.5" rx="4.5" ry="5.5" fill="#ffffff" stroke="#1b0f24" stroke-width="2.2" />
            <ellipse cx="72.5" cy="52.5" rx="4.5" ry="5.5" fill="#ffffff" stroke="#1b0f24" stroke-width="2.2" />
            <circle cx="48.4" cy="53" r="2.4" fill="#1b0f24" />
            <circle cx="71.6" cy="53" r="2.4" fill="#1b0f24" />
            <path d="M39 45 L55 48.5" stroke="#1b0f24" stroke-width="3.2" stroke-linecap="round" />
            <path d="M81 45 L65 48.5" stroke="#1b0f24" stroke-width="3.2" stroke-linecap="round" />
            <ellipse cx="60" cy="59.5" rx="5.5" ry="4" fill="url(#coc5-mag)" stroke="#1b0f24" stroke-width="2.4" />
            <path d="M40 67 Q60 84 80 67 Q75 82 60 82 Q45 82 40 67 Z" fill="#991b1b" stroke="#1b0f24" stroke-width="2.8" stroke-linejoin="round" />
            <path d="M44 68.5 Q60 73 76 68.5 L74 72.5 Q60 76 46 72.5 Z" fill="#ffffff" stroke="#1b0f24" stroke-width="1.6" />
          `,
        },
      ],
    },
  },
];
