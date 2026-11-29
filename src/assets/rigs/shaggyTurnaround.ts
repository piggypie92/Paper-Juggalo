/**
 * Shaggy 2 Dope — Authentic Paper Mario TTYD Flat-Cel Turnaround SVGs (Side Profile & Back View)
 * Matches the remade athletic 3/4 partner silhouette (Luigi/Koops proportions), bold #140d14 ink,
 * crisp 2-tone flat-cel shading, crimson/black hockey jersey, charcoal cargo shorts + chain,
 * split-layer gripped Faygo bottle, and BLACK "SHAGGY" & "2" back lettering with WHITE outline.
 */

export const SHAGGY_SIDE_SVG: string = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="100%" height="100%" overflow="visible" role="img" aria-label="Shaggy 2 Dope side profile">
  <defs>
    <pattern id="shaggy-side-mesh" width="4.5" height="4.5" patternUnits="userSpaceOnUse">
      <circle cx="1.2" cy="1.2" r="0.6" fill="#7f1d1d" opacity="0.45"/>
      <circle cx="3.45" cy="3.45" r="0.6" fill="#7f1d1d" opacity="0.45"/>
    </pattern>
    <linearGradient id="shaggy-side-crimson" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#e1242b"/>
      <stop offset="68%" stop-color="#e1242b"/>
      <stop offset="68.1%" stop-color="#9b151b"/>
      <stop offset="100%" stop-color="#9b151b"/>
    </linearGradient>
    <linearGradient id="shaggy-side-charcoal" x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0%" stop-color="#383842"/>
      <stop offset="66%" stop-color="#383842"/>
      <stop offset="66.1%" stop-color="#1e1e26"/>
      <stop offset="100%" stop-color="#1e1e26"/>
    </linearGradient>
    <linearGradient id="shaggy-side-face" x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="76%" stop-color="#ffffff"/>
      <stop offset="76.1%" stop-color="#e5e0ec"/>
      <stop offset="100%" stop-color="#e5e0ec"/>
    </linearGradient>
    <linearGradient id="shaggy-side-dread" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#7c4521"/>
      <stop offset="64%" stop-color="#7c4521"/>
      <stop offset="64.1%" stop-color="#482510"/>
      <stop offset="100%" stop-color="#482510"/>
    </linearGradient>
    <linearGradient id="shaggy-side-glove" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="70%" stop-color="#ffffff"/>
      <stop offset="70.1%" stop-color="#dad6e2"/>
      <stop offset="100%" stop-color="#dad6e2"/>
    </linearGradient>
    <linearGradient id="shaggy-side-faygo" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#22c55e"/>
      <stop offset="62%" stop-color="#22c55e"/>
      <stop offset="62.1%" stop-color="#15803d"/>
      <stop offset="100%" stop-color="#15803d"/>
    </linearGradient>
  </defs>

  <ellipse cx="58" cy="134.5" rx="26" ry="3.8" fill="#140d14" opacity="0.24"/>

  <!-- Far leg & sneaker -->
  <g stroke="#140d14" stroke-width="2.9" stroke-linejoin="round" stroke-linecap="round">
    <path d="M44 98 L61 98 L58 118 L42 118 Z" fill="#1e1e26"/>
    <path d="M41 120 Q55 116 67 121 Q70 127 65 132.5 Q51 134.5 40 132.5 Z" fill="#18181f"/>
    <path d="M41 128.5 Q54 130.5 65 128.5 L64 132.5 Q52 134 41 132.5 Z" fill="#ffffff" stroke-width="1.6"/>
  </g>

  <!-- Near athletic cargo leg w/ chain & black/red high-top -->
  <g stroke="#140d14" stroke-width="3.0" stroke-linejoin="round" stroke-linecap="round">
    <path d="M49 96 L73 96 L74 119 L48 119 Z" fill="url(#shaggy-side-charcoal)"/>
    <rect x="54.5" y="103" width="12.5" height="10" rx="1.4" fill="#18181f" stroke-width="1.9"/>
    <line x1="50" y1="116" x2="72" y2="116" stroke="#a1a1aa" stroke-width="1.4" stroke-dasharray="2.4 1.8"/>
    <path d="M51 98 Q46 105 53 109" fill="none" stroke="#e4e4e7" stroke-width="2.1" stroke-dasharray="2.2 1.6"/>
    <path d="M49 120 Q65 115 80 121 Q83 127 78 132.8 Q63 134.8 48 132.8 Q45 126.5 49 120 Z" fill="#26262e"/>
    <path d="M49 129 Q65 131 78 129 L77 132.8 Q63 134.2 50 132.8 Z" fill="#ffffff" stroke-width="1.6"/>
    <line x1="65" y1="121.8" x2="70" y2="122.8" stroke="#e1242b" stroke-width="2.1"/>
    <line x1="66" y1="124.4" x2="71" y2="125.4" stroke="#e1242b" stroke-width="2.1"/>
  </g>

  <!-- Athletic Crimson & Black Hockey Jersey Torso -->
  <g stroke="#140d14" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round">
    <path d="M44 65 Q59 61 75 66 L77 102 Q59 106 42 102 Z" fill="url(#shaggy-side-crimson)"/>
    <path d="M44 65 Q59 61 75 66 L77 102 Q59 106 42 102 Z" fill="url(#shaggy-side-mesh)" stroke="none"/>
    <path d="M44 65 Q59 61 75 66 L76 73 Q59 70.5 43 73 Z" fill="#18181f" stroke-width="2.4"/>
    <path d="M43 97 Q59 101 76 97" fill="none" stroke="#18181f" stroke-width="3.6"/>
    <path d="M43.5 94 Q59 98 75.5 94" fill="none" stroke="#ffffff" stroke-width="1.6"/>
  </g>

  <!-- Chunky brown dreadlocks cascading behind head -->
  <g stroke="#140d14" stroke-width="3.0" stroke-linejoin="round" stroke-linecap="round">
    <path d="M53 15 C34 16 23 29 21 48 C 20 59 24 67 31 68 C 36 68 37 60 37 52 C 39 42 44 32 55 25 Z" fill="url(#shaggy-side-dread)"/>
    <path d="M48 24 C33 30 27 44 28 59 C 29 66 36 67 39 60 C 42 51 45 42 52 34 Z" fill="url(#shaggy-side-dread)"/>
    <path d="M22 49 L33 51 L32.5 55 L21.8 53 Z" fill="#18181f" stroke-width="1.9"/>
  </g>

  <!-- Side Profile Head -->
  <g stroke="#140d14" stroke-width="3.0" stroke-linejoin="round" stroke-linecap="round">
    <path d="M46 33 C46 19 57 14 70 16 C81 18 85 27 84 38 L89 42.5 L83 46 C84 55 79 64 67 65 C54 66 45 58 45 46 Z" fill="url(#shaggy-side-face)"/>
    <path d="M53 44 C52 23 63 16 77 19 L75 29 L67 26 C61 28 59 36 60 44 Z" fill="#140d14" stroke="none"/>
    <polygon points="67,33 80,34.5 76,40.5 68,38.5" fill="#facc15" stroke="#140d14" stroke-width="2.1"/>
    <circle cx="75.5" cy="36.8" r="2" fill="#dc2626" stroke="none"/>
    <circle cx="76" cy="36.8" r="0.9" fill="#140d14" stroke="none"/>
    <path d="M84 39.5 C89.5 40.5 90 45 84.5 46 Z" fill="#140d14" stroke="none"/>
    <path d="M57 48 Q71 52 84 48 C84 58 76 65 64 65 L62 68 L59 64 C57 61 56 55 57 48 Z" fill="#140d14" stroke="none"/>
    <path d="M64 53.5 Q75 55.5 82.5 53 Q80 60 68 60.2 Z" fill="#ffffff" stroke="#140d14" stroke-width="1.6"/>
    <path d="M69 54.6 L69 59.8 M74 54.8 L74 59.8 M78.5 54.2 L78.5 58.8" stroke="#140d14" stroke-width="1.4"/>
    <path d="M50 37 C44 36 43 43 46 47 C49 49 52 47 52 43 Z" fill="url(#shaggy-side-face)"/>
  </g>

  <!-- Near Arm + Physically Gripped Faygo Bottle -->
  <g stroke="#140d14" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">
    <path d="M57 68 L77 82 L70 91 L51 78 Z" fill="url(#shaggy-side-crimson)"/>
    <path d="M73 78 L67 87" stroke="#18181f" stroke-width="3.2"/>
    <path d="M70 75.5 L64 84.5" stroke="#ffffff" stroke-width="1.6"/>
    <ellipse cx="78" cy="88.5" rx="6.2" ry="5.6" fill="url(#shaggy-side-glove)"/>
    <path d="M79.5 62.5 L84.5 63.7 L88 71 C89.6 74.5 88.6 82 86 90 L84.2 97.3 C83.4 100 78.8 100.5 75.5 99.3 C72.2 98.1 71.5 95.5 72.5 92.5 L75 83.5 C76.2 78 76 71.7 78 68 Z" fill="url(#shaggy-side-faygo)" stroke-width="2.5"/>
    <path d="M79.5 59 L85.5 60.3 L84.8 63.7 L78.8 62.5 Z" fill="#e1242b" stroke-width="2.1"/>
    <path d="M75.5 75.5 Q81.8 77.5 88 77.1 L86.5 84.9 Q80.2 85.5 74 83.3 Z" fill="#e1242b" stroke-width="1.9"/>
    <path d="M75.2 78.5 Q81.4 80.3 87.4 79.9 L86.8 82.7 Q80.6 83.1 74.5 81.3 Z" fill="#facc15" stroke="none"/>
    <path d="M74.2 84.3 C74.2 82.5 79.4 82.7 82 84.1 C83 84.9 82.4 86.7 80.4 86.9 L74.8 86.5 Z" fill="url(#shaggy-side-glove)" stroke-width="2.2"/>
    <path d="M75.5 86.7 L83.4 87.1 C84.4 87.7 84 89.3 82.6 89.4 L75.6 89.1 Z" fill="url(#shaggy-side-glove)" stroke-width="2.2"/>
    <path d="M75 89.1 L83.2 89.5 C84.2 90.1 83.8 91.7 82.4 91.8 L75.2 91.5 Z" fill="url(#shaggy-side-glove)" stroke-width="2.2"/>
    <path d="M74.5 91.5 L82.2 91.8 C83 92.4 82.6 93.8 81.4 93.9 L74.8 93.6 Z" fill="url(#shaggy-side-glove)" stroke-width="2.2"/>
  </g>
</svg>`;

export const SHAGGY_BACK_SVG: string = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="100%" height="100%" overflow="visible" role="img" aria-label="Shaggy 2 Dope back view">
  <defs>
    <pattern id="shaggy-back-mesh" width="4.5" height="4.5" patternUnits="userSpaceOnUse">
      <circle cx="1.2" cy="1.2" r="0.6" fill="#7f1d1d" opacity="0.45"/>
      <circle cx="3.45" cy="3.45" r="0.6" fill="#7f1d1d" opacity="0.45"/>
    </pattern>
    <linearGradient id="shaggy-back-crimson" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#e1242b"/>
      <stop offset="68%" stop-color="#e1242b"/>
      <stop offset="68.1%" stop-color="#9b151b"/>
      <stop offset="100%" stop-color="#9b151b"/>
    </linearGradient>
    <linearGradient id="shaggy-back-charcoal" x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0%" stop-color="#383842"/>
      <stop offset="66%" stop-color="#383842"/>
      <stop offset="66.1%" stop-color="#1e1e26"/>
      <stop offset="100%" stop-color="#1e1e26"/>
    </linearGradient>
    <linearGradient id="shaggy-back-face" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="72%" stop-color="#ffffff"/>
      <stop offset="72.1%" stop-color="#e5e0ec"/>
      <stop offset="100%" stop-color="#e5e0ec"/>
    </linearGradient>
    <linearGradient id="shaggy-back-dread" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#7c4521"/>
      <stop offset="64%" stop-color="#7c4521"/>
      <stop offset="64.1%" stop-color="#482510"/>
      <stop offset="100%" stop-color="#482510"/>
    </linearGradient>
    <linearGradient id="shaggy-back-glove" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="70%" stop-color="#ffffff"/>
      <stop offset="70.1%" stop-color="#dad6e2"/>
      <stop offset="100%" stop-color="#dad6e2"/>
    </linearGradient>
    <linearGradient id="shaggy-back-faygo" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#22c55e"/>
      <stop offset="62%" stop-color="#22c55e"/>
      <stop offset="62.1%" stop-color="#15803d"/>
      <stop offset="100%" stop-color="#15803d"/>
    </linearGradient>
  </defs>

  <ellipse cx="60" cy="134.5" rx="29" ry="4" fill="#140d14" opacity="0.24"/>

  <!-- Charcoal Cargo Shorts & High-Tops -->
  <g stroke="#140d14" stroke-width="3.0" stroke-linejoin="round" stroke-linecap="round">
    <path d="M34 96 L58 96 L57 118 L33 117 Z" fill="url(#shaggy-back-charcoal)"/>
    <path d="M62 96 L86 96 L87 117 L63 118 Z" fill="url(#shaggy-back-charcoal)"/>
    <path d="M38 101 L52 101 L51 110 L45 113 L39 110 Z M68 101 L82 101 L81 110 L75 113 L69 110 Z" fill="#18181f" stroke-width="1.9"/>
    <path d="M40 103 L50 103 L49.4 109 L45 111.2 L40.6 109 Z M70 103 L80 103 L79.4 109 L75 111.2 L70.6 109 Z" fill="none" stroke="#a1a1aa" stroke-width="1.3" stroke-dasharray="2.4 1.8"/>
    <line x1="35" y1="115" x2="55.5" y2="115.5" stroke="#a1a1aa" stroke-width="1.3" stroke-dasharray="2.4 1.8"/>
    <line x1="64.5" y1="115.5" x2="85" y2="115" stroke="#a1a1aa" stroke-width="1.3" stroke-dasharray="2.4 1.8"/>
    <path d="M33 120 Q46 116 58 120 Q60.5 127 56.5 132.8 Q45.5 134.8 33.5 132.8 Q29.5 126.5 33 120 Z" fill="#26262e"/>
    <path d="M33.5 128.8 Q45.5 130.8 56.5 128.8 L55.5 132.8 Q45.5 134.2 34.5 132.8 Z" fill="#ffffff" stroke-width="1.6"/>
    <path d="M62 120 Q74 116 87 120 Q90.5 126.5 86.5 132.8 Q74.5 134.8 63.5 132.8 Q59.5 127 62 120 Z" fill="#26262e"/>
    <path d="M63.5 128.8 Q74.5 130.8 86.5 128.8 L85.5 132.8 Q74.5 134.2 64.5 132.8 Z" fill="#ffffff" stroke-width="1.6"/>
  </g>

  <!-- Left Sleeve (from behind = Shaggy's right arm gripping Faygo) -->
  <g stroke="#140d14" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">
    <path d="M34 67 L19 85 L28 92 L40 77 Z" fill="url(#shaggy-back-crimson)"/>
    <path d="M24 79 L32 86" stroke="#18181f" stroke-width="3.2"/>
    <path d="M21 82 L29 89" stroke="#ffffff" stroke-width="1.6"/>
    <ellipse cx="22.5" cy="91" rx="6.2" ry="5.6" fill="url(#shaggy-back-glove)"/>
    <path d="M21.5 63 L16.5 64.2 L13 71.5 C11.5 75 12.5 82.5 15 90.5 L16.7 97.8 C17.5 100.5 22.1 101 25.5 99.8 C28.7 98.6 29.5 96 28.5 93 L26 84 C24.7 78.5 24.9 72.2 23 68.5 Z" fill="url(#shaggy-back-faygo)" stroke-width="2.5"/>
    <path d="M21.5 59.5 L15.5 60.8 L16.3 64.2 L22.3 63 Z" fill="#e1242b" stroke-width="2.1"/>
    <path d="M13.1 77.6 Q19.3 78 25.5 76 L27 83.8 Q20.7 86 14.5 85.4 Z" fill="#e1242b" stroke-width="1.9"/>
    <path d="M13.7 80.4 Q19.7 80.8 25.9 79 L26.5 81.8 Q20.5 83.6 14.3 83.2 Z" fill="#facc15" stroke="none"/>
    <path d="M17.5 87 L26 87.2 C26.9 87.8 26.7 89.4 25.3 89.6 L17.7 89.4 Z" fill="url(#shaggy-back-glove)" stroke-width="2.2"/>
    <path d="M17.9 89.4 L26.1 89.8 C27 90.4 26.7 92 25.3 92.2 L18.1 91.8 Z" fill="url(#shaggy-back-glove)" stroke-width="2.2"/>
    <path d="M18.5 91.8 L25.7 92.2 C26.5 92.8 26.1 94.2 24.9 94.3 L18.7 94 Z" fill="url(#shaggy-back-glove)" stroke-width="2.2"/>
  </g>

  <!-- Right Sleeve (from behind = Shaggy's left arm) -->
  <g stroke="#140d14" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">
    <path d="M86 67 L101 85 L92 92 L80 77 Z" fill="url(#shaggy-back-crimson)"/>
    <path d="M96 79 L88 86" stroke="#18181f" stroke-width="3.2"/>
    <path d="M99 82 L91 89" stroke="#ffffff" stroke-width="1.6"/>
    <path d="M99 86 C104 88 105 94 101 98 C98 101 93 100 90 97 C88 94 88 90 91 87 Z" fill="url(#shaggy-back-glove)" stroke-width="2.4"/>
  </g>

  <!-- Athletic Crimson & Black Jersey Back + SHAGGY #2 -->
  <g stroke="#140d14" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round">
    <path d="M33 64 Q60 59.5 87 64 L90 102 Q60 106 30 102 Z" fill="url(#shaggy-back-crimson)"/>
    <path d="M33 64 Q60 59.5 87 64 L90 102 Q60 106 30 102 Z" fill="url(#shaggy-back-mesh)" stroke="none"/>
    <path d="M33 64 Q60 59.5 87 64 L88 71.5 Q60 68.5 32 71.5 Z" fill="#18181f" stroke-width="2.4"/>
    <path d="M31 97 Q60 101 89 97" fill="none" stroke="#18181f" stroke-width="3.6"/>
    <path d="M31.5 94 Q60 98 88.5 94" fill="none" stroke="#ffffff" stroke-width="1.6"/>
  </g>
  <text x="60" y="76.5" text-anchor="middle" fill="#140d14" stroke="#ffffff" stroke-width="2.2" paint-order="stroke" stroke-linejoin="round" font-family="sans-serif" font-size="8.0" font-weight="900" letter-spacing="0.5">SHAGGY</text>
  <text x="60" y="95" text-anchor="middle" fill="#140d14" stroke="#ffffff" stroke-width="3.2" paint-order="stroke" stroke-linejoin="round" font-family="sans-serif" font-size="19.5" font-weight="900">2</text>

  <!-- Ears & Cascading Flat-Cel Dreadlocks -->
  <g stroke="#140d14" stroke-width="3.0" stroke-linejoin="round" stroke-linecap="round">
    <path d="M36 36 C29 34 27 41 30 46 C32 48 35 48 37 45 Z M84 36 C91 34 93 41 90 46 C88 48 85 48 83 45 Z" fill="url(#shaggy-back-face)"/>
    <path d="M34 23 C34 9 47 6 60 6 C73 6 86 9 86 23 C93 36 97 51 92 65 C87 68 82 64 80 58 C77 65 70 68 65 62 C61 69 55 69 52 62 C46 68 39 65 38 58 C34 64 28 67 25 62 C22 49 27 35 34 23 Z" fill="url(#shaggy-back-dread)"/>
    <path d="M42 16 Q36 36 35 58 M51 12 Q48 37 48 61 M60 11 Q60 38 60 63 M69 12 Q72 37 72 61 M78 16 Q84 36 85 58" fill="none" stroke="#140d14" stroke-width="2.2"/>
    <path d="M45 20 Q41 36 41 53 M55 16 Q54 36 54 55 M65 16 Q66 36 66 55 M75 20 Q79 36 79 53" fill="none" stroke="#a8673a" stroke-width="1.5"/>
    <rect x="31" y="48" width="8" height="3.2" rx="1" fill="#18181f" stroke-width="1.7"/>
    <rect x="81" y="48" width="8" height="3.2" rx="1" fill="#18181f" stroke-width="1.7"/>
  </g>
</svg>`;
