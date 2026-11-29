/**
 * Side & Back Authentic TTYD Flat-Cel Turnaround SVGs for Protagonist & Midway Enemies
 * (protagonist-juggalo, enemy-chicken, enemy-richie, enemy-piggie)
 */

export const PROTAGONIST_SIDE_SVG: string = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="100%" height="100%" overflow="visible" role="img" aria-label="Juggalo Soul side profile">
  <defs>
    <linearGradient id="protag-side-hoodie" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#272732"/><stop offset="68%" stop-color="#272732"/>
      <stop offset="68.1%" stop-color="#14141c"/><stop offset="100%" stop-color="#14141c"/>
    </linearGradient>
    <linearGradient id="protag-side-face" x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0%" stop-color="#ffffff"/><stop offset="76%" stop-color="#ffffff"/>
      <stop offset="76.1%" stop-color="#e4dfec"/><stop offset="100%" stop-color="#e4dfec"/>
    </linearGradient>
  </defs>
  <ellipse cx="60" cy="133.5" rx="26" ry="3.8" fill="#140d14" opacity="0.24"/>
  <!-- Far & Near Legs + Sneakers -->
  <g stroke="#140d14" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <path d="M44 98 L58 98 L57 117 L43 117 Z" fill="#181820"/>
    <path d="M40 119 Q53 115 65 120 Q68 126 64 131 Q50 133 39 131 Z" fill="#b91c1c"/>
    <path d="M49 97 L72 97 L73 118 L48 118 Z" fill="#2e2e3a"/>
    <path d="M49 119 Q65 114 81 120 Q85 126.5 80 131.5 Q64 133.5 48 131.5 Q45 125.5 49 119 Z" fill="#dc2626"/>
    <path d="M49 127.5 Q65 129.5 80 127.5 L79 131.5 Q64 133 49.5 131.5 Z" fill="#ffffff" stroke-width="1.6"/>
  </g>
  <!-- Draped Hood + Torso -->
  <g stroke="#140d14" stroke-width="3.1" stroke-linejoin="round">
    <path d="M35 61 Q44 53 56 60 L54 78 L33 76 Q30 68 35 61 Z" fill="#a855f7"/>
    <path d="M43 65 Q61 60 78 66 L80 102 Q60 107 41 102 Z" fill="url(#protag-side-hoodie)"/>
    <path d="M58 87 L79 87 L77 100 Q67 102 58 100 Z" fill="#a855f7" stroke-width="2.2"/>
  </g>
  <!-- Spiked Hair + Side Profile Head -->
  <g stroke="#140d14" stroke-width="3" stroke-linejoin="round">
    <path d="M46 28 L30 17 L42 36 L26 39 L44 48 L64 25 L56 10 L74 22 L84 16 L80 34 Z" fill="#2e2d3b"/>
    <path d="M46 34 C46 21 57 17 70 19 C81 21 85 30 84 40 L89 44 L83 48 C83 56 77 64 65 65 C52 65 45 57 45 46 Z" fill="url(#protag-side-face)"/>
    <path d="M45 29 Q64 23 84 31" stroke="#a855f7" stroke-width="4.8" fill="none" stroke-linecap="round"/>
    <path d="M65 32 L78 36 L71 49 Z" fill="#140d14" stroke="none"/>
    <ellipse cx="72" cy="40" rx="2.9" ry="3.9" fill="#ffffff" stroke-width="1.4"/>
    <circle cx="73" cy="40.3" r="1.4" fill="#140d14" stroke="none"/>
    <path d="M64 52 Q75 56 83 51 L80 59 Q72 62 65 58 Z" fill="#140d14" stroke="none"/>
    <path d="M68 55 Q75 57.5 81 54.5" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round"/>
  </g>
  <!-- Near Arm + Gloved Mitten -->
  <g stroke="#140d14" stroke-width="3" stroke-linejoin="round">
    <path d="M56 69 L76 84 L68 92 L50 78 Z" fill="url(#protag-side-hoodie)"/>
    <path d="M71 84 C77 83 82 88 80 94 C78 99 71 100 67 96 C64 93 65 87 71 84 Z" fill="#ffffff" stroke-width="2.6"/>
  </g>
</svg>`;

export const PROTAGONIST_BACK_SVG: string = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="100%" height="100%" overflow="visible" role="img" aria-label="Juggalo Soul back view">
  <defs>
    <linearGradient id="protag-back-hoodie" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#272732"/><stop offset="68%" stop-color="#272732"/>
      <stop offset="68.1%" stop-color="#14141c"/><stop offset="100%" stop-color="#14141c"/>
    </linearGradient>
    <linearGradient id="protag-back-accent" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#a855f7"/><stop offset="68%" stop-color="#a855f7"/>
      <stop offset="68.1%" stop-color="#7e22ce"/><stop offset="100%" stop-color="#7e22ce"/>
    </linearGradient>
  </defs>
  <ellipse cx="60" cy="133.5" rx="28" ry="4" fill="#140d14" opacity="0.24"/>
  <!-- Legs & Sneakers -->
  <g stroke="#140d14" stroke-width="3" stroke-linejoin="round">
    <path d="M38 98 L56 98 L55 117 L37 117 Z M64 98 L82 98 L83 117 L65 117 Z" fill="#2e2e3a"/>
    <path d="M34 118 Q46 114 57 119 Q59 126 55 131 Q44 133 34 131 Q30 125 34 118 Z" fill="#dc2626"/>
    <path d="M63 119 Q74 114 86 118 Q90 125 86 131 Q76 133 65 131 Q61 126 63 119 Z" fill="#dc2626"/>
    <path d="M34 127 Q45 129 55.5 127 L55 131 Q44.5 132.5 34.5 131 Z M64.5 127 Q75 129 86 127 L85.5 131 Q75.5 132.5 65 131 Z" fill="#ffffff" stroke-width="1.6"/>
  </g>
  <!-- Arms -->
  <g stroke="#140d14" stroke-width="2.9" stroke-linejoin="round">
    <path d="M34 68 L20 86 L29 93 L41 77 Z M86 68 L100 86 L91 93 L79 77 Z" fill="url(#protag-back-hoodie)"/>
    <ellipse cx="23" cy="94" rx="6.2" ry="5.6" fill="#ffffff"/>
    <ellipse cx="97" cy="94" rx="6.2" ry="5.6" fill="#ffffff"/>
  </g>
  <!-- Hoodie Back + Draped Hood & Diamond Crest -->
  <g stroke="#140d14" stroke-width="3.1" stroke-linejoin="round">
    <path d="M32 65 Q60 59 88 65 L91 102 Q60 109 29 102 Z" fill="url(#protag-back-hoodie)"/>
    <path d="M35 58 Q60 49 85 58 Q88 73 79 80 Q60 85 41 80 Q32 73 35 58 Z" fill="url(#protag-back-accent)"/>
    <polygon points="60,84 67,92 60,100 53,92" fill="#a855f7" stroke-width="2.2"/>
  </g>
  <!-- Back of Head + Spiked Hair + Headband -->
  <g stroke="#140d14" stroke-width="3" stroke-linejoin="round">
    <path d="M33 36 L27 16 L44 22 L54 8 L65 20 L78 10 L81 23 L94 19 L87 37 Q86 57 60 61 Q34 57 33 36 Z" fill="#2e2d3b"/>
    <path d="M35 33 Q60 28 85 33" stroke="#a855f7" stroke-width="5" fill="none" stroke-linecap="round"/>
  </g>
</svg>`;

export const CHICKEN_SIDE_SVG: string = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="100%" height="100%" overflow="visible" role="img" aria-label="Barn-Yard Chicken side profile">
  <defs>
    <linearGradient id="chicken-side-feather" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#ffffff"/><stop offset="70%" stop-color="#ffffff"/>
      <stop offset="70.1%" stop-color="#ded5c3"/><stop offset="100%" stop-color="#ded5c3"/>
    </linearGradient>
    <linearGradient id="chicken-side-denim" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#2563eb"/><stop offset="68%" stop-color="#2563eb"/>
      <stop offset="68.1%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#1e3a8a"/>
    </linearGradient>
  </defs>
  <ellipse cx="60" cy="132" rx="25" ry="3.8" fill="#140d14" opacity="0.24"/>
  <!-- Legs -->
  <g stroke-linecap="round" stroke-linejoin="round">
    <path d="M52 104 L49 126 M39 127 Q49 124 58 127" stroke="#140d14" stroke-width="8" fill="none"/>
    <path d="M52 104 L49 126 M39 127 Q49 124 58 127" stroke="#f59e0b" stroke-width="4" fill="none"/>
    <path d="M64 104 L68 126 M58 127 Q69 124 81 127" stroke="#140d14" stroke-width="8" fill="none"/>
    <path d="M64 104 L68 126 M58 127 Q69 124 81 127" stroke="#facc15" stroke-width="4" fill="none"/>
  </g>
  <!-- Tail + Plump Body + Overalls -->
  <g stroke="#140d14" stroke-width="3.1" stroke-linejoin="round">
    <path d="M38 78 Q17 62 14 75 Q20 82 25 85 Q14 88 18 96 Q29 99 40 96 Z" fill="url(#chicken-side-feather)"/>
    <ellipse cx="59" cy="87" rx="25" ry="22" fill="url(#chicken-side-feather)"/>
    <path d="M36 83 L82 83 L79 105 Q59 112 39 105 Z" fill="url(#chicken-side-denim)"/>
    <rect x="52" y="69" width="9" height="16" rx="2" fill="url(#chicken-side-denim)" stroke-width="2.4"/>
    <circle cx="56.5" cy="84" r="2.9" fill="#facc15" stroke-width="1.6"/>
    <!-- Near Wing -->
    <path d="M46 77 Q34 86 46 95 Q61 97 64 85 Q60 76 46 77 Z" fill="url(#chicken-side-feather)"/>
  </g>
  <!-- Side Profile Chicken Head + Trucker Cap + Beak -->
  <g stroke="#140d14" stroke-width="3.1" stroke-linejoin="round">
    <path d="M54 29 Q59 18 65 24 Q70 20 69 30 Z" fill="#e1242b"/>
    <ellipse cx="62" cy="52" rx="19" ry="18.5" fill="url(#chicken-side-feather)"/>
    <path d="M44 41 Q62 22 81 41 Z" fill="#e1242b"/>
    <path d="M62 41 L95 41 L93 46.5 L64 46.5 Z" fill="#991b1b"/>
    <ellipse cx="71" cy="51" rx="3.3" ry="4.4" fill="#140d14"/>
    <circle cx="72" cy="49.5" r="1.2" fill="#ffffff" stroke="none"/>
    <polygon points="94,57 78,53 79,63" fill="#facc15" stroke-width="2.6"/>
    <ellipse cx="76" cy="66" rx="4" ry="5" fill="#e1242b" stroke-width="2.3"/>
  </g>
</svg>`;

export const CHICKEN_BACK_SVG: string = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="100%" height="100%" overflow="visible" role="img" aria-label="Barn-Yard Chicken back view">
  <defs>
    <linearGradient id="chicken-back-feather" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#ffffff"/><stop offset="70%" stop-color="#ffffff"/>
      <stop offset="70.1%" stop-color="#ded5c3"/><stop offset="100%" stop-color="#ded5c3"/>
    </linearGradient>
    <linearGradient id="chicken-back-denim" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#2563eb"/><stop offset="68%" stop-color="#2563eb"/>
      <stop offset="68.1%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#1e3a8a"/>
    </linearGradient>
  </defs>
  <ellipse cx="60" cy="132" rx="25" ry="3.8" fill="#140d14" opacity="0.24"/>
  <g stroke-linecap="round">
    <path d="M47 104 L45 126 M36 127 Q45 124 54 127 M73 104 L75 126 M66 127 Q75 124 84 127" stroke="#140d14" stroke-width="8" fill="none"/>
    <path d="M47 104 L45 126 M36 127 Q45 124 54 127 M73 104 L75 126 M66 127 Q75 124 84 127" stroke="#facc15" stroke-width="4" fill="none"/>
  </g>
  <g stroke="#140d14" stroke-width="3.1" stroke-linejoin="round">
    <path d="M36 76 Q14 72 16 91 Q26 98 38 90 Z M84 76 Q106 72 104 91 Q94 98 82 90 Z" fill="url(#chicken-back-feather)"/>
    <ellipse cx="60" cy="86" rx="26.5" ry="22.5" fill="url(#chicken-back-feather)"/>
    <path d="M36 82 L84 82 L81.5 105 Q60 112 38.5 105 Z" fill="url(#chicken-back-denim)"/>
    <!-- Crossed Back Overall Straps -->
    <path d="M44 68 L74 84 M76 68 L46 84" stroke="#140d14" stroke-width="9" stroke-linecap="round"/>
    <path d="M44 68 L74 84 M76 68 L46 84" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>
    <!-- Tail Plume Centered on Back -->
    <path d="M47 93 Q60 76 73 93 Q68 104 60 107 Q52 104 47 93 Z" fill="url(#chicken-back-feather)"/>
    <!-- Back of Head + Mesh Cap Back -->
    <path d="M55 29 Q60 18 66 24 Q71 20 71 30 Z" fill="#e1242b"/>
    <ellipse cx="60" cy="52" rx="20.5" ry="19.5" fill="url(#chicken-back-feather)"/>
    <path d="M39 43 Q60 22 81 43 Z" fill="#e1242b"/>
    <rect x="52" y="38" width="16" height="5" rx="2" fill="#ffffff" stroke-width="1.8"/>
  </g>
</svg>`;

export const RICHIE_SIDE_SVG: string = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="100%" height="100%" overflow="visible" role="img" aria-label="Richie Boy side profile">
  <defs>
    <linearGradient id="richie-side-tux" x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0%" stop-color="#2c2c36"/><stop offset="68%" stop-color="#2c2c36"/>
      <stop offset="68.1%" stop-color="#14141a"/><stop offset="100%" stop-color="#14141a"/>
    </linearGradient>
    <linearGradient id="richie-side-skin" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#fed7aa"/><stop offset="72%" stop-color="#fed7aa"/>
      <stop offset="72.1%" stop-color="#ebb07a"/><stop offset="100%" stop-color="#ebb07a"/>
    </linearGradient>
  </defs>
  <ellipse cx="60" cy="133" rx="24" ry="3.8" fill="#140d14" opacity="0.24"/>
  <!-- Legs & Shoes -->
  <g stroke="#140d14" stroke-width="3" stroke-linejoin="round">
    <rect x="46" y="99" width="12" height="23" rx="3" fill="#14141a"/>
    <path d="M44 125 Q56 120 67 126 Q68 131 55 131.5 Q43 131 44 125 Z" fill="#14141a"/>
    <rect x="55" y="99" width="13" height="23" rx="3" fill="url(#richie-side-tux)"/>
    <path d="M54 125 Q68 120 81 126 Q82 131 67 131.5 Q53 131 54 125 Z" fill="url(#richie-side-tux)"/>
  </g>
  <!-- Tuxedo Coat + Coattail -->
  <g stroke="#140d14" stroke-width="3.1" stroke-linejoin="round">
    <path d="M42 66 L76 66 L78 103 Q60 107 40 103 L32 114 L46 105 Z" fill="url(#richie-side-tux)"/>
    <polygon points="64,66 76,66 73,88" fill="#ffffff" stroke-width="2.2"/>
    <polygon points="71,71 78,68 78,76" fill="#e1242b" stroke-width="1.8"/>
  </g>
  <!-- Side Profile Head + Tall Top Hat + Monocle -->
  <g stroke="#140d14" stroke-width="3" stroke-linejoin="round">
    <ellipse cx="61" cy="50.5" rx="19" ry="18.5" fill="url(#richie-side-skin)"/>
    <path d="M44 10 L76 10 L74 34 L46 34 Z" fill="url(#richie-side-tux)"/>
    <rect x="45.5" y="26" width="29" height="6" fill="#facc15" stroke-width="2"/>
    <ellipse cx="60" cy="34.5" rx="27" ry="5" fill="url(#richie-side-tux)"/>
    <circle cx="71" cy="49" r="5.8" fill="#bae6fd" fill-opacity="0.6" stroke="#facc15" stroke-width="2.7"/>
    <circle cx="72" cy="49" r="2.3" fill="#140d14" stroke="none"/>
    <path d="M68 59 Q75 57.5 79 60" stroke="#140d14" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  </g>
  <!-- Near Arm + $ Money Sack -->
  <g stroke="#140d14" stroke-width="2.9" stroke-linejoin="round">
    <path d="M56 70 L76 86 L68 93 L50 79 Z" fill="url(#richie-side-tux)"/>
    <ellipse cx="75" cy="91" rx="6" ry="5.5" fill="url(#richie-side-skin)"/>
    <path d="M84 85 Q96 91 96 105 Q96 116 85.5 116 Q75 116 75 105 Q75 91 84 85 Z" fill="#22c55e"/>
    <text x="85.5" y="107" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="900" fill="#fef08a" stroke="#140d14" stroke-width="2.2" paint-order="stroke fill">$</text>
  </g>
</svg>`;

export const RICHIE_BACK_SVG: string = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="100%" height="100%" overflow="visible" role="img" aria-label="Richie Boy back view">
  <defs>
    <linearGradient id="richie-back-tux" x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0%" stop-color="#2c2c36"/><stop offset="68%" stop-color="#2c2c36"/>
      <stop offset="68.1%" stop-color="#14141a"/><stop offset="100%" stop-color="#14141a"/>
    </linearGradient>
  </defs>
  <ellipse cx="60" cy="133" rx="25" ry="3.8" fill="#140d14" opacity="0.24"/>
  <g stroke="#140d14" stroke-width="3" stroke-linejoin="round">
    <rect x="42" y="99" width="12.5" height="23" rx="3.5" fill="url(#richie-back-tux)"/>
    <rect x="65.5" y="99" width="12.5" height="23" rx="3.5" fill="url(#richie-back-tux)"/>
    <ellipse cx="47" cy="128" rx="10" ry="5" fill="#14141a"/>
    <ellipse cx="73" cy="128" rx="10" ry="5" fill="#14141a"/>
    <path d="M36 68 L22 86 L30 93 L42 78 Z M84 68 L98 86 L90 93 L78 78 Z" fill="url(#richie-back-tux)"/>
    <ellipse cx="25" cy="92" rx="5.8" ry="5.4" fill="#fed7aa"/>
    <ellipse cx="95" cy="92" rx="5.8" ry="5.4" fill="#fed7aa"/>
    <!-- Split Tuxedo Coattails -->
    <path d="M36 66 L84 66 L86 112 L62 105 L60 95 L58 105 L34 112 Z" fill="url(#richie-back-tux)"/>
    <line x1="60" y1="68" x2="60" y2="95" stroke="#52525b" stroke-width="1.8"/>
    <!-- Back of Head & Tall Top Hat -->
    <ellipse cx="60" cy="50.5" rx="20" ry="19" fill="#fed7aa"/>
    <path d="M42 44 Q60 40 78 44 Q78 58 60 60 Q42 58 42 44 Z" fill="#14141a"/>
    <path d="M43 10 L77 10 L75 34 L45 34 Z" fill="url(#richie-back-tux)"/>
    <rect x="44.5" y="26" width="31" height="6.2" fill="#facc15" stroke-width="2"/>
    <ellipse cx="60" cy="34.5" rx="28" ry="5.2" fill="url(#richie-back-tux)"/>
  </g>
</svg>`;

export const PIGGIE_SIDE_SVG: string = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="100%" height="100%" overflow="visible" role="img" aria-label="Slumlord Piggie side profile">
  <defs>
    <linearGradient id="piggie-side-suit" x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0%" stop-color="#3f3f4a"/><stop offset="68%" stop-color="#3f3f4a"/>
      <stop offset="68.1%" stop-color="#22222a"/><stop offset="100%" stop-color="#22222a"/>
    </linearGradient>
    <linearGradient id="piggie-side-skin" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#f9a8d4"/><stop offset="70%" stop-color="#f9a8d4"/>
      <stop offset="70.1%" stop-color="#ec4899"/><stop offset="100%" stop-color="#ec4899"/>
    </linearGradient>
  </defs>
  <ellipse cx="60" cy="133" rx="32" ry="4.4" fill="#140d14" opacity="0.24"/>
  <g stroke="#140d14" stroke-width="3.2" stroke-linejoin="round">
    <!-- Stubby Heavyweight Legs -->
    <rect x="42" y="101" width="17" height="23" rx="4" fill="#22222a"/>
    <ellipse cx="52" cy="127" rx="13" ry="6" fill="#14141a"/>
    <rect x="56" y="101" width="19" height="23" rx="4" fill="url(#piggie-side-suit)"/>
    <ellipse cx="68" cy="127" rx="14" ry="6.2" fill="#18181f"/>
    <!-- Curly Pig Tail -->
    <path d="M27 92 Q17 87 22 81 Q27 78 24 85" fill="none" stroke="#f472b6" stroke-width="3.4" stroke-linecap="round"/>
    <!-- Barrel Belly Suit -->
    <ellipse cx="58" cy="88" rx="32" ry="25" fill="url(#piggie-side-suit)"/>
    <path d="M77 69 L88 86 L78 96 Z" fill="#ffffff" stroke-width="2.2"/>
    <path d="M81 74 L87 86 L83 94" stroke="#e1242b" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    <!-- Side Profile Pig Head + Snout + Crown -->
    <polygon points="44,35 48,18 59,31" fill="url(#piggie-side-skin)"/>
    <ellipse cx="61" cy="48.5" rx="23" ry="19.5" fill="url(#piggie-side-skin)"/>
    <ellipse cx="86" cy="52" rx="7.5" ry="6.5" fill="#f472b6" stroke-width="2.8"/>
    <ellipse cx="89" cy="52" rx="2" ry="3" fill="#140d14" stroke="none"/>
    <circle cx="71" cy="44" r="3" fill="#140d14" stroke="none"/>
    <line x1="65" y1="38" x2="77" y2="41.5" stroke="#140d14" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="52,27 56,14 63,22 69,12 74,22 81,16 79,28" fill="#facc15" stroke-width="2.6"/>
    <!-- Near Suit Arm -->
    <path d="M52 75 L74 91 L65 100 L45 85 Z" fill="url(#piggie-side-suit)"/>
    <circle cx="72" cy="96" r="7.2" fill="url(#piggie-side-skin)"/>
  </g>
</svg>`;

export const PIGGIE_BACK_SVG: string = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="100%" height="100%" overflow="visible" role="img" aria-label="Slumlord Piggie back view">
  <defs>
    <linearGradient id="piggie-back-suit" x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0%" stop-color="#3f3f4a"/><stop offset="68%" stop-color="#3f3f4a"/>
      <stop offset="68.1%" stop-color="#22222a"/><stop offset="100%" stop-color="#22222a"/>
    </linearGradient>
    <linearGradient id="piggie-back-skin" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#f9a8d4"/><stop offset="70%" stop-color="#f9a8d4"/>
      <stop offset="70.1%" stop-color="#ec4899"/><stop offset="100%" stop-color="#ec4899"/>
    </linearGradient>
  </defs>
  <ellipse cx="60" cy="133" rx="33" ry="4.4" fill="#140d14" opacity="0.24"/>
  <g stroke="#140d14" stroke-width="3.2" stroke-linejoin="round">
    <rect x="33" y="101" width="19" height="23" rx="4.5" fill="url(#piggie-back-suit)"/>
    <rect x="68" y="101" width="19" height="23" rx="4.5" fill="url(#piggie-back-suit)"/>
    <ellipse cx="42.5" cy="127" rx="13.5" ry="6.2" fill="#18181f"/>
    <ellipse cx="77.5" cy="127" rx="13.5" ry="6.2" fill="#18181f"/>
    <path d="M29 74 L9.5 90 L18.5 99 L35 86 Z M91 74 L110.5 90 L101.5 99 L85 86 Z" fill="url(#piggie-back-suit)"/>
    <circle cx="15" cy="96" r="7" fill="url(#piggie-back-skin)"/>
    <circle cx="105" cy="96" r="7" fill="url(#piggie-back-skin)"/>
    <ellipse cx="60" cy="88" rx="35.5" ry="26" fill="url(#piggie-back-suit)"/>
    <line x1="60" y1="64" x2="60" y2="112" stroke="#52525b" stroke-width="1.8"/>
    <!-- Curly Pink Pig Tail on Suit Back -->
    <path d="M56 101 Q64 95 66 102 Q67 107 60 106 Q56 105 60 101" fill="none" stroke="#f472b6" stroke-width="3.6" stroke-linecap="round"/>
    <!-- Back of Pig Head + Ears + Crooked Crown -->
    <polygon points="34,36 40,18 52,32" fill="url(#piggie-back-skin)"/>
    <polygon points="86,36 80,18 68,32" fill="url(#piggie-back-skin)"/>
    <ellipse cx="60" cy="48.5" rx="25" ry="20.5" fill="url(#piggie-back-skin)"/>
    <g transform="translate(46, 12) rotate(-12)">
      <polygon points="0,18 4,3.5 12,12 18,1.5 24,12 32,4.5 30,18" fill="#facc15" stroke-width="2.6"/>
    </g>
  </g>
</svg>`;
