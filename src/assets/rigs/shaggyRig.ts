import type { PaperRigSpec } from '../../types/game';
import { HATCHETMAN_EMBLEM_WHITE_DATA_URI } from './hatchetmanEmblems';

/**
 * Shaggy 2 Dope Partner Rig — Athletic 3/4 Paper Mario TTYD Flat-Cel Cutout
 * Anchored on PMTTYD Luigi (#320886), Koops (#335324), and Goombella (#335318):
 * - Leaner, taller agile partner silhouette contrasting Violent J's broad Glitz Pit heavyweight mass
 * - Authentic flat-cel paper cutout: bold #140d14 ink (3.1px), crisp 2-tone cel planes, zero white sticker halo
 * - Crimson & black hockey jersey w/ white 600DPI Hatchetman emblem, baggy charcoal cargo shorts + chain,
 *   stepped black/crimson high-top kicks, wild brown dreadlocks, and parented split-layer Faygo grip
 */
export const SHAGGY_2_DOPE_RIG: PaperRigSpec = {
  id: 'partner-shaggy-2-dope',
  label: 'Shaggy 2 Dope (Crimson Jersey)',
  category: 'party',
  viewBox: '0 0 120 140',
  strokeWidth: 3.1,
  stickerBorderWidth: 0,
  parts: [
    {
      id: 'backProp',
      zIndex: 1,
      pivotX: 60,
      pivotY: 70,
      svgPaths: `
        <defs>
          <linearGradient id="rig-shaggy-face" x1="0" y1="0" x2="1" y2="0.1">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="76%" stop-color="#ffffff" />
            <stop offset="76.1%" stop-color="#e5e0ec" />
            <stop offset="100%" stop-color="#e5e0ec" />
          </linearGradient>
          <linearGradient id="rig-shaggy-dread" x1="0" y1="0" x2="1" y2="0.2">
            <stop offset="0%" stop-color="#7c4521" />
            <stop offset="64%" stop-color="#7c4521" />
            <stop offset="64.1%" stop-color="#482510" />
            <stop offset="100%" stop-color="#482510" />
          </linearGradient>
          <linearGradient id="rig-shaggy-crimson" x1="0" y1="0" x2="1" y2="0.15">
            <stop offset="0%" stop-color="#e1242b" />
            <stop offset="68%" stop-color="#e1242b" />
            <stop offset="68.1%" stop-color="#9b151b" />
            <stop offset="100%" stop-color="#9b151b" />
          </linearGradient>
          <linearGradient id="rig-shaggy-charcoal" x1="0" y1="0" x2="1" y2="0.1">
            <stop offset="0%" stop-color="#383842" />
            <stop offset="66%" stop-color="#383842" />
            <stop offset="66.1%" stop-color="#1e1e26" />
            <stop offset="100%" stop-color="#1e1e26" />
          </linearGradient>
          <linearGradient id="rig-shaggy-glove" x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="70%" stop-color="#ffffff" />
            <stop offset="70.1%" stop-color="#dad6e2" />
            <stop offset="100%" stop-color="#dad6e2" />
          </linearGradient>
          <linearGradient id="rig-shaggy-tongue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fb7185" />
            <stop offset="62%" stop-color="#fb7185" />
            <stop offset="62.1%" stop-color="#be123c" />
            <stop offset="100%" stop-color="#be123c" />
          </linearGradient>
          <linearGradient id="rig-shaggy-faygo" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#22c55e" />
            <stop offset="62%" stop-color="#22c55e" />
            <stop offset="62.1%" stop-color="#15803d" />
            <stop offset="100%" stop-color="#15803d" />
          </linearGradient>
          <linearGradient id="rig-shaggy-kicks" x1="0" y1="0" x2="1" y2="0.15">
            <stop offset="0%" stop-color="#26262e" />
            <stop offset="66%" stop-color="#26262e" />
            <stop offset="66.1%" stop-color="#111116" />
            <stop offset="100%" stop-color="#111116" />
          </linearGradient>
          <pattern id="rig-shaggy-mesh" width="4.5" height="4.5" patternUnits="userSpaceOnUse">
            <circle cx="1.2" cy="1.2" r="0.6" fill="#7f1d1d" opacity="0.45" />
            <circle cx="3.45" cy="3.45" r="0.6" fill="#7f1d1d" opacity="0.45" />
          </pattern>
          <clipPath id="rig-shaggy-emblem-clip">
            <circle cx="62" cy="85" r="13.8" />
          </clipPath>
        </defs>
        <path data-part="jersey-collar-back" d="M46 63 Q60 59 74 63 L72 70 L48 70 Z" fill="#18181f" stroke="#140d14" stroke-linejoin="round" />
      `,
    },
    {
      // Wild swept brown dreadlocks framing an agile 3/4 silhouette
      id: 'backHair',
      zIndex: 2,
      pivotX: 60,
      pivotY: 36,
      svgPaths: `
        <g data-part="shaggy-dreadlocks-back" stroke="#140d14" stroke-linejoin="round">
          <path d="M 38 20 C 22 19 14 31 15 47 C 16 56 20 63 26 64 C 31 64 33 58 32 50 C 31 40 35 32 42 28 Z" fill="url(#rig-shaggy-dread)" />
          <path d="M 34 34 C 21 38 18 50 22 62 C 25 68 32 68 35 62 C 38 55 38 47 41 41 Z" fill="url(#rig-shaggy-dread)" />
          <path d="M 43 14 C 31 9 21 17 22 29 C 23 35 30 38 36 35 C 40 33 44 26 46 21 Z" fill="url(#rig-shaggy-dread)" />
          <path d="M 81 20 C 96 19 105 31 104 47 C 103 56 99 63 93 64 C 88 64 86 58 87 50 C 88 40 84 32 77 28 Z" fill="url(#rig-shaggy-dread)" />
          <path d="M 85 34 C 98 38 101 50 97 62 C 94 68 87 68 84 62 C 81 55 81 47 78 41 Z" fill="url(#rig-shaggy-dread)" />
          <path d="M 76 14 C 88 9 98 17 97 29 C 96 35 89 38 83 35 C 79 33 75 26 73 21 Z" fill="url(#rig-shaggy-dread)" />
          <path d="M 22 35 Q 19 45 23 55 M 97 35 Q 100 45 96 55" fill="none" stroke="#a8673a" stroke-width="1.6" stroke-linecap="round" />
          <path d="M 18 48 L 29 50 L 28.5 54 L 18.2 52 Z" fill="#18181f" stroke-width="1.9" />
          <path d="M 90 50 L 101 48 L 101.2 52 L 90.5 54 Z" fill="#18181f" stroke-width="1.9" />
        </g>
      `,
    },
    {
      // Far (left) charcoal cargo short leg + chain + stepped high-top sneaker
      id: 'leftLeg',
      zIndex: 3,
      pivotX: 48,
      pivotY: 102,
      svgPaths: `
        <g stroke="#140d14" stroke-linejoin="round">
          <g data-part="charcoal-cargos">
            <path d="M 38 97 L 58 98 L 57 119 L 36.5 118 Z" fill="url(#rig-shaggy-charcoal)" />
            <path d="M 38.2 104 L 47 104.8 L 46.4 114 L 37.6 113.4 Z" fill="#18181f" stroke-width="1.9" />
            <line x1="38.2" y1="115.6" x2="55.8" y2="116.4" stroke="#a1a1aa" stroke-width="1.4" stroke-dasharray="2.4 1.8" />
            <path d="M 37.8 99 Q 33.8 106 39.2 110.5" fill="none" stroke="#e4e4e7" stroke-width="2.1" stroke-dasharray="2.2 1.6" />
          </g>
          <path d="M 36 120 Q 47 115.5 57.5 120.5 Q 60.5 127 56.5 132.8 Q 45.5 134.8 34.5 132.8 Q 31 126.5 36 120 Z" fill="url(#rig-shaggy-kicks)" />
          <path d="M 35 128.8 Q 46 130.8 57 128.8 L 56 132.8 Q 45.5 134.2 35.5 132.8 Z" fill="#ffffff" stroke-width="1.7" />
          <path d="M 43 121.5 L 51 122.4 M 44 124.2 L 52 125.2" stroke="#e1242b" stroke-width="2" stroke-linecap="round" />
        </g>
      `,
    },
    {
      // Near (right) charcoal cargo short leg + forward stepped high-top sneaker
      id: 'rightLeg',
      zIndex: 4,
      pivotX: 72,
      pivotY: 102,
      svgPaths: `
        <g stroke="#140d14" stroke-linejoin="round">
          <g data-part="charcoal-cargos">
            <path d="M 61 98 L 82 97 L 83.5 118 L 62.5 119 Z" fill="url(#rig-shaggy-charcoal)" />
            <path d="M 72.5 104.2 L 81.5 103.6 L 82.2 113.2 L 73.2 113.8 Z" fill="#18181f" stroke-width="1.9" />
            <line x1="63.8" y1="116.4" x2="81.8" y2="115.4" stroke="#a1a1aa" stroke-width="1.4" stroke-dasharray="2.4 1.8" />
          </g>
          <path d="M 64 120.5 Q 76 115.5 88.5 121 Q 92 127 87.5 133 Q 75.5 135 64 133 Q 61 127 64 120.5 Z" fill="url(#rig-shaggy-kicks)" />
          <path d="M 64 129 Q 76.5 131 88.5 129 L 87.5 133 Q 75.5 134.4 65 133 Z" fill="#ffffff" stroke-width="1.7" />
          <path d="M 75.5 121.8 L 83 122.8 M 76.5 124.4 L 84 125.4" stroke="#e1242b" stroke-width="2" stroke-linecap="round" />
        </g>
      `,
    },
    {
      // Leaner athletic 3/4 Crimson & Black Hockey Jersey contrasting Violent J's wide torso
      id: 'torso',
      zIndex: 5,
      pivotX: 60,
      pivotY: 85,
      svgPaths: `
        <g data-part="shaggy-crimson-jersey" stroke="#140d14" stroke-linejoin="round">
          <path d="M 38 65 C 47 61 73 61 82 65 C 86 71 87 92 85 102 C 74 106 46 106 35 102 C 33 92 34 71 38 65 Z" fill="url(#rig-shaggy-crimson)" />
          <path d="M 38 65 C 47 61 73 61 82 65 C 86 71 87 92 85 102 C 74 106 46 106 35 102 C 33 92 34 71 38 65 Z" fill="url(#rig-shaggy-mesh)" stroke="none" />
          <path d="M 38 65 C 47 61 73 61 82 65 L 84 73.5 Q 60 70.5 36 73.5 Z" fill="#18181f" stroke-width="2.5" />
          <path d="M 35.5 97 Q 60 101 84.5 97" fill="none" stroke="#18181f" stroke-width="3.6" />
          <path d="M 36 94 Q 60 98 84 94" fill="none" stroke="#ffffff" stroke-width="1.6" />
          <path d="M 51 64 Q 61.5 72.5 72 64" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" />
          <image data-part="actual-hatchetman-logo-white" data-source="hatchetman-emblem-white.png" href="${HATCHETMAN_EMBLEM_WHITE_DATA_URI}" x="47.5" y="70.5" width="29" height="29" clip-path="url(#rig-shaggy-emblem-clip)" preserveAspectRatio="xMidYMid meet" />
        </g>
      `,
    },
    {
      // Far (left) hockey sleeve + splayed 5-finger flat-cel cartoon glove
      id: 'leftArm',
      zIndex: 6,
      pivotX: 38,
      pivotY: 72,
      svgPaths: `
        <g stroke="#140d14" stroke-linejoin="round">
          <path d="M 38 67.5 L 22 84.5 L 31 91.5 L 42 77 Z" fill="url(#rig-shaggy-crimson)" />
          <path d="M 27 78.5 L 35 85.5" stroke="#18181f" stroke-width="3.2" stroke-linecap="round" />
          <path d="M 24.5 81.5 L 32.5 88.5" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" />
          <path data-part="splayed-glove" d="M 24.5 87.5 L 19.5 81.8 C 17.7 80.3 15.3 82 16.5 84.3 L 19.7 88.5 L 12.7 86.2 C 10.3 85.6 9.3 88.6 11.7 89.8 L 18.1 92.2 L 11.1 92.8 C 8.9 93.2 9.3 96.4 11.9 96.4 L 18.5 95.8 L 13.9 99.6 C 12.1 101.2 14.1 103.6 16.3 102 L 21.7 98 L 20.5 102.4 C 19.9 104.6 22.9 105.2 24.1 103 L 26.9 96.8 C 28.9 94 28.5 90 24.5 87.5 Z" fill="url(#rig-shaggy-glove)" stroke-width="2.4" />
        </g>
      `,
    },
    {
      // PARENT BONE: Right sleeve + back palm BEHIND Faygo bottle
      id: 'rightArm',
      zIndex: 7,
      pivotX: 79,
      pivotY: 72,
      svgPaths: `
        <g stroke="#140d14" stroke-linejoin="round">
          <path d="M 80 68 C 87 69 93.5 75.5 97.5 83.5 L 89 89.2 C 85.8 84 82.5 80 78.5 77.8 Z" fill="url(#rig-shaggy-crimson)" />
          <path d="M 85.5 82.5 L 93.5 76.5" stroke="#18181f" stroke-width="3.2" stroke-linecap="round" />
          <path d="M 87.8 85.6 L 95.8 79.6" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" />
          <g data-part="grip-palm-back">
            <path d="M 88.2 86.5 L 96.6 81.6 L 99 85 L 90.8 90 Z" fill="url(#rig-shaggy-glove)" stroke-width="2.5" />
            <ellipse cx="95.2" cy="89" rx="6.6" ry="5.9" fill="url(#rig-shaggy-glove)" stroke-width="2.7" />
          </g>
        </g>
      `,
    },
    {
      // CHILD OF rightArm: Flat-cel OPEN/UNCAPPED 2-Liter Faygo Moon Mist Bottle anchored inside palm (95, 89)
      id: 'frontProp',
      parentId: 'rightArm',
      zIndex: 8,
      pivotX: 95,
      pivotY: 89,
      svgPaths: `
        <g data-part="faygo-bottle" stroke="#140d14" stroke-linejoin="round">
          <path d="M 94.5 63.5 L 99.5 64.5 L 103.5 72 C 105.5 75.5 104.5 83 102.2 91 L 100.4 98.2 C 99.6 101 94.8 101.6 91.2 100.4 C 87.6 99.2 86.8 96.5 87.8 93.5 L 90.2 84.5 C 91.5 79 91.2 72.5 93.2 69 Z" fill="url(#rig-shaggy-faygo)" stroke-width="2.6" />
          <path d="M 93.2 69.5 Q 97.2 71.5 102.4 71.5 L 100.2 66.5 L 94.5 65.5 Z" fill="#fef08a" stroke="none" />
          <ellipse cx="97.2" cy="63.4" rx="3.4" ry="1.45" fill="#140d14" stroke="#140d14" stroke-width="1.5" />
          <ellipse cx="97.2" cy="63.1" rx="2.3" ry="0.95" fill="#dcfce7" stroke="none" />
          <path d="M 94.2 62.6 C 93.8 59.8 96.4 58.6 97.6 60.2 C 99.2 58.6 101.4 60.4 100.4 63.2 Z" fill="#fef08a" stroke="#140d14" stroke-width="1.5" />
          <path d="M 90.6 76.5 Q 97 78.6 103.8 78.2 L 102.2 86.2 Q 95.8 86.8 89 84.6 Z" fill="#e1242b" stroke-width="2" />
          <path d="M 90.2 79.4 Q 96.5 81.2 103.2 80.8 L 102.6 83.8 Q 96.2 84.2 89.6 82.4 Z" fill="#facc15" stroke="none" />
          <path d="M 94 71.5 L 92.6 76.5 M 90.8 87.5 L 89.4 95" fill="none" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round" />
          <g data-part="faygo-soda-spray" stroke="#140d14" stroke-width="1.8" stroke-linejoin="round">
            <path d="M 96.6 61.5 C 92.5 49 95.5 34 107.5 23 C 103.5 34 105.5 41 114.5 36 C 108.5 45 103.5 53 99.8 61.8 Z" fill="#bef264" />
            <path d="M 97.2 60.5 C 95.2 50 98.4 39 106.5 30 C 102.5 41 102.2 49 99.4 60.8 Z" fill="#fef08a" stroke="none" />
            <path d="M 97.8 59.2 C 97 51 99.6 44 104 37 C 101.5 46 101 52 99 59.8 Z" fill="#ffffff" stroke="none" />
            <path d="M 100.5 56 C 108 46 116 42 126 44 C 117 49 110 54 101.5 59.5 Z" fill="#86efac" />
            <circle cx="112" cy="21" r="3.6" fill="#fef08a" />
            <circle cx="121" cy="31" r="3.1" fill="#ffffff" />
            <circle cx="127" cy="42" r="2.7" fill="#86efac" />
            <circle cx="92" cy="37" r="2.8" fill="#ffffff" />
            <circle cx="101" cy="19" r="2.4" fill="#bef264" />
            <circle cx="116" cy="51" r="2.1" fill="#fef08a" />
          </g>
        </g>
      `,
    },
    {
      // CHILD OF rightArm: Curled flat-cel cartoon thumb + 4 fingers wrapping OVER Faygo bottle
      id: 'rightHandFront',
      parentId: 'rightArm',
      zIndex: 9,
      pivotX: 95,
      pivotY: 89,
      svgPaths: `
        <g data-part="grip-fingers-front" stroke="#140d14" stroke-linejoin="round">
          <path d="M 90.8 85 C 90.8 83.2 95.8 83.2 98.8 84.6 C 100 85.2 99.6 87.2 97.6 87.5 C 94.8 87.8 90.8 87.2 90.8 85 Z" fill="url(#rig-shaggy-glove)" stroke-width="2.3" />
          <path d="M 92.2 87 C 92.2 85.8 99.2 85.8 101 87 C 101.8 87.6 101.6 89.1 100.2 89.3 L 93.2 89.1 C 92.2 89 92 87.9 92.2 87 Z" fill="url(#rig-shaggy-glove)" stroke-width="2.2" />
          <path d="M 91.8 89.1 C 91.8 88 99.4 88 101.2 89.2 C 101.8 89.8 101.6 91.3 100 91.4 L 92.8 91.2 C 91.8 91.1 91.6 90 91.8 89.1 Z" fill="url(#rig-shaggy-glove)" stroke-width="2.2" />
          <path d="M 91.4 91.2 C 91.4 90.2 98.8 90.2 100.4 91.3 C 101 91.9 100.7 93.2 99.4 93.3 L 92.4 93.1 C 91.4 93 91.2 92 91.4 91.2 Z" fill="url(#rig-shaggy-glove)" stroke-width="2.2" />
          <path d="M 91 93.1 C 91 92.2 97.8 92.2 99.2 93.2 C 99.8 93.8 99.4 94.9 98.2 95 L 92.2 94.8 C 91.2 94.7 91 93.8 91 93.1 Z" fill="url(#rig-shaggy-glove)" stroke-width="2.2" />
          <line x1="97" y1="87.5" x2="96.8" y2="88.7" stroke="#140d14" stroke-width="1.4" />
          <line x1="96.8" y1="89.5" x2="96.6" y2="90.7" stroke="#140d14" stroke-width="1.4" />
          <line x1="96.4" y1="91.5" x2="96.2" y2="92.6" stroke="#140d14" stroke-width="1.4" />
        </g>
      `,
    },
    {
      // Sculpted slightly taller Luigi/Koops 3/4 head with protruding ears
      id: 'head',
      zIndex: 10,
      pivotX: 60,
      pivotY: 53,
      svgPaths: `
        <g data-part="ears" stroke="#140d14" stroke-linejoin="round">
          <path d="M 36 36 C 29 34 27 41 30 46 C 32 49 36 48 37 45 Z" fill="#e5e0ec" />
          <path d="M 84 36 C 91 34 93 41 90 46 C 88 49 84 48 83 45 Z" fill="url(#rig-shaggy-face)" />
        </g>
        <path data-part="skull-jaw" d="M 36 35 C 36 20 46 14 60 14 C 74 14 84 20 84 35 C 85 42 86 48 83 54 C 79 62 72 66 60 66 C 48 66 41 62 37 54 C 34 48 35 42 36 35 Z" fill="url(#rig-shaggy-face)" stroke="#140d14" stroke-linejoin="round" />
      `,
    },
    {
      id: 'faceNeutral',
      zIndex: 11,
      pivotX: 60,
      pivotY: 53,
      svgPaths: `
        <g data-part="shaggy-t-paint" fill="#140d14">
          <path d="M 36.5 33 C 37 20 46 15 55.5 15.5 L 55.5 27.5 L 52.5 34.5 L 44.5 30.5 C 40.5 33 39.5 40 40.5 47.5 L 36.8 48.5 C 35 43 35.5 38 36.5 33 Z" />
          <path d="M 83.5 33 C 83 20 74 15 64.5 15.5 L 64.5 27.5 L 67.5 34.5 L 75.5 30.5 C 79.5 33 80.5 40 79.5 47.5 L 83.2 48.5 C 85 43 84.5 38 83.5 33 Z" />
          <polygon points="57.5,28 62.5,28 60,36.8" />
        </g>
        <g data-part="shaggy-wicked-eyes">
          <polygon points="42,34.5 55.5,37 50.5,42.5 43,40" fill="#facc15" stroke="#140d14" stroke-width="2.2" stroke-linejoin="round" />
          <polygon points="78,34.5 64.5,37 69.5,42.5 77,40" fill="#facc15" stroke="#140d14" stroke-width="2.2" stroke-linejoin="round" />
          <circle cx="49.2" cy="38.4" r="2.1" fill="#dc2626" />
          <circle cx="70.8" cy="38.4" r="2.1" fill="#dc2626" />
          <circle cx="49.2" cy="38.4" r="1.0" fill="#140d14" />
          <circle cx="70.8" cy="38.4" r="1.0" fill="#140d14" />
        </g>
        <path data-part="nose-black-clown" d="M 60 39.5 C 63.5 41.3 64.5 45.5 60 46.5 C 55.5 45.5 56.5 41.3 60 39.5 Z" fill="#140d14" />
        <circle cx="58.8" cy="42.5" r="0.95" fill="#ffffff" />
        <g data-part="shaggy-smile-teeth">
          <path d="M 38.2 46.8 Q 48 52.2 60 50.2 Q 72 52.2 81.8 46.8 C 80.8 57.2 73 64.8 63.5 65.8 L 60 69.8 L 56.5 65.8 C 47 64.8 39.2 57.2 38.2 46.8 Z" fill="#140d14" />
          <path d="M 44.5 52.2 Q 60 57 75.5 52.2 Q 73 60.4 60 61 Q 47 60.4 44.5 52.2 Z" fill="#ffffff" stroke="#140d14" stroke-width="1.8" stroke-linejoin="round" />
          <path d="M 49 53.6 L 49 59.4 M 54 54.4 L 54 60.4 M 60 54.8 L 60 60.8 M 66 54.4 L 66 60.4 M 71 53.6 L 71 59.4" stroke="#140d14" stroke-width="1.5" stroke-linecap="round" />
        </g>
      `,
    },
    {
      id: 'faceTalk',
      zIndex: 11,
      pivotX: 60,
      pivotY: 53,
      svgPaths: `
        <g data-part="shaggy-t-paint" fill="#140d14">
          <path d="M 36.5 32.5 C 37 19.5 46 14.5 55.5 15 L 55.5 27 L 52.5 34 L 44.5 30 C 40.5 32.5 39.5 39.5 40.5 47 L 36.8 48 C 35 42.5 35.5 37.5 36.5 32.5 Z" />
          <path d="M 83.5 32.5 C 83 19.5 74 14.5 64.5 15 L 64.5 27 L 67.5 34 L 75.5 30 C 79.5 32.5 80.5 39.5 79.5 47 L 83.2 48 C 85 42.5 84.5 37.5 83.5 32.5 Z" />
          <polygon points="57.5,27.5 62.5,27.5 60,36.2" />
        </g>
        <g data-part="shaggy-wicked-eyes">
          <polygon points="42,33.8 55.5,36.2 50.5,41.8 43,39.2" fill="#facc15" stroke="#140d14" stroke-width="2.2" stroke-linejoin="round" />
          <polygon points="78,33.8 64.5,36.2 69.5,41.8 77,39.2" fill="#facc15" stroke="#140d14" stroke-width="2.2" stroke-linejoin="round" />
          <circle cx="49.2" cy="37.8" r="2.1" fill="#dc2626" />
          <circle cx="70.8" cy="37.8" r="2.1" fill="#dc2626" />
          <circle cx="49.2" cy="37.8" r="1.0" fill="#140d14" />
          <circle cx="70.8" cy="37.8" r="1.0" fill="#140d14" />
        </g>
        <path data-part="nose-black-clown" d="M 60 39 C 63.5 40.8 64.5 45 60 46 C 55.5 45 56.5 40.8 60 39 Z" fill="#140d14" />
        <g data-part="shaggy-smile-teeth">
          <path d="M 38.2 46.2 Q 48 51.8 60 49.8 Q 72 51.8 81.8 46.2 C 80.8 57.8 73 65.2 63.5 66.2 L 60 70 L 56.5 66.2 C 47 65.2 39.2 57.8 38.2 46.2 Z" fill="#140d14" />
          <path d="M 44.5 51.2 Q 60 54.4 75.5 51.2 L 73.5 56.8 Q 60 58.8 46.5 56.8 Z" fill="#ffffff" stroke="#140d14" stroke-width="1.6" stroke-linejoin="round" />
          <path d="M 49 52.2 L 49 56.6 M 54 53 L 54 57.4 M 60 53.4 L 60 57.8 M 66 53 L 66 57.4 M 71 52.2 L 71 56.6" stroke="#140d14" stroke-width="1.5" stroke-linecap="round" />
        </g>
        <g data-part="tongue-lolling">
          <path d="M 51.8 57.6 C 50.2 64.8 54 71.8 60 72 C 66 71.8 69.8 64.8 68.2 57.6 Z" fill="url(#rig-shaggy-tongue)" stroke="#140d14" stroke-width="2.1" />
          <path d="M 60 59.2 L 60 67.5" stroke="#881337" stroke-width="1.6" stroke-linecap="round" />
        </g>
      `,
    },
    {
      id: 'faceAttack',
      zIndex: 11,
      pivotX: 60,
      pivotY: 53,
      svgPaths: `
        <g data-part="shaggy-t-paint" fill="#140d14">
          <path d="M 36.5 32 C 37 19 46 14.5 56 15.5 L 56 29 L 53 35.5 L 44.5 31 C 40.5 33.5 39.5 40 40.5 47 L 36.8 48 C 35 42.5 35.5 37 36.5 32 Z" />
          <path d="M 83.5 32 C 83 19 74 14.5 64 15.5 L 64 29 L 67 35.5 L 75.5 31 C 79.5 33.5 80.5 40 79.5 47 L 83.2 48 C 85 42.5 84.5 37 83.5 32 Z" />
          <polygon points="57.5,28 62.5,28 60,37.5" />
        </g>
        <g data-part="shaggy-wicked-eyes">
          <polygon points="41,33.8 56,37.5 49.5,42.4 42,38.8" fill="#facc15" stroke="#140d14" stroke-width="2.2" stroke-linejoin="round" />
          <polygon points="79,33.8 64,37.5 70.5,42.4 78,38.8" fill="#facc15" stroke="#140d14" stroke-width="2.2" stroke-linejoin="round" />
          <circle cx="49.2" cy="38.4" r="2.2" fill="#dc2626" />
          <circle cx="70.8" cy="38.4" r="2.2" fill="#dc2626" />
        </g>
        <path data-part="nose-black-clown" d="M 60 39 C 63.5 40.8 64.5 45 60 46 C 55.5 45 56.5 40.8 60 39 Z" fill="#140d14" />
        <g data-part="wide-yell">
          <path d="M 37.5 45.8 Q 48 51.2 60 49.2 Q 72 51.2 82.5 45.8 C 81.5 58.2 73 65.8 63.5 66.5 L 60 70.2 L 56.5 66.5 C 47 65.8 38.5 58.2 37.5 45.8 Z" fill="#140d14" />
          <path d="M 44 51 L 47.5 56.6 L 51.5 51.8 L 56 56.6 L 60 51.8 L 64 56.6 L 68.5 51.8 L 72.5 56.6 L 76 51 Z" fill="#ffffff" stroke="#140d14" stroke-width="1.4" stroke-linejoin="round" />
          <path data-part="tongue-lolling" d="M 51.8 57.8 C 50.2 65.2 54 72.4 60.2 72.7 C 66.4 72 69.8 65.2 68.2 57.8 Z" fill="url(#rig-shaggy-tongue)" stroke="#140d14" stroke-width="2.1" />
        </g>
      `,
    },
    {
      id: 'faceHurt',
      zIndex: 11,
      pivotX: 60,
      pivotY: 53,
      svgPaths: `
        <g data-part="shaggy-t-paint" fill="#140d14">
          <path d="M 36.5 33 C 37 20 46 15 55.5 15.5 L 55.5 27.5 L 52.5 34 L 44.5 30.5 C 40.5 33 39.5 40 40.5 47.5 L 36.8 48.5 C 35 43 35.5 38 36.5 33 Z" />
          <path d="M 83.5 33 C 83 20 74 15 64.5 15.5 L 64.5 27.5 L 67.5 34 L 75.5 30.5 C 79.5 33 80.5 40 79.5 47.5 L 83.2 48.5 C 85 43 84.5 38 83.5 33 Z" />
          <polygon points="57.5,28 62.5,28 60,36" />
        </g>
        <path d="M 42.5 34.8 L 52.5 38.8 L 42.5 42.8 M 77.5 34.8 L 67.5 38.8 L 77.5 42.8" fill="none" stroke="#140d14" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        <path data-part="nose-black-clown" d="M 60 39.5 C 63.5 41.3 64.5 45.5 60 46.5 C 55.5 45.5 56.5 41.3 60 39.5 Z" fill="#140d14" />
        <path d="M 38.2 47.2 Q 48 52.2 60 50.2 Q 72 52.2 81.8 47.2 C 80.8 57.4 73 64.8 63.5 65.8 L 60 69.2 L 56.5 65.8 C 47 64.8 39.2 57.4 38.2 47.2 Z" fill="#140d14" />
        <path d="M 45.5 54.2 L 50.5 52.2 L 55.5 55.2 L 60 52.2 L 64.5 55.2 L 69.5 52.2 L 74.5 54.2 L 73.5 59.6 L 46.5 59.6 Z" fill="#ffffff" stroke="#140d14" stroke-width="1.6" stroke-linejoin="round" />
      `,
    },
    {
      // Wild spiked dreadlock crown framing the white forehead T-stripe
      id: 'frontHair',
      zIndex: 12,
      pivotX: 60,
      pivotY: 19,
      svgPaths: `
        <g data-part="shaggy-dreadlocks-front" stroke="#140d14" stroke-linejoin="round">
          <path d="M 35 25 C 33 12 43 6 53 9 C 49 14 43 19 38 27 Z" fill="url(#rig-shaggy-dread)" />
          <path d="M 47 11 C 52 4 62 3 69 9 C 64 13 57 15 50 15 Z" fill="url(#rig-shaggy-dread)" />
          <path d="M 65 9 C 76 6 86 12 86 25 C 80 19 74 14 67 12 Z" fill="url(#rig-shaggy-dread)" />
          <path d="M 52 10 Q 60 8 66 11 M 40 18 Q 44 13 49 11 M 72 11 Q 78 14 82 19" fill="none" stroke="#a8673a" stroke-width="1.5" stroke-linecap="round" />
        </g>
      `,
    },
  ],
};
