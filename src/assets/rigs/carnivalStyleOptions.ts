import type { PaperRigSpec } from '../../types/game';
import {
  CARNIVAL_OF_CARNAGE_FACE_NEUTRAL_SVG,
  CARNIVAL_OF_CARNAGE_FACE_TALK_SVG,
  CARNIVAL_OF_CARNAGE_HEAD_SVG,
  CARNIVAL_OF_CARNAGE_TORSO_SVG,
} from './carnivalOfCarnageVector';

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
 * Helper that restyles the authentic 1992 Carnival of Carnage raw vector paths
 * into rich Paper Mario: TTYD cel-shaded fills while preserving 100% of the
 * original silhouette geometry.
 */
function restyleAuthenticCocSvg(
  rawSvg: string,
  options: {
    magentaFill: string;
    cyanFill: string;
    inkStroke?: string;
    outerStrokeWidth?: number;
    faceBlackFill?: string;
  }
): string {
  const {
    magentaFill,
    cyanFill,
    inkStroke = '#140a1d',
    outerStrokeWidth = 3.2,
    faceBlackFill = '#140a1d',
  } = options;

  return rawSvg
    // Main magenta silhouette contours (head & left chain)
    .replace(
      /fill="#f0027f" stroke="#f0027f" stroke-width="0\.59"/g,
      `fill="${magentaFill}" stroke="${inkStroke}" stroke-width="${outerStrokeWidth}" stroke-linejoin="round" paint-order="stroke fill"`
    )
    // Main cyan silhouette contours (right chain & plaque frame)
    .replace(
      /fill="#00a0c6" stroke="#00a0c6" stroke-width="0\.59"/g,
      `fill="${cyanFill}" stroke="${inkStroke}" stroke-width="${outerStrokeWidth}" stroke-linejoin="round" paint-order="stroke fill"`
    )
    // Inner unstroked magenta fills (plaque & ICP left glyphs)
    .replace(/fill="#f0027f" stroke="none"/g, `fill="${magentaFill}" stroke="none"`)
    // Inner unstroked cyan fills (right hood, curls, cheek shading, grin, ICP right glyphs)
    .replace(/fill="#00a0c6" stroke="none"/g, `fill="${cyanFill}" stroke="none"`)
    // Authentic furrowed black brows & squinted eyes
    .replace(
      /fill="#000000" stroke="#000000" stroke-width="0\.15"/g,
      `fill="${faceBlackFill}" stroke="${inkStroke}" stroke-width="0.65" stroke-linejoin="round" paint-order="stroke fill"`
    );
}

/**
 * Shared clean hand-inked Paper Mario: TTYD Bezier silhouette that faithfully
 * preserves every landmark of the authentic Carnival of Carnage (1992) artwork:
 * - Twin swept magenta-left / cyan-right jester hood prongs & hanging bells
 * - Billowing cloud-like puffy clown hair curls flanking the face
 * - Narrow fierce sculpted jester face with split magenta/cyan shading & pointed chin
 * - Furrowed V-brows, sinister squinted eyes, angular nose ridge & wicked fanged cyan grin
 * - Dual magenta-left / cyan-right link chains suspending the split Cyan/Magenta ICP plaque
 */
function buildCleanTtydCocHead(prefix: string, strokeWidth = 3.2, chunky = false): string {
  const scale = chunky ? 'translate(-4.5 -3.5) scale(1.075 1.055)' : '';
  const openGroup = scale ? `<g transform="${scale}">` : '<g>';
  return `
    ${openGroup}
      <!-- Twin Swept Jester Prongs (Left Hot Magenta, Right Electric Cyan) -->
      <path d="M58 21 C45 6 24 8 22 25 C21 31 24 37 22 43 L28 45 C32 38 35 32 41 30 C44 33 43 41 42 47 L59 44 Z" fill="url(#${prefix}-mag)" stroke="#140a1d" stroke-width="${strokeWidth}" stroke-linejoin="round" />
      <path d="M62 21 C75 6 96 8 98 25 C99 31 96 37 98 43 L92 45 C88 38 85 32 79 30 C76 33 77 41 78 47 L61 44 Z" fill="url(#${prefix}-cyn)" stroke="#140a1d" stroke-width="${strokeWidth}" stroke-linejoin="round" />

      <!-- Glossy TTYD Airbrush Highlights on Prongs -->
      <path d="M29 22 C33 14 45 13 53 19" fill="none" stroke="#ff9ed6" stroke-width="2.4" stroke-linecap="round" opacity="0.72" />
      <path d="M91 22 C87 14 75 13 67 19" fill="none" stroke="#99f6ff" stroke-width="2.4" stroke-linecap="round" opacity="0.72" />

      <!-- Hanging Split Jester Bells -->
      <circle cx="24" cy="45" r="${chunky ? 6.6 : 5.8}" fill="url(#${prefix}-cyn)" stroke="#140a1d" stroke-width="${strokeWidth - 0.3}" />
      <circle cx="22.3" cy="43.2" r="1.7" fill="#ffffff" opacity="0.75" />
      <circle cx="96" cy="45" r="${chunky ? 6.6 : 5.8}" fill="url(#${prefix}-mag)" stroke="#140a1d" stroke-width="${strokeWidth - 0.3}" />
      <circle cx="94.3" cy="43.2" r="1.7" fill="#ffffff" opacity="0.75" />

      <!-- Billowing Puffy Clown Hair Curls (Left Magenta, Right Cyan) -->
      <path d="M42 49 C34 45 25 50 26 57 C20 60 21 69 28 71 C27 78 36 82 43 77 C46 73 45 55 42 49 Z" fill="url(#${prefix}-mag)" stroke="#140a1d" stroke-width="${strokeWidth}" stroke-linejoin="round" />
      <path d="M30 55 C28 58 29 63 33 64 M31 70 C33 74 37 74 39 71" fill="none" stroke="#ff9ed6" stroke-width="2" stroke-linecap="round" opacity="0.55" />

      <path d="M78 49 C86 45 95 50 94 57 C100 60 99 69 92 71 C93 78 84 82 77 77 C74 73 75 55 78 49 Z" fill="url(#${prefix}-cyn)" stroke="#140a1d" stroke-width="${strokeWidth}" stroke-linejoin="round" />
      <path d="M90 55 C92 58 91 63 87 64 M89 70 C87 74 83 74 81 71" fill="none" stroke="#99f6ff" stroke-width="2" stroke-linecap="round" opacity="0.55" />

      <!-- Sculpted Fierce Carnival of Carnage Face & Pointed Chin -->
      <path d="M40 46 C44 37 76 37 80 46 C84 55 82 68 75 77 C70 84 65 92 60 93 C55 92 50 84 45 77 C38 68 36 55 40 46 Z" fill="url(#${prefix}-face-mag)" stroke="#140a1d" stroke-width="${strokeWidth}" stroke-linejoin="round" />

      <!-- Authentic Electric-Cyan Cheek, Brow-Bridge & Chin Split Shading -->
      <path d="M60 40 C69 40 76 42 79 47 C82 55 80 67 74 75 C69 82 65 89 60 91 C57 88 55 84 54 81 C61 81 69 77 72 68 C74 61 70 55 62 56 C61 50 61 45 60 40 Z" fill="url(#${prefix}-face-cyn)" stroke="none" />
      <path d="M41 58 C43 66 47 73 53 79 C55 83 57 88 60 91 C55 90 50 83 46 76 C41 69 39 63 41 58 Z" fill="url(#${prefix}-face-cyn)" stroke="none" opacity="0.88" />

      <!-- Crisp Jester Cap Forehead Seam & Center Peak -->
      <path d="M39 46 Q49 38 60 43 Q71 38 81 46" fill="none" stroke="#140a1d" stroke-width="${strokeWidth - 0.3}" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M46 44 Q60 40 74 44" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity="0.35" />
      <!-- Subtle TTYD Airbrush Cheek Specular Arcs -->
      <path d="M43 63 C44 67 46 70 49 72" fill="none" stroke="#ffb5e0" stroke-width="1.8" stroke-linecap="round" opacity="0.52" />
      <path d="M77 63 C76 67 74 70 71 72" fill="none" stroke="#a5f3fc" stroke-width="1.8" stroke-linecap="round" opacity="0.52" />
    </g>
  `;
}

function buildCleanTtydCocFace(
  prefix: string,
  talking: boolean,
  options?: { glowEyes?: boolean; chunky?: boolean }
): string {
  const glowEyes = options?.glowEyes ?? false;
  const chunky = options?.chunky ?? false;
  const scale = chunky ? 'translate(-4.5 -3.5) scale(1.075 1.055)' : '';
  const openGroup = scale ? `<g transform="${scale}">` : '<g>';
  const browShiftY = talking ? -1.4 : 0;

  return `
    ${openGroup}
      <!-- Authentic Furrowed V-Brows & Sinister Squinted Eyes -->
      <g transform="translate(0 ${browShiftY})">
        <path d="M43 52 C46 47 52 49 58 57 L55 59 C50 53 47 52 44 55 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.1" stroke-linejoin="round" />
        <path d="M77 52 C74 47 68 49 62 57 L65 59 C70 53 73 52 76 55 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.1" stroke-linejoin="round" />

        <!-- Wicked Eye Sockets -->
        <path d="M45 57 C49 56 54 58 57 61 C53 63 47 63 45 59 Z" fill="#140a1d" />
        <path d="M75 57 C71 56 66 58 63 61 C67 63 73 63 75 59 Z" fill="#140a1d" />

        <!-- Expressive TTYD Eye Glints -->
        ${
          glowEyes
            ? `
          <ellipse cx="51.2" cy="59.6" rx="3.1" ry="1.8" fill="#ff52b3" />
          <ellipse cx="68.8" cy="59.6" rx="3.1" ry="1.8" fill="#5ce8ff" />
          <circle cx="50.4" cy="59.1" r="0.95" fill="#ffffff" />
          <circle cx="68.0" cy="59.1" r="0.95" fill="#ffffff" />
        `
            : `
          <ellipse cx="51.3" cy="59.7" rx="2.6" ry="1.5" fill="#ffffff" />
          <ellipse cx="68.7" cy="59.7" rx="2.6" ry="1.5" fill="#ffffff" />
          <circle cx="52.1" cy="59.7" r="1.15" fill="#140a1d" />
          <circle cx="67.9" cy="59.7" r="1.15" fill="#140a1d" />
        `
        }
      </g>

      <!-- Sculpted Angular Nose Ridge Shadow (Authentic CoC, No Ball Nose) -->
      <path d="M58 63 L60 67 L62 63" fill="none" stroke="#140a1d" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M56 66 Q60 69 64 66" fill="none" stroke="#140a1d" stroke-width="1.7" stroke-linecap="round" opacity="0.8" />

      <!-- Wicked Fanged Cyan Grin -->
      ${
        talking
          ? `
        <path d="M48 72 Q60 76 72 72 Q69 86 60 87 Q51 86 48 72 Z" fill="#140a1d" stroke="#140a1d" stroke-width="2" stroke-linejoin="round" />
        <!-- Upper Cyan Fangs -->
        <path d="M50 73 L53 78 L56 74 L60 77.5 L64 74 L67 78 L70 73 Q60 75.5 50 73 Z" fill="url(#${prefix}-cyn)" stroke="#140a1d" stroke-width="1.1" stroke-linejoin="round" />
        <!-- Lower Cyan Teeth -->
        <path d="M53 82 L56 79.5 L60 82 L64 79.5 L67 82 Q60 85.5 53 82 Z" fill="url(#${prefix}-cyn)" stroke="#140a1d" stroke-width="1.1" stroke-linejoin="round" />
      `
          : `
        <path d="M47.5 72 Q60 77.5 72.5 72 Q70 82 60 82.5 Q50 82 47.5 72 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.9" stroke-linejoin="round" />
        <path d="M49.5 73.2 L53 78.2 L56.5 75.2 L60 79 L63.5 75.2 L67 78.2 L70.5 73.2 L68 79.6 Q60 81.6 52 79.6 Z" fill="url(#${prefix}-cyn)" stroke="#140a1d" stroke-width="1" stroke-linejoin="round" />
      `
      }
    </g>
  `;
}

function buildCleanTtydCocTorso(
  prefix: string,
  options?: {
    chromeChains?: boolean;
    goldPlaqueBorder?: boolean;
    chunky?: boolean;
  }
): string {
  const chromeChains = options?.chromeChains ?? false;
  const goldPlaqueBorder = options?.goldPlaqueBorder ?? false;
  const chunky = options?.chunky ?? false;
  const leftChainFill = chromeChains ? `url(#${prefix}-chrome)` : `url(#${prefix}-mag)`;
  const rightChainFill = chromeChains ? `url(#${prefix}-chrome)` : `url(#${prefix}-cyn)`;
  const sw = chunky ? 3.4 : 3.0;
  const plaqueY = chunky ? 105 : 107;
  const plaqueH = chunky ? 25 : 23;

  return `
    <!-- Authentic Dual Hanging Chains (Left Magenta, Right Cyan) -->
    <!-- Left Chain Links -->
    <g>
      <ellipse cx="42" cy="83" rx="6.2" ry="4.2" transform="rotate(-24 42 83)" fill="none" stroke="#140a1d" stroke-width="6.4" />
      <ellipse cx="42" cy="83" rx="6.2" ry="4.2" transform="rotate(-24 42 83)" fill="none" stroke="${leftChainFill}" stroke-width="3.2" />
      <ellipse cx="38" cy="93" rx="6.2" ry="4.2" transform="rotate(28 38 93)" fill="none" stroke="#140a1d" stroke-width="6.4" />
      <ellipse cx="38" cy="93" rx="6.2" ry="4.2" transform="rotate(28 38 93)" fill="none" stroke="${leftChainFill}" stroke-width="3.2" />
      <ellipse cx="44" cy="102" rx="6.2" ry="4.2" transform="rotate(-20 44 102)" fill="none" stroke="#140a1d" stroke-width="6.4" />
      <ellipse cx="44" cy="102" rx="6.2" ry="4.2" transform="rotate(-20 44 102)" fill="none" stroke="${leftChainFill}" stroke-width="3.2" />
    </g>

    <!-- Right Chain Links -->
    <g>
      <ellipse cx="78" cy="83" rx="6.2" ry="4.2" transform="rotate(24 78 83)" fill="none" stroke="#140a1d" stroke-width="6.4" />
      <ellipse cx="78" cy="83" rx="6.2" ry="4.2" transform="rotate(24 78 83)" fill="none" stroke="${rightChainFill}" stroke-width="3.2" />
      <ellipse cx="82" cy="93" rx="6.2" ry="4.2" transform="rotate(-28 82 93)" fill="none" stroke="#140a1d" stroke-width="6.4" />
      <ellipse cx="82" cy="93" rx="6.2" ry="4.2" transform="rotate(-28 82 93)" fill="none" stroke="${rightChainFill}" stroke-width="3.2" />
      <ellipse cx="76" cy="102" rx="6.2" ry="4.2" transform="rotate(20 76 102)" fill="none" stroke="#140a1d" stroke-width="6.4" />
      <ellipse cx="76" cy="102" rx="6.2" ry="4.2" transform="rotate(20 76 102)" fill="none" stroke="${rightChainFill}" stroke-width="3.2" />
    </g>

    <!-- Authentic Split-Polarity Rectangular ICP Plaque (Cyan Left / Magenta Right) -->
    <rect x="33" y="${plaqueY}" width="54" height="${plaqueH}" rx="4" fill="url(#${prefix}-cyn)" stroke="#140a1d" stroke-width="${sw}" />
    <path d="M60 ${plaqueY} L83 ${plaqueY} Q87 ${plaqueY} 87 ${plaqueY + 4} L87 ${plaqueY + plaqueH - 4} Q87 ${plaqueY + plaqueH} 83 ${plaqueY + plaqueH} L60 ${plaqueY + plaqueH} Z" fill="url(#${prefix}-mag)" stroke="none" />
    <!-- Glossy Top Bevel Highlight -->
    <line x1="36" y1="${plaqueY + 2.6}" x2="84" y2="${plaqueY + 2.6}" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.45" />
    <!-- Crisp Outer Plaque Border -->
    <rect x="33" y="${plaqueY}" width="54" height="${plaqueH}" rx="4" fill="none" stroke="${goldPlaqueBorder ? `url(#${prefix}-gold)` : '#140a1d'}" stroke-width="${goldPlaqueBorder ? 3.2 : sw}" />
    ${goldPlaqueBorder ? `<rect x="31.5" y="${plaqueY - 1.5}" width="57" height="${plaqueH + 3}" rx="5" fill="none" stroke="#140a1d" stroke-width="2.2" />` : ''}

    <!-- Inverted Block "ICP" Letters (Magenta I & Left-C on Cyan, Cyan Right-C & P on Magenta) -->
    <g transform="translate(0 ${chunky ? -1 : 0})">
      <!-- Letter I (Magenta on Cyan) -->
      <path d="M38 111 H50 V114.5 H46.2 V122.5 H50 V126 H38 V122.5 H41.8 V114.5 H38 Z" fill="url(#${prefix}-mag)" stroke="#140a1d" stroke-width="1.3" stroke-linejoin="round" />
      <!-- Letter C Left Half (Magenta on Cyan) -->
      <path d="M60 111 H55 L51.5 114.5 V122.5 L55 126 H60 V122.3 H56.4 V114.7 H60 Z" fill="url(#${prefix}-mag)" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
      <!-- Letter C Right Half (Cyan on Magenta) -->
      <path d="M60 111 H64.8 L67.8 114.2 V117 H63.6 V114.7 H60 Z M60 122.3 H63.6 V120 H67.8 V122.8 L64.8 126 H60 Z" fill="url(#${prefix}-cyn)" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
      <!-- Letter P (Cyan on Magenta) -->
      <path d="M70.5 111 H79.5 L82.5 113.8 V119 L79.5 121.4 H74.8 V126 H70.5 Z M74.8 114.4 V118.2 H78.1 V114.4 Z" fill="url(#${prefix}-cyn)" stroke="#140a1d" stroke-width="1.3" stroke-linejoin="round" fill-rule="evenodd" />
    </g>
  `;
}

/**
 * Five Paper Mario: The Thousand-Year Door (TTYD) stylized interpretations
 * of Card #1 — Carnival of Carnage (1992) that ALL keep the unmistakable
 * original silhouette, color split, fierce expression, dual chains, and ICP plaque.
 */
export const CARNIVAL_STYLE_OPTIONS: StylizedCardOption[] = [
  // =========================================================================
  // OPTION 1: TTYD AIRBRUSH REMASTER (1:1 Authentic Silhouette + Cel-Shading)
  // =========================================================================
  {
    id: 'coc-style-1-airbrush',
    optionNumber: 1,
    title: 'TTYD Airbrush Faithful',
    archetype: 'Exact 1:1 Silhouette',
    styleInspiration: 'Original Vector · Koops · Flurrie',
    highlights: [
      'Preserves 100% of your exact original 1992 Carnival of Carnage vector shape',
      'Upgrades flat tones to glossy TTYD airbrushed magenta & cyan cel gradients',
      'Adds bold #140a1d ink outlines, specular highlights & twinkling bell glints',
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
          id: 'torso',
          zIndex: 4,
          pivotX: 60,
          pivotY: 96,
          svgPaths: `
            <defs>
              <linearGradient id="coc1-mag" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ff6ac2" />
                <stop offset="52%" stop-color="#f0027f" />
                <stop offset="100%" stop-color="#8b0349" />
              </linearGradient>
              <linearGradient id="coc1-cyn" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#6ef0ff" />
                <stop offset="52%" stop-color="#00a0c6" />
                <stop offset="100%" stop-color="#04566e" />
              </linearGradient>
              <radialGradient id="coc1-spark" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="100%" stop-color="#fef08a" />
              </radialGradient>
            </defs>
            ${restyleAuthenticCocSvg(CARNIVAL_OF_CARNAGE_TORSO_SVG, {
              magentaFill: 'url(#coc1-mag)',
              cyanFill: 'url(#coc1-cyn)',
              outerStrokeWidth: 1.5,
            })}
            <!-- Glossy TTYD Bevel Rim on Plaque -->
            <line x1="37" y1="111.5" x2="82" y2="111.5" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity="0.48" />
          `,
        },
        {
          id: 'head',
          zIndex: 7,
          pivotX: 60,
          pivotY: 62,
          svgPaths: `
            ${restyleAuthenticCocSvg(CARNIVAL_OF_CARNAGE_HEAD_SVG, {
              magentaFill: 'url(#coc1-mag)',
              cyanFill: 'url(#coc1-cyn)',
              outerStrokeWidth: 2.8,
            })}
            <!-- Subtle TTYD Specular Rim Highlights on Hood Prongs & Bells -->
            <path d="M32 21 C37 13 47 11 54 15" fill="none" stroke="#ffb3df" stroke-width="2.2" stroke-linecap="round" opacity="0.72" />
            <path d="M84 16 C90 20 93 27 90 34" fill="none" stroke="#a5f3fc" stroke-width="2.2" stroke-linecap="round" opacity="0.72" />
            <polygon data-twinkle="true" points="22,36 23.4,39 26.5,40.2 23.4,41.4 22,44.4 20.6,41.4 17.5,40.2 20.6,39" fill="url(#coc1-spark)" stroke="#140a1d" stroke-width="0.9" stroke-linejoin="round" />
            <polygon data-twinkle="true" points="92,37 93.4,40 96.5,41.2 93.4,42.4 92,45.4 90.6,42.4 87.5,41.2 90.6,40" fill="url(#coc1-spark)" stroke="#140a1d" stroke-width="0.9" stroke-linejoin="round" />
          `,
        },
        {
          id: 'faceNeutral',
          zIndex: 8,
          pivotX: 60,
          pivotY: 62,
          svgPaths: `
            ${restyleAuthenticCocSvg(CARNIVAL_OF_CARNAGE_FACE_NEUTRAL_SVG, {
              magentaFill: 'url(#coc1-mag)',
              cyanFill: 'url(#coc1-cyn)',
            })}
            <!-- Crisp TTYD Specular Glints Aligned Inside Authentic Squinted Eyes -->
            <circle cx="51.5" cy="58.4" r="1.3" fill="#ffffff" />
            <circle cx="65.2" cy="57.7" r="1.3" fill="#ffffff" />
          `,
        },
        {
          id: 'faceTalk',
          zIndex: 8,
          pivotX: 60,
          pivotY: 62,
          svgPaths: `
            ${restyleAuthenticCocSvg(CARNIVAL_OF_CARNAGE_FACE_TALK_SVG, {
              magentaFill: 'url(#coc1-mag)',
              cyanFill: 'url(#coc1-cyn)',
            })}
            <circle cx="51.5" cy="57.8" r="1.4" fill="#ffffff" />
            <circle cx="65.2" cy="57.1" r="1.4" fill="#ffffff" />
          `,
        },
      ],
    },
  },

  // =========================================================================
  // OPTION 2: TTYD SMOOTH INK REDRAW (Clean Hand-Inked Vector)
  // =========================================================================
  {
    id: 'coc-style-2-ink-redraw',
    optionNumber: 2,
    title: 'TTYD Smooth Ink Redraw',
    archetype: 'Clean Bezier Redraw',
    styleInspiration: 'Mario · Goombella · Lady Bow',
    highlights: [
      'Clean hand-inked Bezier redraw of the exact jester silhouette, curls & pointed chin',
      'Smooth Paper Mario airbrush cel-shading with crisp dark-ink line weight',
      'Sculpted dual magenta/cyan link chains & beveled split-polarity ICP plaque',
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
          id: 'torso',
          zIndex: 4,
          pivotX: 60,
          pivotY: 96,
          svgPaths: `
            <defs>
              <linearGradient id="coc2-mag" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ff69c0" />
                <stop offset="55%" stop-color="#f0027f" />
                <stop offset="100%" stop-color="#960350" />
              </linearGradient>
              <linearGradient id="coc2-cyn" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#6ef0ff" />
                <stop offset="55%" stop-color="#00a0c6" />
                <stop offset="100%" stop-color="#045973" />
              </linearGradient>
              <radialGradient id="coc2-face-mag" cx="34%" cy="30%" r="72%">
                <stop offset="0%" stop-color="#ff7ac8" />
                <stop offset="60%" stop-color="#f0027f" />
                <stop offset="100%" stop-color="#9b0454" />
              </radialGradient>
              <linearGradient id="coc2-face-cyn" x1="15%" y1="10%" x2="85%" y2="100%">
                <stop offset="0%" stop-color="#58e7ff" />
                <stop offset="55%" stop-color="#00a0c6" />
                <stop offset="100%" stop-color="#055f7a" />
              </linearGradient>
            </defs>
            ${buildCleanTtydCocTorso('coc2')}
          `,
        },
        {
          id: 'head',
          zIndex: 7,
          pivotX: 60,
          pivotY: 62,
          svgPaths: buildCleanTtydCocHead('coc2', 3.2, false),
        },
        {
          id: 'faceNeutral',
          zIndex: 8,
          pivotX: 60,
          pivotY: 62,
          svgPaths: buildCleanTtydCocFace('coc2', false),
        },
        {
          id: 'faceTalk',
          zIndex: 8,
          pivotX: 60,
          pivotY: 62,
          svgPaths: buildCleanTtydCocFace('coc2', true),
        },
      ],
    },
  },

  // =========================================================================
  // OPTION 3: TTYD ARTICULATED STAR SPIRIT (Original Bust + Floating Hands)
  // =========================================================================
  {
    id: 'coc-style-3-star-spirit',
    optionNumber: 3,
    title: 'Articulated Star Spirit',
    archetype: 'Original Bust + Hands',
    styleInspiration: 'Madame Flurrie · Ghost T. · Milenko',
    highlights: [
      'Authentic CoC jester silhouette, curls, fierce face & split ICP plaque intact',
      'Adds detached floating Paper Mario gloved hands with split jester cuffs',
      'Hands sway & gesture dynamically during float, talk & battle powers',
    ],
    recommendedAnim: 'float',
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
          id: 'torso',
          zIndex: 4,
          pivotX: 60,
          pivotY: 96,
          svgPaths: `
            <defs>
              <linearGradient id="coc3-mag" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ff72c6" />
                <stop offset="52%" stop-color="#f0027f" />
                <stop offset="100%" stop-color="#8d034c" />
              </linearGradient>
              <linearGradient id="coc3-cyn" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#75f2ff" />
                <stop offset="52%" stop-color="#00a0c6" />
                <stop offset="100%" stop-color="#04556e" />
              </linearGradient>
              <radialGradient id="coc3-face-mag" cx="36%" cy="28%" r="72%">
                <stop offset="0%" stop-color="#ff85ce" />
                <stop offset="58%" stop-color="#f0027f" />
                <stop offset="100%" stop-color="#960452" />
              </radialGradient>
              <linearGradient id="coc3-face-cyn" x1="15%" y1="10%" x2="85%" y2="100%">
                <stop offset="0%" stop-color="#61e9ff" />
                <stop offset="55%" stop-color="#00a0c6" />
                <stop offset="100%" stop-color="#055d78" />
              </linearGradient>
              <radialGradient id="coc3-glove" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="72%" stop-color="#f1eef7" />
                <stop offset="100%" stop-color="#c9c0dc" />
              </radialGradient>
            </defs>
            ${buildCleanTtydCocTorso('coc3')}
          `,
        },
        {
          // Detached floating TTYD left gloved hand with scalloped magenta jester cuff
          id: 'leftArm',
          zIndex: 6,
          pivotX: 24,
          pivotY: 96,
          svgPaths: `
            <path d="M27 89 C23 86 19 88 20 93 L25 101 C28 100 30 95 27 89 Z" fill="url(#coc3-mag)" stroke="#140a1d" stroke-width="2.6" stroke-linejoin="round" />
            <path d="M23 90 C15 86 9 91 10 97 C10.5 103 17 106 23 103 C27 101 27.5 94 23 90 Z" fill="url(#coc3-glove)" stroke="#140a1d" stroke-width="2.8" stroke-linejoin="round" />
            <path d="M13 94 L18 96 M13.5 99 L18.5 99.5" fill="none" stroke="#140a1d" stroke-width="1.8" stroke-linecap="round" />
          `,
        },
        {
          // Detached floating TTYD right gloved hand with scalloped cyan jester cuff
          id: 'rightArm',
          zIndex: 6,
          pivotX: 96,
          pivotY: 96,
          svgPaths: `
            <path d="M93 89 C97 86 101 88 100 93 L95 101 C92 100 90 95 93 89 Z" fill="url(#coc3-cyn)" stroke="#140a1d" stroke-width="2.6" stroke-linejoin="round" />
            <path d="M97 90 C105 86 111 91 110 97 C109.5 103 103 106 97 103 C93 101 92.5 94 97 90 Z" fill="url(#coc3-glove)" stroke="#140a1d" stroke-width="2.8" stroke-linejoin="round" />
            <path d="M107 94 L102 96 M106.5 99 L101.5 99.5" fill="none" stroke="#140a1d" stroke-width="1.8" stroke-linecap="round" />
          `,
        },
        {
          id: 'head',
          zIndex: 7,
          pivotX: 60,
          pivotY: 62,
          svgPaths: buildCleanTtydCocHead('coc3', 3.2, false),
        },
        {
          id: 'faceNeutral',
          zIndex: 8,
          pivotX: 60,
          pivotY: 62,
          svgPaths: buildCleanTtydCocFace('coc3', false),
        },
        {
          id: 'faceTalk',
          zIndex: 8,
          pivotX: 60,
          pivotY: 62,
          svgPaths: buildCleanTtydCocFace('coc3', true),
        },
      ],
    },
  },

  // =========================================================================
  // OPTION 4: TWILIGHT CUTOUT FOIL (High-Contrast Shadow-Box & Chrome Chains)
  // =========================================================================
  {
    id: 'coc-style-4-twilight-foil',
    optionNumber: 4,
    title: 'Twilight Cutout Foil',
    archetype: 'Dark Theatrical Foil',
    styleInspiration: 'Twilight Town · Merlon · Bobbery',
    highlights: [
      'Authentic CoC silhouette rendered with deep midnight-violet shadow contrast',
      'Glowing dual-color magenta & cyan eyes beneath his furrowed V-brows',
      'Metallic chrome link chains, gold-beveled ICP plaque & twinkling stars',
    ],
    recommendedAnim: 'float',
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
          id: 'backProp',
          zIndex: 1,
          pivotX: 60,
          pivotY: 56,
          svgPaths: `
            <polygon data-twinkle="true" points="16,20 18.5,25 23.5,27 18.5,29 16,34 13.5,29 8.5,27 13.5,25" fill="#fde047" stroke="#140a1d" stroke-width="1.8" stroke-linejoin="round" />
            <polygon data-twinkle="true" points="104,20 106.5,25 111.5,27 106.5,29 104,34 101.5,29 96.5,27 101.5,25" fill="#5ce8ff" stroke="#140a1d" stroke-width="1.8" stroke-linejoin="round" />
          `,
        },
        {
          id: 'torso',
          zIndex: 4,
          pivotX: 60,
          pivotY: 96,
          svgPaths: `
            <defs>
              <linearGradient id="coc4-mag" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ff52b3" />
                <stop offset="50%" stop-color="#c9026b" />
                <stop offset="100%" stop-color="#4e0430" />
              </linearGradient>
              <linearGradient id="coc4-cyn" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#5eeeff" />
                <stop offset="50%" stop-color="#0085a8" />
                <stop offset="100%" stop-color="#062e45" />
              </linearGradient>
              <radialGradient id="coc4-face-mag" cx="35%" cy="32%" r="72%">
                <stop offset="0%" stop-color="#e11d85" />
                <stop offset="62%" stop-color="#7c0a4a" />
                <stop offset="100%" stop-color="#25092d" />
              </radialGradient>
              <linearGradient id="coc4-face-cyn" x1="10%" y1="0%" x2="90%" y2="100%">
                <stop offset="0%" stop-color="#22d3ee" />
                <stop offset="58%" stop-color="#086d8a" />
                <stop offset="100%" stop-color="#131a3a" />
              </linearGradient>
              <linearGradient id="coc4-chrome" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="50%" stop-color="#cbd5e1" />
                <stop offset="100%" stop-color="#475569" />
              </linearGradient>
              <linearGradient id="coc4-gold" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#fef08a" />
                <stop offset="55%" stop-color="#f59e0b" />
                <stop offset="100%" stop-color="#92400e" />
              </linearGradient>
            </defs>
            ${buildCleanTtydCocTorso('coc4', { chromeChains: true, goldPlaqueBorder: true })}
          `,
        },
        {
          id: 'head',
          zIndex: 7,
          pivotX: 60,
          pivotY: 62,
          svgPaths: buildCleanTtydCocHead('coc4', 3.4, false),
        },
        {
          id: 'faceNeutral',
          zIndex: 8,
          pivotX: 60,
          pivotY: 62,
          svgPaths: buildCleanTtydCocFace('coc4', false, { glowEyes: true }),
        },
        {
          id: 'faceTalk',
          zIndex: 8,
          pivotX: 60,
          pivotY: 62,
          svgPaths: buildCleanTtydCocFace('coc4', true, { glowEyes: true }),
        },
      ],
    },
  },

  // =========================================================================
  // OPTION 5: TTYD MIDWAY BOSS COLLAR (Authentic CoC + Harlequin Mantle)
  // =========================================================================
  {
    id: 'coc-style-5-boss-mantle',
    optionNumber: 5,
    title: 'TTYD Midway Boss Mantle',
    archetype: 'Flared Jester Collar',
    styleInspiration: 'Grubba · Koops · Wonky · Mario',
    highlights: [
      'Authentic CoC head, curls & split ICP plaque framed by a flared harlequin collar',
      'Wider glossy TTYD cartoon eyes & extra-bold 3.6px comic-ink outlines',
      'Heavier heroic presence built to match Juggalo Soul, Violent J & boss battles',
    ],
    recommendedAnim: 'idle',
    rig: {
      id: 'spirit-carnival-of-carnage',
      label: 'Carnival of Carnage (Style 5)',
      category: 'spirit',
      viewBox: '0 0 120 140',
      strokeWidth: 3.6,
      stickerBorderWidth: 3.0,
      auraColor: '#fbbf24',
      parts: [
        {
          // Flared split magenta/cyan jester collar & shadowed cape mantle behind chains
          id: 'backProp',
          zIndex: 2,
          pivotX: 60,
          pivotY: 94,
          svgPaths: `
            <defs>
              <linearGradient id="coc5-mag" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ff78ca" />
                <stop offset="48%" stop-color="#f0027f" />
                <stop offset="100%" stop-color="#960452" />
              </linearGradient>
              <linearGradient id="coc5-cyn" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#7ef4ff" />
                <stop offset="48%" stop-color="#00a8cf" />
                <stop offset="100%" stop-color="#045973" />
              </linearGradient>
              <radialGradient id="coc5-face-mag" cx="38%" cy="28%" r="70%">
                <stop offset="0%" stop-color="#ff8dd4" />
                <stop offset="56%" stop-color="#f0027f" />
                <stop offset="100%" stop-color="#9c0456" />
              </radialGradient>
              <linearGradient id="coc5-face-cyn" x1="15%" y1="10%" x2="85%" y2="100%">
                <stop offset="0%" stop-color="#6df0ff" />
                <stop offset="54%" stop-color="#00a5cc" />
                <stop offset="100%" stop-color="#05627d" />
              </linearGradient>
              <linearGradient id="coc5-mantle" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#2a1242" />
                <stop offset="100%" stop-color="#11071e" />
              </linearGradient>
              <radialGradient id="coc5-gold" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stop-color="#fef08a" />
                <stop offset="65%" stop-color="#f59e0b" />
                <stop offset="100%" stop-color="#b45309" />
              </radialGradient>
            </defs>
            <path d="M22 88 L42 78 L60 90 L78 78 L98 88 L88 108 L60 116 L32 108 Z" fill="url(#coc5-mantle)" stroke="#140a1d" stroke-width="3.4" stroke-linejoin="round" />
            <!-- Left Flared Magenta Jester Collar Points -->
            <path d="M60 88 L41 79 L21 89 L32 102 L46 95 L56 105 Z" fill="url(#coc5-mag)" stroke="#140a1d" stroke-width="3.2" stroke-linejoin="round" />
            <!-- Right Flared Cyan Jester Collar Points -->
            <path d="M60 88 L79 79 L99 89 L88 102 L74 95 L64 105 Z" fill="url(#coc5-cyn)" stroke="#140a1d" stroke-width="3.2" stroke-linejoin="round" />
            <!-- Collar Tip Bells -->
            <circle cx="21" cy="90" r="4.2" fill="url(#coc5-gold)" stroke="#140a1d" stroke-width="2.2" />
            <circle cx="99" cy="90" r="4.2" fill="url(#coc5-gold)" stroke="#140a1d" stroke-width="2.2" />
          `,
        },
        {
          id: 'torso',
          zIndex: 4,
          pivotX: 60,
          pivotY: 98,
          svgPaths: buildCleanTtydCocTorso('coc5', { chunky: true }),
        },
        {
          // Chunkier wide-swept jester horns + fuller TTYD curls + authentic narrow chin
          id: 'head',
          zIndex: 7,
          pivotX: 60,
          pivotY: 58,
          svgPaths: `
            <g transform="translate(-3.6 -3) scale(1.06 1.04)">
              <!-- Extra-Plump Swept Jester Horns -->
              <path d="M58 21 C43 3 20 7 18 27 C17 34 22 40 20 45 L28 47 C32 39 36 32 42 30 C44 34 43 41 42 47 L59 44 Z" fill="url(#coc5-mag)" stroke="#140a1d" stroke-width="3.6" stroke-linejoin="round" />
              <path d="M62 21 C77 3 100 7 102 27 C103 34 98 40 100 45 L92 47 C88 39 84 32 78 30 C76 34 77 41 78 47 L61 44 Z" fill="url(#coc5-cyn)" stroke="#140a1d" stroke-width="3.6" stroke-linejoin="round" />
              <path d="M26 22 C31 12 45 11 53 18" fill="none" stroke="#ffaadf" stroke-width="2.8" stroke-linecap="round" opacity="0.78" />
              <path d="M94 22 C89 12 75 11 67 18" fill="none" stroke="#a8f8ff" stroke-width="2.8" stroke-linecap="round" opacity="0.78" />
              <!-- Gold-Rimmed Split Bells -->
              <circle cx="21" cy="47" r="6.8" fill="url(#coc5-cyn)" stroke="#140a1d" stroke-width="3.2" />
              <circle cx="19" cy="45" r="2" fill="#ffffff" opacity="0.82" />
              <circle cx="99" cy="47" r="6.8" fill="url(#coc5-mag)" stroke="#140a1d" stroke-width="3.2" />
              <circle cx="97" cy="45" r="2" fill="#ffffff" opacity="0.82" />
              <!-- Plump Cloud Curls -->
              <path d="M41 49 C32 45 23 50 24 58 C18 62 20 71 27 73 C26 80 36 83 43 78 Z" fill="url(#coc5-mag)" stroke="#140a1d" stroke-width="3.5" stroke-linejoin="round" />
              <path d="M79 49 C88 45 97 50 96 58 C102 62 100 71 93 73 C94 80 84 83 77 78 Z" fill="url(#coc5-cyn)" stroke="#140a1d" stroke-width="3.5" stroke-linejoin="round" />
              <!-- Bold Sculpted CoC Head & Pointed Chin -->
              <path d="M38 46 C42 36 78 36 82 46 C86 55 83 68 76 77 C71 84 65 92 60 93 C55 92 49 84 44 77 C37 68 34 55 38 46 Z" fill="url(#coc5-face-mag)" stroke="#140a1d" stroke-width="3.6" stroke-linejoin="round" />
              <path d="M60 39 C70 39 77 41 81 47 C84 55 81 67 75 75 C70 82 65 89 60 91 C57 88 55 84 54 81 C62 81 70 77 73 68 C75 61 71 55 62 56 Z" fill="url(#coc5-face-cyn)" stroke="none" />
              <path d="M40 58 C42 66 46 73 53 79 C55 83 57 88 60 91 C55 90 50 83 45 76 C40 69 38 63 40 58 Z" fill="url(#coc5-face-cyn)" stroke="none" opacity="0.88" />
              <!-- Chunky Cap Brow Band -->
              <path d="M38 46 Q49 38 60 43 Q71 38 82 46" fill="none" stroke="#140a1d" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" />
            </g>
          `,
        },
        {
          // Wider Expressive TTYD Boss Eyes + Authentic Furrowed V-Brows & Fanged Grin
          id: 'faceNeutral',
          zIndex: 8,
          pivotX: 60,
          pivotY: 58,
          svgPaths: `
            <g transform="translate(-3.6 -3) scale(1.06 1.04)">
              <ellipse cx="50" cy="58.5" rx="5.4" ry="4.4" fill="#ffffff" stroke="#140a1d" stroke-width="2.6" />
              <ellipse cx="70" cy="58.5" rx="5.4" ry="4.4" fill="#ffffff" stroke="#140a1d" stroke-width="2.6" />
              <circle cx="51.4" cy="59" r="2.2" fill="#140a1d" />
              <circle cx="68.6" cy="59" r="2.2" fill="#140a1d" />
              <circle cx="50.6" cy="57.7" r="0.9" fill="#ffffff" />
              <circle cx="67.8" cy="57.7" r="0.9" fill="#ffffff" />
              <!-- Heavy Furrowed V-Brows Over Eyes -->
              <path d="M41 51 C46 46 53 49 58.5 57.5 L54.5 59.5 C49.5 54 46 53 42.5 55.5 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
              <path d="M79 51 C74 46 67 49 61.5 57.5 L65.5 59.5 C70.5 54 74 53 77.5 55.5 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
              <path d="M58 63.5 L60 67.2 L62 63.5" fill="none" stroke="#140a1d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
              <!-- Bold Fanged Cyan Grin -->
              <path d="M46.5 71.5 Q60 77.5 73.5 71.5 Q70.5 82.5 60 83 Q49.5 82.5 46.5 71.5 Z" fill="#140a1d" stroke="#140a1d" stroke-width="2.2" stroke-linejoin="round" />
              <path d="M49 73 L53 78.2 L56.5 75.2 L60 79.2 L63.5 75.2 L67 78.2 L71 73 L68.2 80 Q60 82 51.8 80 Z" fill="url(#coc5-cyn)" stroke="#140a1d" stroke-width="1.1" stroke-linejoin="round" />
            </g>
          `,
        },
        {
          id: 'faceTalk',
          zIndex: 8,
          pivotX: 60,
          pivotY: 58,
          svgPaths: `
            <g transform="translate(-3.6 -3) scale(1.06 1.04)">
              <g transform="translate(0 -1.5)">
                <ellipse cx="50" cy="58.5" rx="5.4" ry="4.4" fill="#ffffff" stroke="#140a1d" stroke-width="2.6" />
                <ellipse cx="70" cy="58.5" rx="5.4" ry="4.4" fill="#ffffff" stroke="#140a1d" stroke-width="2.6" />
                <circle cx="51.4" cy="59" r="2.2" fill="#140a1d" />
                <circle cx="68.6" cy="59" r="2.2" fill="#140a1d" />
                <circle cx="50.6" cy="57.7" r="0.9" fill="#ffffff" />
                <circle cx="67.8" cy="57.7" r="0.9" fill="#ffffff" />
                <path d="M41 51 C46 46 53 49 58.5 57.5 L54.5 59.5 C49.5 54 46 53 42.5 55.5 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
                <path d="M79 51 C74 46 67 49 61.5 57.5 L65.5 59.5 C70.5 54 74 53 77.5 55.5 Z" fill="#140a1d" stroke="#140a1d" stroke-width="1.2" stroke-linejoin="round" />
              </g>
              <path d="M58 63 L60 66.7 L62 63" fill="none" stroke="#140a1d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M47 71.5 Q60 76 73 71.5 Q70 86.5 60 87.5 Q50 86.5 47 71.5 Z" fill="#140a1d" stroke="#140a1d" stroke-width="2.2" stroke-linejoin="round" />
              <path d="M49.5 72.8 L53 78 L56.5 74.2 L60 77.8 L63.5 74.2 L67 78 L70.5 72.8 Q60 75.5 49.5 72.8 Z" fill="url(#coc5-cyn)" stroke="#140a1d" stroke-width="1.1" stroke-linejoin="round" />
              <path d="M52.5 82.5 L56 80 L60 82.5 L64 80 L67.5 82.5 Q60 86 52.5 82.5 Z" fill="url(#coc5-cyn)" stroke="#140a1d" stroke-width="1.1" stroke-linejoin="round" />
            </g>
          `,
        },
      ],
    },
  },
];
