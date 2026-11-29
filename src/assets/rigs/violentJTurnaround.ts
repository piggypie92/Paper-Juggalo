/**
 * Violent J — Burly Glitz Pit Heavyweight TTYD Flat-Cel Turnaround SVGs (Side & Back)
 * Anchored on PMTTYD Rawk Hawk (#340359), Lord Crump (#337519), and Macho Grubba (#340360).
 * Matches broad football-mesh jersey shoulders, crimson collar/hem/twin sleeve stripes,
 * cargo denim jorts w/ dashed stitching, oversized bulbous work boots, chunky brown dreadlocks,
 * bulky white gloved fist gripping rusty hatchet, and red VIOLENT J #17 with white outline on back.
 */

export const VIOLENT_J_SIDE_SVG: string = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="100%" height="100%" overflow="visible" role="img" aria-label="Violent J side profile">
  <defs>
    <pattern id="vj-side-mesh" width="4.4" height="4.4" patternUnits="userSpaceOnUse">
      <circle cx="1.2" cy="1.2" r="0.72" fill="#09080c" opacity="0.62"/>
      <circle cx="3.4" cy="3.4" r="0.72" fill="#09080c" opacity="0.62"/>
      <circle cx="3.4" cy="1.2" r="0.42" fill="#52525b" opacity="0.22"/>
    </pattern>
  </defs>

  <ellipse cx="59" cy="135" rx="33" ry="4.2" fill="#09080c" opacity="0.26"/>

  <!-- Far heavyweight leg & bulbous boot -->
  <g stroke="#140d14" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <path d="M37 95 L61 95 L58 117.5 L35 117.5 Z" fill="#1d4ed8"/>
    <path d="M34 119 C42 114 55 114.5 65 120 C69 125 67 132 61 133.5 C49 135 37 134.5 32 131.5 C 29.5 127 30.5 122 34 119 Z" fill="#a85e1e"/>
    <path d="M32 128.5 Q49 131 65.5 128.8 L63.8 133.5 Q48 135 32.5 132.5 Z" fill="#18181d" stroke-width="1.9"/>
  </g>

  <!-- Near wide cargo denim jort & oversized Glitz Pit work boot -->
  <g stroke="#140d14" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round">
    <path d="M44 94 L77 94 L79 118.5 L43 118.5 Z" fill="#2563eb"/>
    <path d="M44 94 L52 94 L52 118.5 L43 118.5 Z" fill="#172554" opacity="0.32" stroke="none"/>
    <rect x="52" y="101.5" width="16" height="11" rx="1.5" fill="#1d4ed8" stroke-width="2"/>
    <line x1="45" y1="115" x2="76.5" y2="115" stroke="#93c5fd" stroke-width="1.4" stroke-dasharray="2.6 2"/>
    <line x1="54" y1="105" x2="66" y2="105" stroke="#93c5fd" stroke-width="1.3" stroke-dasharray="2.6 2"/>
    <path d="M45 119 C54 113.5 72 114 83.5 120 C88.5 125 86.5 132 80.5 133.8 C67 135.8 51 135 44.5 132 C41 127.5 42 122.5 45 119 Z" fill="#d98a3c"/>
    <path d="M44.5 128.5 Q64 131.5 84.5 128.8 L82.5 133.8 Q63 135.8 45.2 132.8 Z" fill="#18181d" stroke-width="1.9"/>
    <path d="M68 121.8 C72 120 77.5 120.8 80.5 123.5" fill="none" stroke="#fde68a" stroke-width="2"/>
    <line x1="63" y1="120.2" x2="68.5" y2="121.5" stroke="#140d14" stroke-width="2"/>
    <line x1="64" y1="123.2" x2="69.5" y2="124.5" stroke="#140d14" stroke-width="2"/>
  </g>

  <!-- Deep Barrel-Chested Heavyweight Football Mesh Jersey Torso -->
  <g stroke="#140d14" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">
    <path d="M35 61 C48 56 76 58 85 66 C90 74 89 91 84 101.5 C69 106 46 106 34 101 C29 90 30 70 35 61 Z" fill="#232329"/>
    <path d="M35 61 C41 59 46 60 49 62 C45 75 45 92 48 103 C41 103 36 102 34 101 C29 90 30 70 35 61 Z" fill="#111116" stroke="none"/>
    <path d="M35 61 C48 56 76 58 85 66 C90 74 89 91 84 101.5 C69 106 46 106 34 101 C29 90 30 70 35 61 Z" fill="url(#vj-side-mesh)" stroke="none"/>
    <path d="M34 96.5 Q60 101.5 84.5 96.5" fill="none" stroke="#dc2626" stroke-width="3.2"/>
  </g>

  <!-- Thick Heavyweight Dreadlock Mane Cascading Behind Head -->
  <g stroke="#140d14" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <path d="M53 15 C32 16 18 30 17 50 C16 62 21 71 29 72 C35 72 37 64 37 55 C39 44 44 33 55 25 Z" fill="#6b381b"/>
    <path d="M46 25 C31 31 24 46 26 63 C28 70 36 71 39 64 C42 54 44 44 52 35 Z" fill="#3f1e0d"/>
    <path d="M23 38 Q20 48 23 59" fill="none" stroke="#9a5c34" stroke-width="1.8"/>
    <path d="M18.5 52 L31.5 54.5 L31 59 L18.2 56.5 Z" fill="#b91c1c" stroke-width="2"/>
  </g>

  <!-- Side Profile Heavyweight Head Seated Low Into Broad Shoulders -->
  <g stroke="#140d14" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round">
    <path d="M44 33 C44 18 56 13 71 15 C83 17 87 27 86 38 L92 42.8 L85.5 46.5 C86.5 56 81 65 68 66 C54 67 43 59 43 46 Z" fill="#fafaf8"/>
    <path d="M44.5 33 C45 22 53 16 61 15 C53 20 50 29 50 43 C50 53 54 61 63 65 C52 65 44 57 44 46 Z" fill="#dcdce4" stroke="none"/>
    <path d="M53 38 C53 21 65 16 76 20 C77 23 73 26 69 24 C61 23 58 30 58 38 Z" fill="#140d14" stroke="none"/>
    <polygon points="65,26 72,27.5 70,31.2 64,29.5" fill="#140d14" stroke="none"/>
    <polygon points="67,33 81.5,34.8 77,41 68.5,38.8" fill="#facc15" stroke="#140d14" stroke-width="2.2"/>
    <circle cx="76.5" cy="37" r="2.2" fill="#dc2626" stroke="none"/>
    <circle cx="77" cy="37" r="1" fill="#140d14" stroke="none"/>
    <polygon points="70,41.8 74.5,41.8 74.2,47.8 69.8,47.8" fill="#140d14" stroke="none"/>
    <path d="M86 39.8 C92 40.8 92.5 45.5 86.5 46.5 Z" fill="#140d14" stroke="none"/>
    <path d="M56 48.2 Q71 52.5 86 48.2 C86 58.8 77.5 66 64.5 66 C57.5 65 55 56.5 56 48.2 Z" fill="#140d14" stroke="none"/>
    <path d="M64 54 Q76 56.2 84.5 53.5 Q82 60.8 68.5 61.2 Z" fill="#ffffff" stroke="#140d14" stroke-width="1.8"/>
    <path d="M69.5 55.2 L69.5 60.6 M75 55.5 L75 60.6 M80 54.8 L80 59.6" stroke="#140d14" stroke-width="1.6"/>
    <path d="M49 37 C43 36 42 43.5 45 47.5 C48.5 49.5 51.5 47.5 51.5 43.5 Z" fill="#e2e8f0"/>
    <!-- Front dreadlock bangs -->
    <path d="M46 24 C45 12 58 6 70 10 C64 15 56 19 48 25 Z" fill="#6b381b"/>
  </g>

  <!-- Near Muscular Glitz Pit Deltoid Arm + Twin Red Stripes + Chunky Gloved Fist Gripping Rusty Hatchet -->
  <g stroke="#140d14" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <path d="M52 64 C64 64 76 72 82 84 L69 92 C63 85 55 80 48 77 Z" fill="#232329"/>
    <path d="M52 64 C64 64 76 72 82 84 L69 92 C63 85 55 80 48 77 Z" fill="url(#vj-side-mesh)" stroke="none"/>
    <path d="M76.5 78 L66.5 87.5 M73 74.5 L63 84" stroke="#dc2626" stroke-width="2.6"/>
    <!-- Palm behind handle -->
    <ellipse cx="81" cy="90.5" rx="8" ry="7.2" fill="#f8fafc"/>
    <!-- Rusty hatchet handle & chunky cel blade -->
    <path d="M87.5 52.5 L93 53.8 L84.5 91.5 L82.2 102.5 C81.4 104.5 75.5 103.2 76.2 100.8 L79.2 90 Z" fill="#9a5018" stroke-width="2.8"/>
    <path d="M84.5 54.5 L92.5 54 C98 53.5 103 51 106.8 48 C108.4 54.5 107.6 62.5 104 70.5 L101 68.5 L102.5 72.5 C96.5 71 91 68 87.8 64 L83.5 62.8 Z" fill="#64748b" stroke-width="2.8"/>
    <path d="M85.5 60.5 C91.5 60.5 98 62.5 103.5 67 L102.5 72.5 C96.5 71 91 68 87.8 64 L83.5 62.8 Z" fill="#b45309" stroke="none"/>
    <circle cx="96" cy="59.5" r="2" fill="#c2410c" stroke="none"/>
    <circle cx="100" cy="64.5" r="1.6" fill="#ea580c" stroke="none"/>
    <!-- Chunky knuckles wrapping over handle -->
    <path d="M75.5 86 C75.5 83.6 82 83.6 85.2 85.4 C86.6 86.2 86.2 88.8 83.8 89.2 C80.5 89.6 75.5 88.8 75.5 86 Z" fill="#f8fafc" stroke-width="2.4"/>
    <path d="M77 88.6 C77 87 85.5 87 87.5 88.8 C88.5 89.6 88.2 91.6 86.4 91.8 L78 91.6 Z" fill="#f8fafc" stroke-width="2.3"/>
    <path d="M76.5 91.4 C76.5 89.8 85 89.8 87 91.5 C87.8 92.3 87.5 94.2 85.8 94.4 L77.5 94.2 Z" fill="#f8fafc" stroke-width="2.3"/>
    <path d="M76 94 C76 92.6 83.8 92.6 85.6 94 C86.4 94.8 86 96.6 84.2 96.8 L77.2 96.6 Z" fill="#e2e8f0" stroke-width="2.3"/>
  </g>
</svg>`;

export const VIOLENT_J_BACK_SVG: string = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="100%" height="100%" overflow="visible" role="img" aria-label="Violent J back view">
  <defs>
    <pattern id="vj-back-mesh" width="4.4" height="4.4" patternUnits="userSpaceOnUse">
      <circle cx="1.2" cy="1.2" r="0.72" fill="#09080c" opacity="0.62"/>
      <circle cx="3.4" cy="3.4" r="0.72" fill="#09080c" opacity="0.62"/>
      <circle cx="3.4" cy="1.2" r="0.42" fill="#52525b" opacity="0.22"/>
    </pattern>
  </defs>

  <ellipse cx="60" cy="135" rx="35" ry="4.2" fill="#09080c" opacity="0.26"/>

  <!-- Wide-planted Cargo Denim Jorts Rear View & Bulbous Heavyweight Boots -->
  <g stroke="#140d14" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round">
    <path d="M29 94 L58 95 L57 117.5 L28 116.5 Z" fill="#2563eb"/>
    <path d="M61 95 L90 94 L91 116.5 L62 117.5 Z" fill="#2563eb"/>
    <!-- Rear pockets w/ dashed denim stitching -->
    <path d="M35 99 L52 99.5 L51 110.5 L43.5 113 L35.5 110 Z" fill="#1d4ed8" stroke-width="2"/>
    <path d="M67 99.5 L84 99 L83.5 110 L75.5 113 L68 110.5 Z" fill="#1d4ed8" stroke-width="2"/>
    <line x1="30" y1="114.2" x2="55.5" y2="115" stroke="#93c5fd" stroke-width="1.4" stroke-dasharray="2.6 2"/>
    <line x1="63.5" y1="115" x2="89" y2="114.2" stroke="#93c5fd" stroke-width="1.4" stroke-dasharray="2.6 2"/>
    <!-- Left & right heavyweight work boot heels -->
    <path d="M29 119 C38 114.5 50 115 56 119.5 C59 125 57.5 132 52 133.5 C41 135 31 134.5 27 131.5 C24.5 127 25.5 122 29 119 Z" fill="#d98a3c"/>
    <path d="M27.5 128.5 Q42 131 56 128.8 L54.5 133.5 Q41 135 28 132.5 Z" fill="#18181d" stroke-width="1.9"/>
    <path d="M63 119.5 C70 115 82 114.5 91 119 C94.5 122 95.5 127 93 131.5 C89 134.5 79 135 68 133.5 C62.5 132 61 125 63 119.5 Z" fill="#d98a3c"/>
    <path d="M63.5 128.8 Q78 131 92.5 128.5 L92 132.5 Q79 135 65.5 133.5 Z" fill="#18181d" stroke-width="1.9"/>
  </g>

  <!-- Broad Glitz Pit Heavyweight Football Mesh Jersey Back -->
  <g stroke="#140d14" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">
    <!-- Left & right heavyweight deltoid sleeves w/ twin RED stripes -->
    <path d="M29 63 C19 65 11 73 10 85 L24 91 C27 84 31 78 35 74 Z" fill="#232329"/>
    <path d="M29 63 C19 65 11 73 10 85 L24 91 C27 84 31 78 35 74 Z" fill="url(#vj-back-mesh)" stroke="none"/>
    <path d="M13 76.5 L26 82.5 M11.5 81 L24.5 87" stroke="#dc2626" stroke-width="2.6"/>
    <!-- Left chunky gloved fist -->
    <path d="M9.5 85.5 C4.5 88.5 4.5 96.5 9 101.2 C13.5 105 21 104.8 25 100.5 C27.5 97 27.5 91.5 24 88.5 Z" fill="#f8fafc" stroke-width="2.8"/>

    <!-- Right sleeve + rusty hatchet + right fist -->
    <path d="M91 63 C101 65 109 73 110 85 L96 91 C93 84 89 78 85 74 Z" fill="#232329"/>
    <path d="M91 63 C101 65 109 73 110 85 L96 91 C93 84 89 78 85 74 Z" fill="url(#vj-back-mesh)" stroke="none"/>
    <path d="M107 76.5 L94 82.5 M108.5 81 L95.5 87" stroke="#dc2626" stroke-width="2.6"/>
    <path d="M105.5 54 L111 55.2 L104.5 92 L102.5 103 C101.8 104.8 96 104 96.5 101.8 L99 91 Z" fill="#9a5018" stroke-width="2.6"/>
    <path d="M103 55.5 L110.8 55 C115.2 54.5 118.5 52.5 121.2 49.8 C122 56.5 120.8 64.5 117.5 72 C113 69.5 108.5 67.5 104 66.8 Z" fill="#64748b" stroke-width="2.6"/>
    <path d="M95 88.5 C99 84.5 106.5 84.5 110.5 88.5 C114.5 93 113.5 100 109 103.2 C104 105.5 97 104 94.5 99.5 Z" fill="#f8fafc" stroke-width="2.8"/>

    <!-- Wide V-tapered back jersey torso -->
    <path d="M26 61 C38 55.5 82 55.5 94 61 C98 70 96 90 91 101.5 C76 106.5 44 106.5 29 101.5 C24 90 22 70 26 61 Z" fill="#232329"/>
    <path d="M26 61 C38 55.5 82 55.5 94 61 C98 70 96 90 91 101.5 C76 106.5 44 106.5 29 101.5 C24 90 22 70 26 61 Z" fill="url(#vj-back-mesh)" stroke="none"/>
    <path d="M28 71 Q60 67 92 71" fill="none" stroke="#3f3f46" stroke-width="2"/>
    <path d="M29 97.5 Q60 102.5 91 97.5" fill="none" stroke="#dc2626" stroke-width="3.2"/>
    <path d="M46 60 Q60 64.5 74 60" fill="none" stroke="#dc2626" stroke-width="3.2"/>
  </g>

  <!-- RED "VIOLENT J" & "17" Lettering with Crisp WHITE Outline -->
  <g text-anchor="middle" font-family="Impact, 'Arial Black', sans-serif" font-weight="900">
    <text x="60" y="76.5" font-size="10.4" letter-spacing="0.6" fill="#dc2626" stroke="#ffffff" stroke-width="2.3" paint-order="stroke">VIOLENT J</text>
    <text x="60" y="96.5" font-size="23.5" fill="#dc2626" stroke="#ffffff" stroke-width="3.0" paint-order="stroke">17</text>
  </g>

  <!-- Back of Head & Heavy Cascading Brown Dreadlocks -->
  <g stroke="#140d14" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <path d="M35 34 C27 32 25 40 28.5 45 C31 48 35 47 36 43.5 Z" fill="#e2e8f0"/>
    <path d="M85 34 C93 32 95 40 91.5 45 C89 48 85 47 84 43.5 Z" fill="#e2e8f0"/>
    <ellipse cx="60" cy="35" rx="25" ry="21.5" fill="#6b381b"/>
    <!-- Thick layered dreadlock curtain framing the shoulders without obscuring VIOLENT J nameplate -->
    <path d="M35 19 C21 22 13 35 14 51 C15 60 20 66 26 66 C31 66 33 59 33 51 C33 42 37 33 42 26 Z" fill="#3f1e0d"/>
    <path d="M44 16 C33 22 28 35 29 51 C30 58 36 61.5 42 60.5 C46 59.5 48 53 48 45 C48 35 51 26 55 20 Z" fill="#6b381b"/>
    <path d="M55 14 C49 23 48 37 50 52 C51 58.5 56 61.5 60 61.5 C64 61.5 69 58.5 70 52 C72 37 71 23 65 14 Z" fill="#6b381b"/>
    <path d="M76 16 C87 22 92 35 91 51 C90 58 84 61.5 78 60.5 C74 59.5 72 53 72 45 C72 35 69 26 65 20 Z" fill="#6b381b"/>
    <path d="M85 19 C99 22 107 35 106 51 C105 60 100 66 94 66 C89 66 87 59 87 51 C87 42 83 33 78 26 Z" fill="#3f1e0d"/>
    <path d="M60 22 Q60 39 60 55 M40 26 Q38 40 40 54 M80 26 Q82 40 80 54" fill="none" stroke="#9a5c34" stroke-width="1.8"/>
    <path d="M16 49 L29 51.5 L28.5 56 L16.2 53.5 Z" fill="#b91c1c" stroke-width="2"/>
    <path d="M91 51.5 L104 49 L103.8 53.5 L91.5 56 Z" fill="#b91c1c" stroke-width="2"/>
  </g>
</svg>`;
