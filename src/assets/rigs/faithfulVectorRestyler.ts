import type { RigPart } from '../../types/game';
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
import {
  JACK_JECKEL_BACK_PROP_SVG,
  JACK_JECKEL_FACE_NEUTRAL_SVG,
  JACK_JECKEL_FACE_TALK_SVG,
  JACK_JECKEL_HEAD_SVG,
  JACK_JECKEL_LEFT_ARM_SVG,
  JACK_JECKEL_RIGHT_ARM_SVG,
  JACK_JECKEL_TORSO_SVG,
  JAKE_JECKEL_BACK_PROP_SVG,
  JAKE_JECKEL_FACE_NEUTRAL_SVG,
  JAKE_JECKEL_FACE_TALK_SVG,
  JAKE_JECKEL_HEAD_SVG,
  JAKE_JECKEL_LEFT_ARM_SVG,
  JAKE_JECKEL_RIGHT_ARM_SVG,
  JAKE_JECKEL_TORSO_SVG,
} from './jeckelBrothersVector';

/**
 * Authentic Paper Mario: TTYD Flat-Cel Paper Cutout builders for Cards #1–#5
 * (#1 CoC, #2 Ringmaster, #3 Riddle Box, #4 Great Milenko, #5A Jake & #5B Jack Jeckel).
 *
 * Preserves 100% of every iconic Joker's Card silhouette, holographic class hook,
 * and Jeckel juggling rig while upgrading fills to crisp 2-tone stepped flat-cel planes
 * and bold #140d14 comic ink (`paint-order="stroke fill"`) with zero white sticker halo.
 */

// ---------------------------------------------------------------------------
// 1. CARNIVAL OF CARNAGE (1992) — TTYD Flat-Cel Cutout (prefix: rig-coc-)
// ---------------------------------------------------------------------------
function restyleFaithfulCocSvg(rawSvg: string, outerStrokeWidth = 3.2): string {
  return rawSvg
    .replace(
      /fill="#f0027f" stroke="#f0027f" stroke-width="0\.59"/g,
      `fill="url(#rig-coc-mag)" stroke="#140d14" stroke-width="${outerStrokeWidth}" stroke-linejoin="round" paint-order="stroke fill"`
    )
    .replace(
      /fill="#00a0c6" stroke="#00a0c6" stroke-width="0\.59"/g,
      `fill="url(#rig-coc-cyn)" stroke="#140d14" stroke-width="${outerStrokeWidth}" stroke-linejoin="round" paint-order="stroke fill"`
    )
    .replace(/fill="#f0027f" stroke="none"/g, 'fill="url(#rig-coc-mag)" stroke="none"')
    .replace(/fill="#00a0c6" stroke="none"/g, 'fill="url(#rig-coc-cyn)" stroke="none"')
    .replace(
      /fill="#000000" stroke="#000000" stroke-width="0\.15"/g,
      'fill="#140d14" stroke="#140d14" stroke-width="0.7" stroke-linejoin="round" paint-order="stroke fill"'
    );
}

export function buildFaithfulCocParts(): RigPart[] {
  return [
    {
      id: 'torso',
      zIndex: 4,
      pivotX: 60,
      pivotY: 96,
      svgPaths: `
        <defs>
          <linearGradient id="rig-coc-mag" x1="0" y1="0" x2="1" y2="0.25">
            <stop offset="0%" stop-color="#f0027f" />
            <stop offset="68%" stop-color="#f0027f" />
            <stop offset="68.1%" stop-color="#b4025f" />
            <stop offset="100%" stop-color="#b4025f" />
          </linearGradient>
          <linearGradient id="rig-coc-cyn" x1="0" y1="0" x2="1" y2="0.25">
            <stop offset="0%" stop-color="#00b4dc" />
            <stop offset="68%" stop-color="#00a0c6" />
            <stop offset="68.1%" stop-color="#046c88" />
            <stop offset="100%" stop-color="#046c88" />
          </linearGradient>
          <linearGradient id="rig-coc-spark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="55%" stop-color="#ffffff" />
            <stop offset="55.1%" stop-color="#fde047" />
            <stop offset="100%" stop-color="#fde047" />
          </linearGradient>
        </defs>
        ${restyleFaithfulCocSvg(CARNIVAL_OF_CARNAGE_TORSO_SVG, 1.8)}
        <line x1="37" y1="111.5" x2="82" y2="111.5" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity="0.65" />
      `,
    },
    {
      id: 'head',
      zIndex: 7,
      pivotX: 60,
      pivotY: 62,
      svgPaths: `
        ${restyleFaithfulCocSvg(CARNIVAL_OF_CARNAGE_HEAD_SVG, 3.2)}
        <path d="M32 21 C37 13 47 11 54 15" fill="none" stroke="#ff9ed6" stroke-width="2.2" stroke-linecap="round" />
        <path d="M84 16 C90 20 93 27 90 34" fill="none" stroke="#8ff0ff" stroke-width="2.2" stroke-linecap="round" />
        <polygon data-twinkle="true" points="22,36 23.4,39 26.5,40.2 23.4,41.4 22,44.4 20.6,41.4 17.5,40.2 20.6,39" fill="url(#rig-coc-spark)" stroke="#140d14" stroke-width="1.1" stroke-linejoin="round" />
        <polygon data-twinkle="true" points="92,37 93.4,40 96.5,41.2 93.4,42.4 92,45.4 90.6,42.4 87.5,41.2 90.6,40" fill="url(#rig-coc-spark)" stroke="#140d14" stroke-width="1.1" stroke-linejoin="round" />
      `,
    },
    {
      id: 'faceNeutral',
      zIndex: 8,
      pivotX: 60,
      pivotY: 62,
      svgPaths: `
        ${restyleFaithfulCocSvg(CARNIVAL_OF_CARNAGE_FACE_NEUTRAL_SVG, 2.4)}
        <circle cx="51.5" cy="58.4" r="1.4" fill="#ffffff" />
        <circle cx="65.2" cy="57.7" r="1.4" fill="#ffffff" />
      `,
    },
    {
      id: 'faceTalk',
      zIndex: 8,
      pivotX: 60,
      pivotY: 62,
      svgPaths: `
        ${restyleFaithfulCocSvg(CARNIVAL_OF_CARNAGE_FACE_TALK_SVG, 2.4)}
        <circle cx="51.5" cy="57.8" r="1.5" fill="#ffffff" />
        <circle cx="65.2" cy="57.1" r="1.5" fill="#ffffff" />
      `,
    },
  ];
}

// ---------------------------------------------------------------------------
// 2. RINGMASTER (1994) — TTYD Flat-Cel Cutout (prefix: rig-rm-)
// ---------------------------------------------------------------------------
function restyleFaithfulRingmasterSvg(
  rawSvg: string,
  options: { goldFill: string; strokeWidth?: string }
): string {
  const sw = options.strokeWidth ?? '6.4';
  return rawSvg
    .replace(
      /fill="#000000" stroke="#000000" stroke-width="5\.131"/g,
      `fill="url(#rig-rm-ink)" stroke="#140d14" stroke-width="${sw}" paint-order="stroke fill"`
    )
    .replace(
      /fill="#000000" stroke="none"/g,
      'fill="url(#rig-rm-ink)" stroke="#140d14" stroke-width="3.4" stroke-linejoin="round" paint-order="stroke fill"'
    )
    .replace(/fill="#a4874d" stroke="none"/g, `fill="${options.goldFill}" stroke="none"`);
}

export function buildFaithfulRingmasterParts(): RigPart[] {
  return [
    {
      id: 'torso',
      zIndex: 3,
      pivotX: 60,
      pivotY: 106,
      svgPaths: `
        <defs>
          <linearGradient id="rig-rm-gold" x1="0" y1="0" x2="1" y2="0.2">
            <stop offset="0%" stop-color="#c9a556" />
            <stop offset="66%" stop-color="#a4874d" />
            <stop offset="66.1%" stop-color="#745824" />
            <stop offset="100%" stop-color="#745824" />
          </linearGradient>
          <linearGradient id="rig-rm-gold-arm" x1="0" y1="0" x2="1" y2="0.2">
            <stop offset="0%" stop-color="#c9a556" />
            <stop offset="64%" stop-color="#a4874d" />
            <stop offset="64.1%" stop-color="#6d5120" />
            <stop offset="100%" stop-color="#6d5120" />
          </linearGradient>
          <linearGradient id="rig-rm-ink" x1="0" y1="0" x2="1" y2="0.15">
            <stop offset="0%" stop-color="#22192b" />
            <stop offset="70%" stop-color="#22192b" />
            <stop offset="70.1%" stop-color="#140d14" />
            <stop offset="100%" stop-color="#140d14" />
          </linearGradient>
          <linearGradient id="rig-rm-spark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="55%" stop-color="#ffffff" />
            <stop offset="55.1%" stop-color="#fde68a" />
            <stop offset="100%" stop-color="#fde68a" />
          </linearGradient>
        </defs>
        ${restyleFaithfulRingmasterSvg(RINGMASTER_TORSO_SVG, { goldFill: 'url(#rig-rm-gold-arm)' })}
      `,
    },
    {
      id: 'leftArm',
      zIndex: 5,
      pivotX: 54,
      pivotY: 106,
      svgPaths: `
        ${restyleFaithfulRingmasterSvg(RINGMASTER_LEFT_ARM_SVG, {
          goldFill: 'url(#rig-rm-gold-arm)',
          strokeWidth: '6.2',
        })}
        <path d="M21 89 C23 84 27 81 31 80" fill="none" stroke="#fff2c4" stroke-width="1.6" stroke-linecap="round" />
      `,
    },
    {
      id: 'rightArm',
      zIndex: 5,
      pivotX: 66,
      pivotY: 106,
      svgPaths: `
        ${restyleFaithfulRingmasterSvg(RINGMASTER_RIGHT_ARM_SVG, {
          goldFill: 'url(#rig-rm-gold-arm)',
          strokeWidth: '6.2',
        })}
        <path d="M89 92 C94 90 98 92 101 96" fill="none" stroke="#fff2c4" stroke-width="1.6" stroke-linecap="round" />
      `,
    },
    {
      id: 'head',
      zIndex: 7,
      pivotX: 60,
      pivotY: 78,
      svgPaths: `
        ${restyleFaithfulRingmasterSvg(RINGMASTER_HEAD_SVG, {
          goldFill: 'url(#rig-rm-gold)',
          strokeWidth: '6.6',
        })}
        <path d="M51 19 C50 25 50 31 50 36" fill="none" stroke="#fff5cc" stroke-width="2.1" stroke-linecap="round" />
        <path d="M36 49 Q59 42 84 46" fill="none" stroke="#fff2c2" stroke-width="1.6" stroke-linecap="round" />
        <polygon data-twinkle="true" points="85,16 86.4,19 89.5,20.2 86.4,21.4 85,24.4 83.6,21.4 80.5,20.2 83.6,19" fill="url(#rig-rm-spark)" stroke="#140d14" stroke-width="1.1" stroke-linejoin="round" />
        <polygon data-twinkle="true" points="33,36 34.1,38.4 36.6,39.4 34.1,40.4 33,42.8 31.9,40.4 29.4,39.4 31.9,38.4" fill="url(#rig-rm-spark)" stroke="#140d14" stroke-width="1.0" stroke-linejoin="round" />
      `,
    },
    {
      id: 'faceNeutral',
      zIndex: 8,
      pivotX: 60,
      pivotY: 78,
      svgPaths: `
        ${restyleFaithfulRingmasterSvg(RINGMASTER_FACE_NEUTRAL_SVG, {
          goldFill: 'url(#rig-rm-gold)',
          strokeWidth: '5.6',
        })}
        <circle cx="54.5" cy="57.6" r="1.35" fill="#ffffff" />
        <circle cx="66.9" cy="57.1" r="1.35" fill="#ffffff" />
      `,
    },
    {
      id: 'faceTalk',
      zIndex: 8,
      pivotX: 60,
      pivotY: 78,
      svgPaths: `
        ${restyleFaithfulRingmasterSvg(RINGMASTER_FACE_TALK_SVG, {
          goldFill: 'url(#rig-rm-gold)',
          strokeWidth: '5.6',
        })}
        <circle cx="54.5" cy="56.6" r="1.4" fill="#ffffff" />
        <circle cx="66.9" cy="56.1" r="1.4" fill="#ffffff" />
      `,
    },
  ];
}

// ---------------------------------------------------------------------------
// 3. RIDDLE BOX (1995) — TTYD Flat-Cel Cutout (prefix: rig-rb-)
// ---------------------------------------------------------------------------
function restyleFaithfulRiddleBoxSvg(
  rawSvg: string,
  options?: { outlineBlack?: boolean }
): string {
  const blackReplacement = options?.outlineBlack
    ? 'fill="url(#rig-rb-ink)" stroke="#140d14" stroke-width="3.8" stroke-linejoin="round" paint-order="stroke fill"'
    : 'fill="url(#rig-rb-ink)" stroke="none"';

  return rawSvg
    .replace(/id="rb-torso-clip"/g, 'id="rig-rb-torso-clip"')
    .replace(/url\(#rb-torso-clip\)/g, 'url(#rig-rb-torso-clip)')
    .replace(/id="rb-head-clip"/g, 'id="rig-rb-head-clip"')
    .replace(/url\(#rb-head-clip\)/g, 'url(#rig-rb-head-clip)')
    .replace(
      /fill="#8cd024" stroke="#000000" stroke-width="1\.19700003"/g,
      'fill="url(#rig-rb-green)" stroke="#140d14" stroke-width="2.5" paint-order="stroke fill"'
    )
    .replace(
      /fill="#000000" stroke="#000000" stroke-width="1\.19700003"/g,
      'fill="url(#rig-rb-ink)" stroke="#140d14" stroke-width="2.0" paint-order="stroke fill"'
    )
    .replace(/fill="#8cd024" stroke="none"/g, 'fill="url(#rig-rb-green)" stroke="none"')
    .replace(/fill="#a31f95" stroke="none"/g, 'fill="url(#rig-rb-purple)" stroke="none"')
    .replace(/fill="#000000" stroke="none"/g, blackReplacement);
}

export function buildFaithfulRiddleBoxParts(): RigPart[] {
  return [
    {
      id: 'torso',
      zIndex: 4,
      pivotX: 60,
      pivotY: 108,
      svgPaths: `
        <defs>
          <linearGradient id="rig-rb-green" x1="0" y1="0" x2="1" y2="0.2">
            <stop offset="0%" stop-color="#8cd024" />
            <stop offset="68%" stop-color="#8cd024" />
            <stop offset="68.1%" stop-color="#588f10" />
            <stop offset="100%" stop-color="#588f10" />
          </linearGradient>
          <linearGradient id="rig-rb-purple" x1="0" y1="0" x2="1" y2="0.2">
            <stop offset="0%" stop-color="#a31f95" />
            <stop offset="68%" stop-color="#a31f95" />
            <stop offset="68.1%" stop-color="#6b1163" />
            <stop offset="100%" stop-color="#6b1163" />
          </linearGradient>
          <linearGradient id="rig-rb-ink" x1="0" y1="0" x2="1" y2="0.15">
            <stop offset="0%" stop-color="#22132e" />
            <stop offset="70%" stop-color="#22132e" />
            <stop offset="70.1%" stop-color="#140d14" />
            <stop offset="100%" stop-color="#140d14" />
          </linearGradient>
          <linearGradient id="rig-rb-spark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="55%" stop-color="#ffffff" />
            <stop offset="55.1%" stop-color="#dcff6b" />
            <stop offset="100%" stop-color="#dcff6b" />
          </linearGradient>
        </defs>
        ${restyleFaithfulRiddleBoxSvg(RIDDLE_BOX_TORSO_SVG, { outlineBlack: true })}
        <path d="M38 100.2 Q61 98.4 83 100.2" fill="none" stroke="#e8ff9c" stroke-width="1.7" stroke-linecap="round" />
        <polygon data-twinkle="true" points="95,90 96.3,92.8 99.2,93.9 96.3,95 95,97.8 93.7,95 90.8,93.9 93.7,92.8" fill="url(#rig-rb-spark)" stroke="#140d14" stroke-width="1.1" stroke-linejoin="round" />
      `,
    },
    {
      id: 'head',
      zIndex: 7,
      pivotX: 60,
      pivotY: 92,
      svgPaths: `
        ${restyleFaithfulRiddleBoxSvg(RIDDLE_BOX_HEAD_SVG, { outlineBlack: true })}
        <path d="M46 19 C56 14 68 14 78 18" fill="none" stroke="#ecffb3" stroke-width="2.2" stroke-linecap="round" />
        <polygon data-twinkle="true" points="25,29 26.4,32 29.5,33.2 26.4,34.4 25,37.4 23.6,34.4 20.5,33.2 23.6,32" fill="url(#rig-rb-spark)" stroke="#140d14" stroke-width="1.1" stroke-linejoin="round" />
      `,
    },
    {
      id: 'faceNeutral',
      zIndex: 8,
      pivotX: 60,
      pivotY: 92,
      svgPaths: `
        ${restyleFaithfulRiddleBoxSvg(RIDDLE_BOX_FACE_NEUTRAL_SVG)}
        <circle cx="51.8" cy="54.0" r="1.5" fill="#ffffff" />
        <circle cx="54.1" cy="55.4" r="0.7" fill="#dcff6b" />
        <circle cx="67.4" cy="53.5" r="1.5" fill="#ffffff" />
        <circle cx="65.1" cy="54.9" r="0.7" fill="#dcff6b" />
        <ellipse cx="57.6" cy="60.4" rx="2.3" ry="1.05" transform="rotate(-14 57.6 60.4)" fill="#ffc2f6" />
      `,
    },
    {
      id: 'faceTalk',
      zIndex: 8,
      pivotX: 60,
      pivotY: 92,
      svgPaths: `
        ${restyleFaithfulRiddleBoxSvg(RIDDLE_BOX_FACE_TALK_SVG)}
        <circle cx="51.8" cy="53.6" r="1.55" fill="#ffffff" />
        <circle cx="54.1" cy="55.0" r="0.7" fill="#dcff6b" />
        <circle cx="67.4" cy="53.1" r="1.55" fill="#ffffff" />
        <circle cx="65.1" cy="54.5" r="0.7" fill="#dcff6b" />
        <ellipse cx="57.6" cy="60.4" rx="2.3" ry="1.05" transform="rotate(-14 57.6 60.4)" fill="#ffc2f6" />
      `,
    },
  ];
}

// ---------------------------------------------------------------------------
// 4. THE GREAT MILENKO (1997) — TTYD Flat-Cel Cutout + 4-Foil Holo Shift
// ---------------------------------------------------------------------------
function restyleFaithfulMilenkoSvg(rawSvg: string): string {
  return rawSvg
    .replace(
      /stroke="#000000" stroke-width="0\.505"/g,
      'stroke="#140d14" stroke-width="2.6" paint-order="stroke fill"'
    )
    .replace(
      /fill="#000000" stroke="#000000" stroke-width="2"/g,
      'fill="url(#rig-milenko-ink)" stroke="#140d14" stroke-width="2.7" paint-order="stroke fill"'
    )
    .replace(
      /fill="#000000" stroke="none" d="m 393\.844,556\.317/g,
      'fill="url(#rig-milenko-ink)" stroke="#140d14" stroke-width="2.6" stroke-linejoin="round" paint-order="stroke fill" d="m 393.844,556.317'
    )
    .replace(
      /fill="#000000" stroke="none" d="m 531\.359,616\.338/g,
      'fill="url(#rig-milenko-ink)" stroke="#140d14" stroke-width="2.6" stroke-linejoin="round" paint-order="stroke fill" d="m 531.359,616.338'
    )
    .replace(/fill="#000000" stroke="none"/g, 'fill="url(#rig-milenko-ink)" stroke="none"')
    .replace(/fill="#121722" stroke="none"/g, 'fill="#140d14" stroke="none"');
}

export function buildFaithfulMilenkoParts(): RigPart[] {
  return [
    {
      id: 'torso',
      zIndex: 3,
      pivotX: 60,
      pivotY: 88,
      svgPaths: `
        <defs>
          <linearGradient id="rig-milenko-ink" x1="0" y1="0" x2="1" y2="0.15">
            <stop offset="0%" stop-color="#251738" />
            <stop offset="68%" stop-color="#251738" />
            <stop offset="68.1%" stop-color="#140d14" />
            <stop offset="100%" stop-color="#140d14" />
          </linearGradient>
          <linearGradient id="rig-milenko-spark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="55%" stop-color="#ffffff" />
            <stop offset="55.1%" stop-color="#fef08a" />
            <stop offset="100%" stop-color="#fef08a" />
          </linearGradient>
        </defs>
        ${GREAT_MILENKO_TORSO_SVG}
      `,
    },
    {
      id: 'head',
      zIndex: 5,
      pivotX: 58,
      pivotY: 66,
      svgPaths: `
        ${restyleFaithfulMilenkoSvg(GREAT_MILENKO_HEAD_SVG)}
        <path d="M29 44 C33 34 42 30 49 30" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity="0.72" />
        <path d="M51 27 C55 20 63 18 69 21" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" opacity="0.68" />
        <ellipse cx="54.8" cy="52.6" rx="2.0" ry="1.2" transform="rotate(-24 54.8 52.6)" fill="#ffffff" />
        <polygon data-twinkle="true" class="milenko-holo-accent" points="23,27 24.3,29.8 27.2,30.9 24.3,32 23,34.8 21.7,32 18.8,30.9 21.7,29.8" fill="#deb83b" stroke="#140d14" stroke-width="1.1" stroke-linejoin="round" />
        <polygon data-twinkle="true" class="milenko-holo-accent" points="89,26 90.3,28.8 93.2,29.9 90.3,31 89,33.8 87.7,31 84.8,29.9 87.7,28.8" fill="#deb83b" stroke="#140d14" stroke-width="1.1" stroke-linejoin="round" />
      `,
    },
    {
      id: 'leftArm',
      zIndex: 6,
      pivotX: 24,
      pivotY: 106,
      svgPaths: `
        ${restyleFaithfulMilenkoSvg(GREAT_MILENKO_LEFT_ARM_SVG)}
        <path d="M17 107 Q22 104 28 106" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" />
        <polygon data-twinkle="true" points="16,74 17.2,76.5 19.8,77.5 17.2,78.5 16,81 14.8,78.5 12.2,77.5 14.8,76.5" fill="url(#rig-milenko-spark)" stroke="#140d14" stroke-width="1.0" stroke-linejoin="round" />
      `,
    },
    {
      id: 'rightArm',
      zIndex: 6,
      pivotX: 92,
      pivotY: 104,
      svgPaths: `
        ${restyleFaithfulMilenkoSvg(GREAT_MILENKO_RIGHT_ARM_SVG)}
        <circle cx="100.0" cy="69.2" r="1.3" fill="#ffffff" />
        <path d="M87 109 Q93 107 98 110" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" />
        <polygon data-twinkle="true" points="105,58 106.4,61 109.5,62.2 106.4,63.4 105,66.4 103.6,63.4 100.5,62.2 103.6,61" fill="url(#rig-milenko-spark)" stroke="#140d14" stroke-width="1.1" stroke-linejoin="round" />
        <polygon data-twinkle="true" class="milenko-holo-accent" points="94,58 95.1,60.2 97.4,61.1 95.1,62 94,64.2 92.9,62 90.6,61.1 92.9,60.2" fill="#deb83b" stroke="#140d14" stroke-width="1.0" stroke-linejoin="round" />
      `,
    },
    {
      id: 'faceNeutral',
      zIndex: 8,
      pivotX: 58,
      pivotY: 66,
      svgPaths: `
        ${restyleFaithfulMilenkoSvg(GREAT_MILENKO_FACE_NEUTRAL_SVG)}
        <ellipse cx="54.2" cy="75.2" rx="1.9" ry="1.05" transform="rotate(-20 54.2 75.2)" fill="#ffffff" />
      `,
    },
    {
      id: 'faceTalk',
      zIndex: 8,
      pivotX: 58,
      pivotY: 66,
      svgPaths: `
        ${restyleFaithfulMilenkoSvg(GREAT_MILENKO_FACE_TALK_SVG)}
        <ellipse cx="54.2" cy="75.2" rx="1.9" ry="1.05" transform="rotate(-20 54.2 75.2)" fill="#ffffff" />
      `,
    },
  ];
}

// ---------------------------------------------------------------------------
// 5A & 5B. JAKE & JACK JECKEL (1999) — TTYD Flat-Cel Cutouts
// ---------------------------------------------------------------------------
function restyleFaithfulJeckelSvg(
  rawSvg: string,
  prefix: 'rig-jake' | 'rig-jack',
  options: { outlineRed?: number; outlineYellow?: number }
): string {
  const redReplacement = options.outlineRed
    ? `fill="url(#${prefix}-red)" stroke="#140d14" stroke-width="${options.outlineRed}" stroke-linejoin="round" paint-order="stroke fill"`
    : `fill="url(#${prefix}-red)" stroke="none"`;

  const yellowReplacement = options.outlineYellow
    ? `fill="url(#${prefix}-yellow)" stroke="#140d14" stroke-width="${options.outlineYellow}" stroke-linejoin="round" paint-order="stroke fill"`
    : `fill="url(#${prefix}-yellow)" stroke="none"`;

  return rawSvg
    .replace(/fill="#ed1c24" stroke="none"/g, redReplacement)
    .replace(/fill="#fff200" stroke="none"/g, yellowReplacement)
    .replace(/fill="#110b09" stroke="none"/g, `fill="url(#${prefix}-ink)" stroke="none"`);
}

export function buildFaithfulJakeParts(): RigPart[] {
  return [
    {
      id: 'torso',
      zIndex: 2,
      pivotX: 58,
      pivotY: 118,
      svgPaths: `
        <defs>
          <linearGradient id="rig-jake-red" x1="0" y1="0" x2="1" y2="0.2">
            <stop offset="0%" stop-color="#ed1c24" />
            <stop offset="68%" stop-color="#ed1c24" />
            <stop offset="68.1%" stop-color="#9e0e14" />
            <stop offset="100%" stop-color="#9e0e14" />
          </linearGradient>
          <linearGradient id="rig-jake-yellow" x1="0" y1="0" x2="1" y2="0.2">
            <stop offset="0%" stop-color="#fff200" />
            <stop offset="70%" stop-color="#fff200" />
            <stop offset="70.1%" stop-color="#eab308" />
            <stop offset="100%" stop-color="#eab308" />
          </linearGradient>
          <linearGradient id="rig-jake-ink" x1="0" y1="0" x2="1" y2="0.15">
            <stop offset="0%" stop-color="#221329" />
            <stop offset="70%" stop-color="#221329" />
            <stop offset="70.1%" stop-color="#140d14" />
            <stop offset="100%" stop-color="#140d14" />
          </linearGradient>
          <linearGradient id="rig-jake-spark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="55%" stop-color="#ffffff" />
            <stop offset="55.1%" stop-color="#fff200" />
            <stop offset="100%" stop-color="#fff200" />
          </linearGradient>
        </defs>
        ${restyleFaithfulJeckelSvg(JAKE_JECKEL_TORSO_SVG, 'rig-jake', { outlineRed: 2.5 })}
        <path d="M51 118 Q58 116 64 118" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" />
      `,
    },
    {
      id: 'backProp',
      zIndex: 9,
      pivotX: 60,
      pivotY: 50,
      svgPaths: `
        ${restyleFaithfulJeckelSvg(JAKE_JECKEL_BACK_PROP_SVG, 'rig-jake', { outlineRed: 2.5 })}
      `,
    },
    {
      id: 'leftArm',
      zIndex: 5,
      pivotX: 45,
      pivotY: 96,
      svgPaths: `
        ${restyleFaithfulJeckelSvg(JAKE_JECKEL_LEFT_ARM_SVG, 'rig-jake', { outlineRed: 2.4 })}
      `,
    },
    {
      id: 'rightArm',
      zIndex: 5,
      pivotX: 73,
      pivotY: 90,
      svgPaths: `
        ${restyleFaithfulJeckelSvg(JAKE_JECKEL_RIGHT_ARM_SVG, 'rig-jake', { outlineRed: 2.4 })}
      `,
    },
    {
      id: 'head',
      zIndex: 7,
      pivotX: 59,
      pivotY: 66,
      svgPaths: `
        ${restyleFaithfulJeckelSvg(JAKE_JECKEL_HEAD_SVG, 'rig-jake', { outlineRed: 2.8 })}
        <path d="M38 35 C41 30 45 28 49 30" fill="none" stroke="#ffb088" stroke-width="1.8" stroke-linecap="round" />
        <polygon data-twinkle="true" points="35,28 36.2,30.6 39,31.6 36.2,32.6 35,35.2 33.8,32.6 31,31.6 33.8,30.6" fill="url(#rig-jake-spark)" stroke="#140d14" stroke-width="1.0" stroke-linejoin="round" />
        <polygon data-twinkle="true" points="86,33 87.1,35.4 89.6,36.3 87.1,37.2 86,39.6 84.9,37.2 82.4,36.3 84.9,35.4" fill="url(#rig-jake-spark)" stroke="#140d14" stroke-width="1.0" stroke-linejoin="round" />
      `,
    },
    {
      id: 'faceNeutral',
      zIndex: 8,
      pivotX: 59,
      pivotY: 66,
      svgPaths: `
        ${restyleFaithfulJeckelSvg(JAKE_JECKEL_FACE_NEUTRAL_SVG, 'rig-jake', {})}
        <circle cx="52.4" cy="61.2" r="1.4" fill="#ffffff" />
        <circle cx="64.5" cy="61.2" r="1.4" fill="#ffffff" />
      `,
    },
    {
      id: 'faceTalk',
      zIndex: 8,
      pivotX: 59,
      pivotY: 66,
      svgPaths: `
        ${restyleFaithfulJeckelSvg(JAKE_JECKEL_FACE_TALK_SVG, 'rig-jake', {})}
        <circle cx="52.4" cy="60.4" r="1.45" fill="#ffffff" />
        <circle cx="64.5" cy="60.4" r="1.45" fill="#ffffff" />
      `,
    },
  ];
}

export function buildFaithfulJackParts(): RigPart[] {
  return [
    {
      id: 'torso',
      zIndex: 2,
      pivotX: 61,
      pivotY: 118,
      svgPaths: `
        <defs>
          <linearGradient id="rig-jack-red" x1="0" y1="0" x2="1" y2="0.2">
            <stop offset="0%" stop-color="#ed1c24" />
            <stop offset="68%" stop-color="#ed1c24" />
            <stop offset="68.1%" stop-color="#9e0e14" />
            <stop offset="100%" stop-color="#9e0e14" />
          </linearGradient>
          <linearGradient id="rig-jack-yellow" x1="0" y1="0" x2="1" y2="0.2">
            <stop offset="0%" stop-color="#fff200" />
            <stop offset="70%" stop-color="#fff200" />
            <stop offset="70.1%" stop-color="#eab308" />
            <stop offset="100%" stop-color="#eab308" />
          </linearGradient>
          <linearGradient id="rig-jack-ink" x1="0" y1="0" x2="1" y2="0.15">
            <stop offset="0%" stop-color="#221329" />
            <stop offset="70%" stop-color="#221329" />
            <stop offset="70.1%" stop-color="#140d14" />
            <stop offset="100%" stop-color="#140d14" />
          </linearGradient>
          <linearGradient id="rig-jack-spark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="55%" stop-color="#ffffff" />
            <stop offset="55.1%" stop-color="#ff8a4c" />
            <stop offset="100%" stop-color="#ff8a4c" />
          </linearGradient>
        </defs>
        ${restyleFaithfulJeckelSvg(JACK_JECKEL_TORSO_SVG, 'rig-jack', { outlineRed: 2.5 })}
        <path d="M55 118 Q61 116 67 118" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" />
      `,
    },
    {
      id: 'backProp',
      zIndex: 9,
      pivotX: 60,
      pivotY: 50,
      svgPaths: `
        ${restyleFaithfulJeckelSvg(JACK_JECKEL_BACK_PROP_SVG, 'rig-jack', { outlineYellow: 2.5 })}
      `,
    },
    {
      id: 'leftArm',
      zIndex: 5,
      pivotX: 46,
      pivotY: 90,
      svgPaths: `
        ${restyleFaithfulJeckelSvg(JACK_JECKEL_LEFT_ARM_SVG, 'rig-jack', { outlineRed: 2.4 })}
      `,
    },
    {
      id: 'rightArm',
      zIndex: 5,
      pivotX: 75,
      pivotY: 97,
      svgPaths: `
        ${restyleFaithfulJeckelSvg(JACK_JECKEL_RIGHT_ARM_SVG, 'rig-jack', { outlineRed: 2.4 })}
      `,
    },
    {
      id: 'head',
      zIndex: 7,
      pivotX: 61,
      pivotY: 66,
      svgPaths: `
        ${restyleFaithfulJeckelSvg(JACK_JECKEL_HEAD_SVG, 'rig-jack', { outlineRed: 2.8 })}
        <path d="M40 34 C44 28 50 27 54 30" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" />
        <polygon data-twinkle="true" points="86,28 87.2,30.6 90,31.6 87.2,32.6 86,35.2 84.8,32.6 82,31.6 84.8,30.6" fill="url(#rig-jack-spark)" stroke="#140d14" stroke-width="1.0" stroke-linejoin="round" />
        <polygon data-twinkle="true" points="34,34 35.1,36.4 37.6,37.3 35.1,38.2 34,40.6 32.9,38.2 30.4,37.3 32.9,36.4" fill="url(#rig-jack-spark)" stroke="#140d14" stroke-width="1.0" stroke-linejoin="round" />
      `,
    },
    {
      id: 'faceNeutral',
      zIndex: 8,
      pivotX: 61,
      pivotY: 66,
      svgPaths: `
        ${restyleFaithfulJeckelSvg(JACK_JECKEL_FACE_NEUTRAL_SVG, 'rig-jack', {})}
        <circle cx="55.1" cy="61.0" r="1.4" fill="#ffffff" />
        <circle cx="66.3" cy="61.0" r="1.4" fill="#ffffff" />
      `,
    },
    {
      id: 'faceTalk',
      zIndex: 8,
      pivotX: 61,
      pivotY: 66,
      svgPaths: `
        ${restyleFaithfulJeckelSvg(JACK_JECKEL_FACE_TALK_SVG, 'rig-jack', {})}
        <circle cx="55.1" cy="60.3" r="1.45" fill="#ffffff" />
        <circle cx="66.3" cy="60.3" r="1.45" fill="#ffffff" />
      `,
    },
  ];
}
