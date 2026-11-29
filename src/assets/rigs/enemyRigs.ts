import type { PaperRigSpec } from '../../types/game';

/**
 * Room 2 Midway Battle Stage Practice Enemy Rigs — Authentic Paper Mario TTYD Flat-Cel Paper Cutouts
 * - Zero white sticker halo (stickerBorderWidth: 0)
 * - Bold #140d14 comic ink contours (3.1–3.2px) & crisp 2-tone flat-cel planes
 * - Dynamic 3/4 poses anchored on PMTTYD Bandit (#320293), Grubba (#340354), and Lord Crump (#337519)
 * - All 4 facial expressions (faceNeutral, faceTalk, faceAttack, faceHurt)
 */
export const ENEMY_RIGS: PaperRigSpec[] = [
  // 1. BARN-YARD CHICKEN (Anchored on Bandit #320293 & Piranha Plant #321345)
  {
    id: 'enemy-chicken',
    label: 'Barn-Yard Chicken',
    category: 'enemy',
    viewBox: '0 0 120 140',
    strokeWidth: 3.1,
    stickerBorderWidth: 0,
    parts: [
      {
        id: 'backProp',
        zIndex: 1,
        pivotX: 88,
        pivotY: 88,
        svgPaths: `
          <defs>
            <linearGradient id="rig-chicken-feather" x1="0" y1="0" x2="1" y2="0.15">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="70%" stop-color="#ffffff" />
              <stop offset="70.1%" stop-color="#ded5c3" />
              <stop offset="100%" stop-color="#ded5c3" />
            </linearGradient>
            <linearGradient id="rig-chicken-denim" x1="0" y1="0" x2="1" y2="0.15">
              <stop offset="0%" stop-color="#2563eb" />
              <stop offset="68%" stop-color="#2563eb" />
              <stop offset="68.1%" stop-color="#1e3a8a" />
              <stop offset="100%" stop-color="#1e3a8a" />
            </linearGradient>
            <linearGradient id="rig-chicken-red" x1="0" y1="0" x2="1" y2="0.15">
              <stop offset="0%" stop-color="#e1242b" />
              <stop offset="66%" stop-color="#e1242b" />
              <stop offset="66.1%" stop-color="#991b1b" />
              <stop offset="100%" stop-color="#991b1b" />
            </linearGradient>
            <linearGradient id="rig-chicken-beak" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#facc15" />
              <stop offset="62%" stop-color="#facc15" />
              <stop offset="62.1%" stop-color="#d97706" />
              <stop offset="100%" stop-color="#d97706" />
            </linearGradient>
          </defs>
          <!-- Swept 3/4 tail feathers -->
          <path d="M82 77 Q104 61 110 73 Q104 80 99 83 Q111 85 108 94 Q97 98 85 96 Z" fill="url(#rig-chicken-feather)" stroke="#140d14" stroke-linejoin="round" />
        `,
      },
      {
        id: 'leftLeg',
        zIndex: 2,
        pivotX: 47,
        pivotY: 106,
        svgPaths: `
          <g stroke-linecap="round" stroke-linejoin="round">
            <path d="M47 104 L44 126" stroke="#140d14" stroke-width="8" />
            <path d="M47 104 L44 126" stroke="#f59e0b" stroke-width="4" />
            <path d="M32 127 Q43 123.5 54 127" stroke="#140d14" stroke-width="8" fill="none" />
            <path d="M32 127 Q43 123.5 54 127" stroke="#facc15" stroke-width="4" fill="none" />
          </g>
        `,
      },
      {
        id: 'rightLeg',
        zIndex: 3,
        pivotX: 71,
        pivotY: 106,
        svgPaths: `
          <g stroke-linecap="round" stroke-linejoin="round">
            <path d="M71 104 L74 126" stroke="#140d14" stroke-width="8" />
            <path d="M71 104 L74 126" stroke="#f59e0b" stroke-width="4" />
            <path d="M62 127 Q73 123.5 85 127" stroke="#140d14" stroke-width="8" fill="none" />
            <path d="M62 127 Q73 123.5 85 127" stroke="#facc15" stroke-width="4" fill="none" />
          </g>
        `,
      },
      {
        // Plump 3/4 feathered body in bold flat-cel denim overalls
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 88,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <ellipse cx="60" cy="86" rx="26.5" ry="22.5" fill="url(#rig-chicken-feather)" />
            <path d="M36 82 L84 82 L81.5 105 Q60 112 38.5 105 Z" fill="url(#rig-chicken-denim)" />
            <rect x="42.5" y="68.5" width="8.5" height="16.5" rx="2" fill="url(#rig-chicken-denim)" stroke-width="2.4" />
            <rect x="66.5" y="68.5" width="8.5" height="16.5" rx="2" fill="url(#rig-chicken-denim)" stroke-width="2.4" />
            <circle cx="46.8" cy="83.5" r="2.9" fill="#facc15" stroke-width="1.7" />
            <circle cx="70.8" cy="83.5" r="2.9" fill="#facc15" stroke-width="1.7" />
            <path d="M49 91 L68 91 L67 100 Q58.5 102.5 50 100 Z" fill="#1d4ed8" stroke-width="2" />
            <line x1="40" y1="102" x2="80" y2="102" stroke="#93c5fd" stroke-width="1.3" stroke-dasharray="2.4 1.8" />
          </g>
        `,
      },
      {
        id: 'leftArm',
        zIndex: 5,
        pivotX: 36,
        pivotY: 82,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M38 76 Q14 72 16 91 Q26 98 38 90 Z" fill="url(#rig-chicken-feather)" />
            <path d="M22 85 Q27 84 31 87" stroke="#b8ab96" stroke-width="2.2" stroke-linecap="round" fill="none" />
          </g>
        `,
      },
      {
        id: 'rightArm',
        zIndex: 5,
        pivotX: 84,
        pivotY: 82,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M82 76 Q106 72 104 91 Q94 98 82 90 Z" fill="url(#rig-chicken-feather)" />
            <path d="M98 85 Q93 84 89 87" stroke="#b8ab96" stroke-width="2.2" stroke-linecap="round" fill="none" />
          </g>
        `,
      },
      {
        // 3/4 Chicken head + tilted barn-yard trucker cap + red comb
        id: 'head',
        zIndex: 7,
        pivotX: 58,
        pivotY: 54,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M56 29 Q60 18 67 24 Q72 20 72 30 Z" fill="url(#rig-chicken-red)" />
            <ellipse cx="58" cy="52" rx="20.5" ry="19.5" fill="url(#rig-chicken-feather)" />
            <path d="M38 41.5 Q58 22 80 41.5 Z" fill="url(#rig-chicken-red)" />
            <path d="M47 35.5 Q58 31 69 35.5" stroke="#ffffff" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.7" />
            <path d="M26 41.5 L57 41.5 L54 47.5 L24 46.5 Z" fill="#991b1b" />
          </g>
        `,
      },
      {
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 58,
        pivotY: 54,
        svgPaths: `
          <ellipse cx="47.5" cy="51.5" rx="3.4" ry="4.5" fill="#140d14" />
          <ellipse cx="63.5" cy="51.5" rx="3.4" ry="4.5" fill="#140d14" />
          <circle cx="46.5" cy="49.8" r="1.2" fill="#ffffff" />
          <circle cx="62.5" cy="49.8" r="1.2" fill="#ffffff" />
          <path d="M42.5 46 L51.5 48 M68.5 46 L59.5 48" stroke="#140d14" stroke-width="2.6" stroke-linecap="round" />
          <polygon points="33,58 50,54.5 48,64" fill="url(#rig-chicken-beak)" stroke="#140d14" stroke-width="2.6" stroke-linejoin="round" />
          <ellipse cx="52.5" cy="66.5" rx="4.2" ry="5.2" fill="url(#rig-chicken-red)" stroke="#140d14" stroke-width="2.3" />
        `,
      },
      {
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 58,
        pivotY: 54,
        svgPaths: `
          <ellipse cx="47.5" cy="50.5" rx="3.5" ry="4.6" fill="#140d14" />
          <ellipse cx="63.5" cy="50.5" rx="3.5" ry="4.6" fill="#140d14" />
          <circle cx="46.5" cy="48.8" r="1.2" fill="#ffffff" />
          <circle cx="62.5" cy="48.8" r="1.2" fill="#ffffff" />
          <polygon points="31,56 50,52.5 48,59.5" fill="url(#rig-chicken-beak)" stroke="#140d14" stroke-width="2.6" stroke-linejoin="round" />
          <polygon points="34,62 50,59.5 48,67" fill="#d97706" stroke="#140d14" stroke-width="2.5" stroke-linejoin="round" />
        `,
      },
      {
        id: 'faceAttack',
        zIndex: 8,
        pivotX: 58,
        pivotY: 54,
        svgPaths: `
          <polygon points="43,48 53,51 45,54.5" fill="#facc15" stroke="#140d14" stroke-width="2" stroke-linejoin="round" />
          <polygon points="68,48 58,51 66,54.5" fill="#facc15" stroke="#140d14" stroke-width="2" stroke-linejoin="round" />
          <circle cx="47.5" cy="51.2" r="1.5" fill="#140d14" />
          <circle cx="63.5" cy="51.2" r="1.5" fill="#140d14" />
          <polygon points="29,55 50,52 48,59.5" fill="url(#rig-chicken-beak)" stroke="#140d14" stroke-width="2.6" stroke-linejoin="round" />
          <polygon points="33,63.5 50,59.5 48,68" fill="#b45309" stroke="#140d14" stroke-width="2.5" stroke-linejoin="round" />
        `,
      },
      {
        id: 'faceHurt',
        zIndex: 8,
        pivotX: 58,
        pivotY: 54,
        svgPaths: `
          <path d="M43 48.5 L50.5 51.5 L43 54.5 M68 48.5 L60.5 51.5 L68 54.5" fill="none" stroke="#140d14" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
          <polygon points="35,58 50,55.5 48,64" fill="url(#rig-chicken-beak)" stroke="#140d14" stroke-width="2.5" stroke-linejoin="round" />
        `,
      },
    ],
  },

  // 2. RICHIE BOY (Anchored on Grubba #340354 & Doopliss #343080)
  {
    id: 'enemy-richie',
    label: 'Richie Boy',
    category: 'enemy',
    viewBox: '0 0 120 140',
    strokeWidth: 3.1,
    stickerBorderWidth: 0,
    parts: [
      {
        id: 'leftLeg',
        zIndex: 2,
        pivotX: 48,
        pivotY: 102,
        svgPaths: `
          <defs>
            <linearGradient id="rig-richie-tux" x1="0" y1="0" x2="1" y2="0.1">
              <stop offset="0%" stop-color="#2c2c36" />
              <stop offset="68%" stop-color="#2c2c36" />
              <stop offset="68.1%" stop-color="#14141a" />
              <stop offset="100%" stop-color="#14141a" />
            </linearGradient>
            <linearGradient id="rig-richie-skin" x1="0" y1="0" x2="1" y2="0.15">
              <stop offset="0%" stop-color="#fed7aa" />
              <stop offset="72%" stop-color="#fed7aa" />
              <stop offset="72.1%" stop-color="#ebb07a" />
              <stop offset="100%" stop-color="#ebb07a" />
            </linearGradient>
            <linearGradient id="rig-richie-gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#facc15" />
              <stop offset="62%" stop-color="#facc15" />
              <stop offset="62.1%" stop-color="#ca8a04" />
              <stop offset="100%" stop-color="#ca8a04" />
            </linearGradient>
            <linearGradient id="rig-richie-sack" x1="0" y1="0" x2="1" y2="0.1">
              <stop offset="0%" stop-color="#22c55e" />
              <stop offset="66%" stop-color="#22c55e" />
              <stop offset="66.1%" stop-color="#15803d" />
              <stop offset="100%" stop-color="#15803d" />
            </linearGradient>
          </defs>
          <g stroke="#140d14" stroke-linejoin="round">
            <rect x="42" y="99" width="12.5" height="23" rx="3.5" fill="url(#rig-richie-tux)" />
            <path d="M35 126 Q46 119.5 56 125 Q57 130.5 46 131.5 Q34 130.5 35 126 Z" fill="url(#rig-richie-tux)" />
            <path d="M39 124.5 Q45 123 50 124.5" stroke="#a1a1aa" stroke-width="1.6" stroke-linecap="round" fill="none" />
          </g>
        `,
      },
      {
        id: 'rightLeg',
        zIndex: 3,
        pivotX: 70,
        pivotY: 102,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <rect x="64" y="99" width="12.5" height="23" rx="3.5" fill="url(#rig-richie-tux)" />
            <path d="M62 125 Q72 119.5 83 126 Q84 130.5 72 131.5 Q61 130.5 62 125 Z" fill="url(#rig-richie-tux)" />
            <path d="M68 124.5 Q73 123 79 124.5" stroke="#a1a1aa" stroke-width="1.6" stroke-linecap="round" fill="none" />
          </g>
        `,
      },
      {
        // Sleek 3/4 black tuxedo + crisp white vest V + crimson bow tie & rose
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 86,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M36 66 L84 66 L86 104 Q60 108 34 104 Z" fill="url(#rig-richie-tux)" />
            <polygon points="48,66 59,93 70,66" fill="#ffffff" stroke-width="2.3" />
            <polygon points="50.5,70 59,74 67.5,70 67.5,77.5 59,74 50.5,77.5" fill="#e1242b" stroke-width="1.9" />
            <circle cx="59" cy="74" r="2.2" fill="#f87171" stroke-width="1.3" />
            <circle cx="73" cy="79" r="3.9" fill="#ef4444" stroke-width="1.7" />
            <circle cx="72" cy="78" r="1.2" fill="#fecaca" stroke="none" />
          </g>
        `,
      },
      {
        id: 'leftArm',
        zIndex: 5,
        pivotX: 38,
        pivotY: 72,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M38 69 L22.5 88 L30.5 94.5 L42 78 Z" fill="url(#rig-richie-tux)" />
            <path d="M22 88 C18 90 17.5 95.5 21 98.5 C24 101 29.5 100 31.5 96.5 C33 93.8 31.5 89.5 28 88.5 Z" fill="url(#rig-richie-skin)" stroke-width="2.5" />
          </g>
        `,
      },
      {
        id: 'rightArm',
        zIndex: 5,
        pivotX: 82,
        pivotY: 72,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M82 69 L97 86 L89 92.5 L78 78 Z" fill="url(#rig-richie-tux)" />
            <path d="M97.5 86 C101.5 88 102 93.5 98.5 96.5 C95.5 99 90 98 88 94.5 C86.5 91.8 88 87.5 91.5 86.5 Z" fill="url(#rig-richie-skin)" stroke-width="2.5" />
          </g>
        `,
      },
      {
        // Snobby 3/4 VIP head + tilted tall top hat with gold band
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 50,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <ellipse cx="60" cy="50.5" rx="20.5" ry="19.5" fill="url(#rig-richie-skin)" />
            <path d="M42 10 L76 10 L74.5 34 L44.5 34 Z" fill="url(#rig-richie-tux)" />
            <line x1="49" y1="13" x2="49" y2="25" stroke="#71717a" stroke-width="2.4" stroke-linecap="round" />
            <rect x="44" y="26" width="31" height="6.2" fill="url(#rig-richie-gold)" stroke-width="2" />
            <ellipse cx="59.5" cy="34.5" rx="28" ry="5.2" fill="url(#rig-richie-tux)" />
          </g>
        `,
      },
      {
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 60,
        pivotY: 50,
        svgPaths: `
          <circle cx="50.5" cy="49.5" r="6.3" fill="#bae6fd" fill-opacity="0.6" stroke="url(#rig-richie-gold)" stroke-width="2.9" />
          <path d="M47.5 46.5 Q49.5 45 52.5 46.5" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" fill="none" />
          <line x1="44.2" y1="53.5" x2="42" y2="66.5" stroke="#eab308" stroke-width="1.9" stroke-linecap="round" />
          <circle cx="50.5" cy="49.5" r="2.6" fill="#140d14" />
          <circle cx="67.5" cy="49.5" r="2.6" fill="#140d14" />
          <path d="M63.5 44 L72.5 45.5" stroke="#140d14" stroke-width="2.4" stroke-linecap="round" />
          <path d="M51.5 59.5 Q61.5 56.5 69.5 60.5" stroke="#140d14" stroke-width="2.8" fill="none" stroke-linecap="round" />
        `,
      },
      {
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 60,
        pivotY: 50,
        svgPaths: `
          <circle cx="50.5" cy="49" r="6.3" fill="#bae6fd" fill-opacity="0.6" stroke="url(#rig-richie-gold)" stroke-width="2.9" />
          <circle cx="50.5" cy="49" r="2.6" fill="#140d14" />
          <circle cx="67.5" cy="49" r="2.6" fill="#140d14" />
          <ellipse cx="59.5" cy="60" rx="5.8" ry="4.2" fill="#140d14" />
          <ellipse cx="59.5" cy="61.5" rx="3.2" ry="1.8" fill="#f43f5e" />
        `,
      },
      {
        id: 'faceAttack',
        zIndex: 8,
        pivotX: 60,
        pivotY: 50,
        svgPaths: `
          <circle cx="50.5" cy="49" r="6.3" fill="#fef08a" fill-opacity="0.7" stroke="url(#rig-richie-gold)" stroke-width="2.9" />
          <path d="M45 43.5 L55 46.5 M73 43.5 L63 46.5" stroke="#140d14" stroke-width="2.8" stroke-linecap="round" />
          <circle cx="50.5" cy="49.5" r="2.6" fill="#140d14" />
          <circle cx="67.5" cy="49.5" r="2.6" fill="#140d14" />
          <path d="M50 58.5 Q59.5 64.5 69 58.5 L67 63 Q59.5 65.5 52 63 Z" fill="#ffffff" stroke="#140d14" stroke-width="2" stroke-linejoin="round" />
        `,
      },
      {
        id: 'faceHurt',
        zIndex: 8,
        pivotX: 60,
        pivotY: 50,
        svgPaths: `
          <circle cx="50.5" cy="50.5" r="6.3" fill="#bae6fd" fill-opacity="0.55" stroke="url(#rig-richie-gold)" stroke-width="2.8" />
          <path d="M46.5 47.5 L53.5 50.5 L46.5 53.5 M71.5 47.5 L64.5 50.5 L71.5 53.5" fill="none" stroke="#140d14" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M53 61 Q59.5 57.5 66 61" stroke="#140d14" stroke-width="2.6" fill="none" stroke-linecap="round" />
        `,
      },
      {
        // Plump flat-cel $ money sack parented to leftArm
        id: 'frontProp',
        parentId: 'leftArm',
        zIndex: 9,
        pivotX: 25,
        pivotY: 92,
        svgPaths: `
          <g data-part="richie-money-sack">
            <path d="M18 83 Q30 89 30 104 Q30 116 19.5 116 Q9 116 9 104 Q9 89 18 83 Z" fill="url(#rig-richie-sack)" stroke="#140d14" stroke-width="2.9" stroke-linejoin="round" />
            <path d="M14 80.5 L25 80.5 L22 87.5 L17 87.5 Z" fill="#15803d" stroke="#140d14" stroke-width="2.3" stroke-linejoin="round" />
            <line x1="15.5" y1="87.5" x2="23.5" y2="87.5" stroke="#facc15" stroke-width="2.8" stroke-linecap="round" />
            <text x="19.5" y="106.5" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-size="15.5" font-weight="900" fill="#fef08a" stroke="#140d14" stroke-width="2.4" paint-order="stroke fill">$</text>
          </g>
        `,
      },
    ],
  },

  // 3. SLUMLORD PIGGIE (Anchored on Lord Crump #337519 & Macho Grubba #340360)
  {
    id: 'enemy-piggie',
    label: 'Slumlord Piggie',
    category: 'enemy',
    viewBox: '0 0 120 140',
    strokeWidth: 3.2,
    stickerBorderWidth: 0,
    parts: [
      {
        id: 'leftLeg',
        zIndex: 2,
        pivotX: 43,
        pivotY: 106,
        svgPaths: `
          <defs>
            <linearGradient id="rig-piggie-suit" x1="0" y1="0" x2="1" y2="0.1">
              <stop offset="0%" stop-color="#3f3f4a" />
              <stop offset="68%" stop-color="#3f3f4a" />
              <stop offset="68.1%" stop-color="#22222a" />
              <stop offset="100%" stop-color="#22222a" />
            </linearGradient>
            <linearGradient id="rig-piggie-skin" x1="0" y1="0" x2="1" y2="0.15">
              <stop offset="0%" stop-color="#f9a8d4" />
              <stop offset="70%" stop-color="#f9a8d4" />
              <stop offset="70.1%" stop-color="#ec4899" />
              <stop offset="100%" stop-color="#ec4899" />
            </linearGradient>
            <linearGradient id="rig-piggie-crown" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#facc15" />
              <stop offset="62%" stop-color="#facc15" />
              <stop offset="62.1%" stop-color="#ca8a04" />
              <stop offset="100%" stop-color="#ca8a04" />
            </linearGradient>
          </defs>
          <g stroke="#140d14" stroke-linejoin="round">
            <rect x="33" y="101" width="19" height="23" rx="4.5" fill="url(#rig-piggie-suit)" />
            <ellipse cx="42.5" cy="127" rx="13.5" ry="6.2" fill="#18181f" />
          </g>
        `,
      },
      {
        id: 'rightLeg',
        zIndex: 3,
        pivotX: 77,
        pivotY: 106,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <rect x="68" y="101" width="19" height="23" rx="4.5" fill="url(#rig-piggie-suit)" />
            <ellipse cx="77.5" cy="127" rx="13.5" ry="6.2" fill="#18181f" />
          </g>
        `,
      },
      {
        // Barrel-belly Lord Crump heavyweight slumlord suit + red power tie
        id: 'torso',
        zIndex: 4,
        pivotX: 60,
        pivotY: 86,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <ellipse cx="60" cy="88" rx="35.5" ry="26" fill="url(#rig-piggie-suit)" />
            <path d="M39 71 L39 105 M81 71 L81 105" stroke="#71717a" stroke-width="1.6" />
            <polygon points="46,65 59,97 72,65" fill="#ffffff" stroke-width="2.4" />
            <polygon points="55.5,67 62.5,67 64.5,92 59,99.5 53.5,92" fill="#e1242b" stroke-width="2.2" />
            <circle cx="46.5" cy="96.5" r="3.4" fill="url(#rig-piggie-crown)" stroke-width="1.6" />
            <circle cx="71.5" cy="96.5" r="3.4" fill="url(#rig-piggie-crown)" stroke-width="1.6" />
          </g>
        `,
      },
      {
        id: 'leftArm',
        zIndex: 5,
        pivotX: 27,
        pivotY: 78,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M29 74 L9.5 90 L18.5 99 L35 86 Z" fill="url(#rig-piggie-suit)" />
            <path d="M12 89 C7 91 6.5 98 11 101.5 C15 104 21 102.5 22.5 98.5 C24 94.5 21.5 89 17 88.5 Z" fill="url(#rig-piggie-skin)" stroke-width="2.7" />
          </g>
        `,
      },
      {
        id: 'rightArm',
        zIndex: 5,
        pivotX: 93,
        pivotY: 78,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <path d="M91 74 L110.5 90 L101.5 99 L85 86 Z" fill="url(#rig-piggie-suit)" />
            <path d="M108 89 C113 91 113.5 98 109 101.5 C105 104 99 102.5 97.5 98.5 C96 94.5 98.5 89 103 88.5 Z" fill="url(#rig-piggie-skin)" stroke-width="2.7" />
          </g>
        `,
      },
      {
        // Wide pig head + crooked ruby-studded gold crown
        id: 'head',
        zIndex: 7,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <g stroke="#140d14" stroke-linejoin="round">
            <polygon points="34,36 40,18 52,32" fill="url(#rig-piggie-skin)" />
            <polygon points="86,36 80,18 68,32" fill="url(#rig-piggie-skin)" />
            <ellipse cx="60" cy="48.5" rx="25" ry="20.5" fill="url(#rig-piggie-skin)" />
            <g transform="translate(50, 12) rotate(12)">
              <polygon points="0,18 4,3.5 12,12 18,1.5 24,12 32,4.5 30,18" fill="url(#rig-piggie-crown)" stroke-width="2.6" />
              <circle cx="16" cy="12.5" r="2.7" fill="#e1242b" stroke-width="1.3" />
              <circle cx="8" cy="13.5" r="1.8" fill="#38bdf8" stroke-width="1.1" />
              <circle cx="24" cy="13.5" r="1.8" fill="#38bdf8" stroke-width="1.1" />
            </g>
          </g>
        `,
      },
      {
        id: 'faceNeutral',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <line x1="40" y1="38.5" x2="53.5" y2="43" stroke="#140d14" stroke-width="3.4" stroke-linecap="round" />
          <line x1="79" y1="38.5" x2="65.5" y2="43" stroke="#140d14" stroke-width="3.4" stroke-linecap="round" />
          <circle cx="47.5" cy="45" r="3.1" fill="#140d14" />
          <circle cx="71.5" cy="45" r="3.1" fill="#140d14" />
          <circle cx="46.6" cy="43.8" r="1.1" fill="#ffffff" />
          <circle cx="70.6" cy="43.8" r="1.1" fill="#ffffff" />
          <ellipse cx="59.5" cy="53.5" rx="11.5" ry="7.8" fill="#f472b6" stroke="#140d14" stroke-width="2.7" />
          <ellipse cx="55.5" cy="53.5" rx="2.3" ry="3.3" fill="#140d14" />
          <ellipse cx="63.5" cy="53.5" rx="2.3" ry="3.3" fill="#140d14" />
          <path d="M52.5 63.5 Q59.5 61 66.5 63.5" stroke="#140d14" stroke-width="2.6" stroke-linecap="round" fill="none" />
        `,
      },
      {
        id: 'faceTalk',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <line x1="40" y1="37.5" x2="53.5" y2="42" stroke="#140d14" stroke-width="3.4" stroke-linecap="round" />
          <line x1="79" y1="37.5" x2="65.5" y2="42" stroke="#140d14" stroke-width="3.4" stroke-linecap="round" />
          <circle cx="47.5" cy="44" r="3.2" fill="#140d14" />
          <circle cx="71.5" cy="44" r="3.2" fill="#140d14" />
          <ellipse cx="59.5" cy="51.5" rx="11.5" ry="7.2" fill="#f472b6" stroke="#140d14" stroke-width="2.7" />
          <ellipse cx="55.5" cy="51.5" rx="2.2" ry="3" fill="#140d14" />
          <ellipse cx="63.5" cy="51.5" rx="2.2" ry="3" fill="#140d14" />
          <path d="M50.5 61 Q59.5 68 68.5 61 Z" fill="#140d14" stroke="#140d14" stroke-width="1.9" stroke-linejoin="round" />
          <ellipse cx="59.5" cy="64.5" rx="4.2" ry="1.8" fill="#fb7185" />
        `,
      },
      {
        id: 'faceAttack',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <polygon points="41,40 54,44 45,48" fill="#facc15" stroke="#140d14" stroke-width="2.2" stroke-linejoin="round" />
          <polygon points="78,40 65,44 74,48" fill="#facc15" stroke="#140d14" stroke-width="2.2" stroke-linejoin="round" />
          <circle cx="48" cy="44.5" r="1.7" fill="#dc2626" />
          <circle cx="71" cy="44.5" r="1.7" fill="#dc2626" />
          <ellipse cx="59.5" cy="52" rx="11.5" ry="7.4" fill="#f472b6" stroke="#140d14" stroke-width="2.7" />
          <ellipse cx="55.5" cy="52" rx="2.3" ry="3.2" fill="#140d14" />
          <ellipse cx="63.5" cy="52" rx="2.3" ry="3.2" fill="#140d14" />
          <path d="M49 61 L53 66 L57 62 L62 66 L66 62 L70 61 L68 67 Q59.5 69 51 67 Z" fill="#ffffff" stroke="#140d14" stroke-width="1.8" stroke-linejoin="round" />
        `,
      },
      {
        id: 'faceHurt',
        zIndex: 8,
        pivotX: 60,
        pivotY: 48,
        svgPaths: `
          <path d="M42 40.5 L51 44.5 L42 48.5 M77 40.5 L68 44.5 L77 48.5" fill="none" stroke="#140d14" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
          <ellipse cx="59.5" cy="53.5" rx="11" ry="7.2" fill="#f472b6" stroke="#140d14" stroke-width="2.6" />
          <ellipse cx="55.5" cy="53.5" rx="2.1" ry="2.8" fill="#140d14" />
          <ellipse cx="63.5" cy="53.5" rx="2.1" ry="2.8" fill="#140d14" />
          <path d="M53 64 Q59.5 60 66 64" stroke="#140d14" stroke-width="2.5" fill="none" stroke-linecap="round" />
        `,
      },
    ],
  },
];
