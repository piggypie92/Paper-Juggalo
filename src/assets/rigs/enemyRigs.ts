import type { PaperRigSpec } from '../../types/game';

// Room 2 Midway Battle Stage Practice Enemy Rigs: chicken, richie, piggie
// Polished with svg-craft TTYD airbrushed gradients, scoped defs IDs, and crisp outlines.

export const ENEMY_RIGS: PaperRigSpec[] = [
  // 1. BARN-YARD CHICKEN (Chicken Huntin' archetype)
  {
    id: 'enemy-chicken',
    label: 'Barn-Yard Chicken',
    category: 'enemy',
    viewBox: '0 0 120 140',
    strokeWidth: 3.3,
    stickerBorderWidth: 3.0,
    parts: [
      {
        id: 'backProp',
        zIndex: 1,
        pivotX: 88,
        pivotY: 88,
        svgPaths: `
          <defs>
            <radialGradient id="rig-chicken-feather" cx="38%" cy="32%" r="68%">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="72%" stop-color="#f5f0e6" />
              <stop offset="100%" stop-color="#d6cbb8" />
            </radialGradient>
            <linearGradient id="rig-chicken-denim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#60a5fa" />
              <stop offset="55%" stop-color="#2563eb" />
              <stop offset="100%" stop-color="#1e3a8a" />
            </linearGradient>
            <linearGradient id="rig-chicken-red" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f87171" />
              <stop offset="55%" stop-color="#dc2626" />
              <stop offset="100%" stop-color="#7f1d1d" />
            </linearGradient>
            <linearGradient id="rig-chicken-beak" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fde047" />
              <stop offset="60%" stop-color="#f59e0b" />
              <stop offset="100%" stop-color="#b45309" />
            </linearGradient>
          </defs>
          <!-- Plump layered tail feathers -->
          <path d="M82 79 Q102 64 107 74 Q102 80 98 83 Q109 85 107 93 Q96 97 86 96 Z" fill="url(#rig-chicken-feather)" stroke="#140a1d" stroke-linejoin="round" />
        `,
      },
      {
        id: 'leftLeg',
        zIndex: 2,
        pivotX: 48,
        pivotY: 106,
        svgPaths: `
          <path d="M48 104 L46 125" stroke="#140a1d" stroke-width="7.5" stroke-linecap="round" />
          <path d="M48 104 L46 125" stroke="#f59e0b" stroke-width="3.8" stroke-linecap="round" />
          <path d="M35 126 Q45 123 55 126" stroke="#140a1d" stroke-width="7.5" stroke-linecap="round" fill="none" />
          <path d="M35 126 Q45 123 55 126" stroke="#fbbf24" stroke-width="3.6" stroke-linecap="round" fill="none" />
        `,
      },
      {
        id: 'rightLeg',
        zIndex: 3,
        pivotX: 70,
        pivotY: 106,
        svgPaths: `
          <path d="M70 104 L72 125" stroke="#140a1d" stroke-width="7.5" stroke-linecap="round" />
          <path d="M70 104 L72 125" stroke="#f59e0b" stroke-width="3.8" stroke-linecap="round" />
          <path d="M61 126 Q71 123 81 126" stroke="#140a1d" stroke-width="7.5" stroke-linecap="round" fill="none" />
          <path d="M61 126 Q71 123 81 126" stroke="#fbbf24" stroke-width="3.6" stroke-linecap="round" fill="none" />
        `,
      },
      {
        // Blue denim barn overalls over cel-shaded feathered body
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 88,
        svgPaths: `
          <ellipse cx="60" cy="86" rx="26.5" ry="22.5" fill="url(#rig-chicken-feather)" stroke="#140a1d" />
          <path d="M37 82 L83 82 L80.5 105 Q60 112 39.5 105 Z" fill="url(#rig-chicken-denim)" stroke="#140a1d" stroke-linejoin="round" />
          <rect x="44" y="69" width="8.5" height="16.5" rx="2" fill="url(#rig-chicken-denim)" stroke="#140a1d" stroke-width="2.2" />
          <rect x="67.5" y="69" width="8.5" height="16.5" rx="2" fill="url(#rig-chicken-denim)" stroke="#140a1d" stroke-width="2.2" />
          <!-- Brass overall buttons + pocket stitch -->
          <circle cx="48.2" cy="83.5" r="2.8" fill="#fde047" stroke="#140a1d" stroke-width="1.5" />
          <circle cx="71.8" cy="83.5" r="2.8" fill="#fde047" stroke="#140a1d" stroke-width="1.5" />
          <path d="M51 91 L69 91 L68 100 Q60 102 52 100 Z" fill="#1d4ed8" stroke="#140a1d" stroke-width="1.8" stroke-linejoin="round" />
        `,
      },
      {
        id: 'leftArm',
        zIndex: 5,
        pivotX: 36,
        pivotY: 82,
        svgPaths: `
          <path d="M38 77 Q15 73 17 91 Q27 97 38 90 Z" fill="url(#rig-chicken-feather)" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M23 85 Q28 84 32 87" stroke="#b8ab96" stroke-width="2" stroke-linecap="round" fill="none" />
        `,
      },
      {
        id: 'rightArm',
        zIndex: 5,
        pivotX: 84,
        pivotY: 82,
        svgPaths: `
          <path d="M82 77 Q105 73 103 91 Q93 97 82 90 Z" fill="url(#rig-chicken-feather)" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M97 85 Q92 84 88 87" stroke="#b8ab96" stroke-width="2" stroke-linecap="round" fill="none" />
        `,
      },
      {
        // Chicken head + barn-yard red trucker cap + comb
        id: 'head',
        zIndex: 7,
        pivotX: 58,
        pivotY: 54,
        svgPaths: `
          <path d="M56 30 Q60 19 66 25 Q71 21 71 31 Z" fill="url(#rig-chicken-red)" stroke="#140a1d" stroke-linejoin="round" />
          <ellipse cx="58" cy="52" rx="20.5" ry="19.5" fill="url(#rig-chicken-feather)" stroke="#140a1d" />
          <path d="M39 42 Q58 23 79 42 Z" fill="url(#rig-chicken-red)" stroke="#140a1d" stroke-linejoin="round" />
          <path d="M47 36 Q58 31 70 36" stroke="#fca5a5" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.6" />
          <path d="M29 42 L57 42 L54 47.5 L27 46.5 Z" fill="#991b1b" stroke="#140a1d" stroke-linejoin="round" />
        `,
      },
      {
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 58,
        pivotY: 54,
        svgPaths: `
          <ellipse cx="48" cy="51.5" rx="3.4" ry="4.5" fill="#140a1d" />
          <ellipse cx="64" cy="51.5" rx="3.4" ry="4.5" fill="#140a1d" />
          <circle cx="47" cy="49.8" r="1.2" fill="#ffffff" />
          <circle cx="63" cy="49.8" r="1.2" fill="#ffffff" />
          <path d="M43 46 L52 48 M69 46 L60 48" stroke="#140a1d" stroke-width="2.4" stroke-linecap="round" />
          <polygon points="34,58 50,54.5 48,64" fill="url(#rig-chicken-beak)" stroke="#140a1d" stroke-linejoin="round" />
          <ellipse cx="52.5" cy="66.5" rx="4.2" ry="5.2" fill="url(#rig-chicken-red)" stroke="#140a1d" stroke-width="2.2" />
        `,
      },
      {
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 58,
        pivotY: 54,
        svgPaths: `
          <ellipse cx="48" cy="50.5" rx="3.5" ry="4.6" fill="#140a1d" />
          <ellipse cx="64" cy="50.5" rx="3.5" ry="4.6" fill="#140a1d" />
          <circle cx="47" cy="48.8" r="1.2" fill="#ffffff" />
          <circle cx="63" cy="48.8" r="1.2" fill="#ffffff" />
          <polygon points="32,56 50,52.5 48,59.5" fill="url(#rig-chicken-beak)" stroke="#140a1d" stroke-linejoin="round" />
          <polygon points="35,62 50,59.5 48,67" fill="#d97706" stroke="#140a1d" stroke-linejoin="round" />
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
    strokeWidth: 3.3,
    stickerBorderWidth: 3.0,
    parts: [
      {
        id: 'leftLeg',
        zIndex: 2,
        pivotX: 48,
        pivotY: 102,
        svgPaths: `
          <defs>
            <linearGradient id="rig-richie-tux" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#3f3f46" />
              <stop offset="55%" stop-color="#18181b" />
              <stop offset="100%" stop-color="#09090b" />
            </linearGradient>
            <radialGradient id="rig-richie-skin" cx="38%" cy="32%" r="68%">
              <stop offset="0%" stop-color="#ffedd5" />
              <stop offset="70%" stop-color="#fed7aa" />
              <stop offset="100%" stop-color="#ea9a60" />
            </radialGradient>
            <linearGradient id="rig-richie-gold" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fef08a" />
              <stop offset="55%" stop-color="#eab308" />
              <stop offset="100%" stop-color="#a16207" />
            </linearGradient>
            <radialGradient id="rig-richie-sack" cx="38%" cy="32%" r="70%">
              <stop offset="0%" stop-color="#4ade80" />
              <stop offset="60%" stop-color="#16a34a" />
              <stop offset="100%" stop-color="#14532d" />
            </radialGradient>
          </defs>
          <rect x="42" y="99" width="12.5" height="23" rx="4" fill="url(#rig-richie-tux)" stroke="#140a1d" />
          <path d="M36 126 Q46 120 56 125 Q57 130 46 131 Q35 130 36 126 Z" fill="url(#rig-richie-tux)" stroke="#140a1d" />
          <path d="M40 124.5 Q45 123 50 124.5" stroke="#a1a1aa" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.6" />
        `,
      },
      {
        id: 'rightLeg',
        zIndex: 3,
        pivotX: 70,
        pivotY: 102,
        svgPaths: `
          <rect x="64" y="99" width="12.5" height="23" rx="4" fill="url(#rig-richie-tux)" stroke="#140a1d" />
          <path d="M62 125 Q72 120 82 126 Q83 130 72 131 Q61 130 62 125 Z" fill="url(#rig-richie-tux)" stroke="#140a1d" />
          <path d="M68 124.5 Q73 123 78 124.5" stroke="#a1a1aa" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.6" />
        `,
      },
      {
        // Sleek shaded black tuxedo & crisp white shirt V + crimson bow tie & rose
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 86,
        svgPaths: `
          <path d="M37 66 L83 66 L85 104 Q60 108 35 104 Z" fill="url(#rig-richie-tux)" stroke="#140a1d" stroke-linejoin="round" />
          <polygon points="49,66 60,93 71,66" fill="#fafaf9" stroke="#140a1d" stroke-width="2.2" stroke-linejoin="round" />
          <polygon points="51.5,70 60,74 68.5,70 68.5,77.5 60,74 51.5,77.5" fill="#dc2626" stroke="#140a1d" stroke-width="1.8" stroke-linejoin="round" />
          <circle cx="60" cy="74" r="2.2" fill="#f87171" stroke="#140a1d" stroke-width="1.2" />
          <circle cx="72.5" cy="79" r="3.8" fill="#ef4444" stroke="#140a1d" stroke-width="1.6" />
          <circle cx="71.6" cy="78" r="1.1" fill="#fecaca" />
        `,
      },
      {
        id: 'leftArm',
        zIndex: 5,
        pivotX: 38,
        pivotY: 72,
        svgPaths: `
          <path d="M38 69 L23.5 88 L31 94.5 L42 78 Z" fill="url(#rig-richie-tux)" stroke="#140a1d" stroke-linejoin="round" />
          <circle cx="26" cy="92.5" r="5.8" fill="url(#rig-richie-skin)" stroke="#140a1d" />
        `,
      },
      {
        id: 'rightArm',
        zIndex: 5,
        pivotX: 82,
        pivotY: 72,
        svgPaths: `
          <path d="M82 69 L96.5 86 L88.5 92.5 L78 78 Z" fill="url(#rig-richie-tux)" stroke="#140a1d" stroke-linejoin="round" />
          <circle cx="93.5" cy="90.5" r="5.8" fill="url(#rig-richie-skin)" stroke="#140a1d" />
        `,
      },
      {
        // Snobby shaded face + glossy tall top hat with gold band
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 50,
        svgPaths: `
          <ellipse cx="60" cy="50.5" rx="20.5" ry="19.5" fill="url(#rig-richie-skin)" stroke="#140a1d" />
          <path d="M43 10 L77 10 L75 34 L45 34 Z" fill="url(#rig-richie-tux)" stroke="#140a1d" stroke-linejoin="round" />
          <line x1="50" y1="13" x2="50" y2="25" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity="0.28" />
          <rect x="44.5" y="26" width="31" height="6.2" fill="url(#rig-richie-gold)" stroke="#140a1d" stroke-width="1.8" />
          <ellipse cx="60" cy="34.5" rx="27.5" ry="5.2" fill="url(#rig-richie-tux)" stroke="#140a1d" />
        `,
      },
      {
        // Gold monocle with glass reflection & smug smirk
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 60,
        pivotY: 50,
        svgPaths: `
          <circle cx="51" cy="49.5" r="6.3" fill="#bae6fd" fill-opacity="0.5" stroke="url(#rig-richie-gold)" stroke-width="2.8" />
          <path d="M48 46.5 Q50 45 53 46.5" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.85" />
          <line x1="44.8" y1="53.5" x2="42.5" y2="66.5" stroke="#eab308" stroke-width="1.8" stroke-linecap="round" />
          <circle cx="51" cy="49.5" r="2.5" fill="#140a1d" />
          <circle cx="68" cy="49.5" r="2.5" fill="#140a1d" />
          <path d="M64 44 L73 45.5" stroke="#140a1d" stroke-width="2.2" stroke-linecap="round" />
          <path d="M52 59.5 Q62 56.5 70 60.5" stroke="#140a1d" stroke-width="2.8" fill="none" stroke-linecap="round" />
        `,
      },
      {
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 60,
        pivotY: 50,
        svgPaths: `
          <circle cx="51" cy="49" r="6.3" fill="#bae6fd" fill-opacity="0.5" stroke="url(#rig-richie-gold)" stroke-width="2.8" />
          <circle cx="51" cy="49" r="2.5" fill="#140a1d" />
          <circle cx="68" cy="49" r="2.5" fill="#140a1d" />
          <ellipse cx="60" cy="60" rx="5.8" ry="4.2" fill="#140a1d" />
          <ellipse cx="60" cy="61.5" rx="3.2" ry="1.8" fill="#f43f5e" />
        `,
      },
      {
        // Plump shaded green $ money sack
        id: 'frontProp',
        zIndex: 9,
        pivotX: 26,
        pivotY: 88,
        svgPaths: `
          <g transform="translate(5, 77)">
            <path d="M13 6 Q25 12 25 27 Q25 39 14.5 39 Q4 39 4 27 Q4 12 13 6 Z" fill="url(#rig-richie-sack)" stroke="#140a1d" stroke-width="2.8" />
            <path d="M9 3.5 L20 3.5 L17 10.5 L12 10.5 Z" fill="#15803d" stroke="#140a1d" stroke-width="2.2" stroke-linejoin="round" />
            <line x1="10.5" y1="10.5" x2="18.5" y2="10.5" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round" />
            <text x="14.5" y="29.5" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-size="15.5" font-weight="900" fill="#fef08a" stroke="#140a1d" stroke-width="2.4" paint-order="stroke fill">$</text>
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
    strokeWidth: 3.3,
    stickerBorderWidth: 3.0,
    parts: [
      {
        id: 'leftLeg',
        zIndex: 2,
        pivotX: 44,
        pivotY: 106,
        svgPaths: `
          <defs>
            <linearGradient id="rig-piggie-suit" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#52525b" />
              <stop offset="55%" stop-color="#3f3f46" />
              <stop offset="100%" stop-color="#18181b" />
            </linearGradient>
            <radialGradient id="rig-piggie-skin" cx="38%" cy="32%" r="68%">
              <stop offset="0%" stop-color="#fbcfe8" />
              <stop offset="68%" stop-color="#f9a8d4" />
              <stop offset="100%" stop-color="#db2777" />
            </radialGradient>
            <linearGradient id="rig-piggie-crown" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fef08a" />
              <stop offset="55%" stop-color="#eab308" />
              <stop offset="100%" stop-color="#a16207" />
            </linearGradient>
          </defs>
          <rect x="35" y="101" width="18" height="23" rx="5" fill="url(#rig-piggie-suit)" stroke="#140a1d" />
          <ellipse cx="44" cy="126.5" rx="12.5" ry="6" fill="#18181b" stroke="#140a1d" />
        `,
      },
      {
        id: 'rightLeg',
        zIndex: 3,
        pivotX: 76,
        pivotY: 106,
        svgPaths: `
          <rect x="67" y="101" width="18" height="23" rx="5" fill="url(#rig-piggie-suit)" stroke="#140a1d" />
          <ellipse cx="76" cy="126.5" rx="12.5" ry="6" fill="#18181b" stroke="#140a1d" />
        `,
      },
      {
        // Broad heavyweight cel-shaded slumlord suit + red power tie
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 86,
        svgPaths: `
          <ellipse cx="60" cy="88" rx="34.5" ry="25.5" fill="url(#rig-piggie-suit)" stroke="#140a1d" />
          <path d="M40 72 L40 105 M80 72 L80 105" stroke="#71717a" stroke-width="1.5" opacity="0.45" />
          <polygon points="47,66 60,97 73,66" fill="#fafaf9" stroke="#140a1d" stroke-width="2.2" stroke-linejoin="round" />
          <polygon points="56.5,68 63.5,68 65.5,92 60,99.5 54.5,92" fill="#dc2626" stroke="#140a1d" stroke-width="2" stroke-linejoin="round" />
          <circle cx="47.5" cy="96.5" r="3.2" fill="url(#rig-piggie-crown)" stroke="#140a1d" stroke-width="1.4" />
          <circle cx="72.5" cy="96.5" r="3.2" fill="url(#rig-piggie-crown)" stroke="#140a1d" stroke-width="1.4" />
        `,
      },
      {
        id: 'leftArm',
        zIndex: 5,
        pivotX: 28,
        pivotY: 78,
        svgPaths: `
          <path d="M30 74 L11 90 L19.5 98.5 L36 86 Z" fill="url(#rig-piggie-suit)" stroke="#140a1d" stroke-linejoin="round" />
          <circle cx="15.5" cy="95.5" r="7.2" fill="url(#rig-piggie-skin)" stroke="#140a1d" />
        `,
      },
      {
        id: 'rightArm',
        zIndex: 5,
        pivotX: 92,
        pivotY: 78,
        svgPaths: `
          <path d="M90 74 L109 90 L100.5 98.5 L84 86 Z" fill="url(#rig-piggie-suit)" stroke="#140a1d" stroke-linejoin="round" />
          <circle cx="104.5" cy="95.5" r="7.2" fill="url(#rig-piggie-skin)" stroke="#140a1d" />
        `,
      },
      {
        // Shaded pig head + ruby-studded crooked gold crown
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <polygon points="35,36 41,19 52,32" fill="url(#rig-piggie-skin)" stroke="#140a1d" stroke-linejoin="round" />
          <polygon points="85,36 79,19 68,32" fill="url(#rig-piggie-skin)" stroke="#140a1d" stroke-linejoin="round" />
          <ellipse cx="60" cy="48.5" rx="24.5" ry="20.5" fill="url(#rig-piggie-skin)" stroke="#140a1d" />
          <g transform="translate(50, 13) rotate(12)">
            <polygon points="0,18 4,3.5 12,12 18,1.5 24,12 32,4.5 30,18" fill="url(#rig-piggie-crown)" stroke="#140a1d" stroke-width="2.4" stroke-linejoin="round" />
            <circle cx="16" cy="12.5" r="2.6" fill="#dc2626" stroke="#140a1d" stroke-width="1.2" />
            <circle cx="8" cy="13.5" r="1.7" fill="#38bdf8" stroke="#140a1d" stroke-width="1" />
            <circle cx="24" cy="13.5" r="1.7" fill="#38bdf8" stroke="#140a1d" stroke-width="1" />
          </g>
        `,
      },
      {
        // Glossy snout & heavy scowl
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <line x1="41" y1="38.5" x2="54" y2="43" stroke="#140a1d" stroke-width="3.2" stroke-linecap="round" />
          <line x1="79" y1="38.5" x2="66" y2="43" stroke="#140a1d" stroke-width="3.2" stroke-linecap="round" />
          <circle cx="48" cy="45" r="3" fill="#140a1d" />
          <circle cx="72" cy="45" r="3" fill="#140a1d" />
          <circle cx="47.2" cy="43.8" r="1" fill="#ffffff" />
          <circle cx="71.2" cy="43.8" r="1" fill="#ffffff" />
          <ellipse cx="60" cy="53.5" rx="11.5" ry="7.8" fill="#f472b6" stroke="#140a1d" stroke-width="2.6" />
          <ellipse cx="56" cy="53.5" rx="2.3" ry="3.3" fill="#140a1d" />
          <ellipse cx="64" cy="53.5" rx="2.3" ry="3.3" fill="#140a1d" />
          <path d="M53 63.5 Q60 61 67 63.5" stroke="#140a1d" stroke-width="2.5" stroke-linecap="round" fill="none" />
        `,
      },
      {
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <line x1="41" y1="37.5" x2="54" y2="42" stroke="#140a1d" stroke-width="3.2" stroke-linecap="round" />
          <line x1="79" y1="37.5" x2="66" y2="42" stroke="#140a1d" stroke-width="3.2" stroke-linecap="round" />
          <circle cx="48" cy="44" r="3.1" fill="#140a1d" />
          <circle cx="72" cy="44" r="3.1" fill="#140a1d" />
          <ellipse cx="60" cy="51.5" rx="11.5" ry="7.2" fill="#f472b6" stroke="#140a1d" stroke-width="2.6" />
          <ellipse cx="56" cy="51.5" rx="2.2" ry="3" fill="#140a1d" />
          <ellipse cx="64" cy="51.5" rx="2.2" ry="3" fill="#140a1d" />
          <path d="M51 61 Q60 68 69 61 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.8" stroke-linejoin="round" />
          <ellipse cx="60" cy="64.5" rx="4.2" ry="1.8" fill="#fb7185" />
        `,
      },
    ],
  },
];
