import type { RigPart } from '../types/game';

export type FilterRenderMode = 'zero-outline' | 'cardstock' | 'standard-sticker';

/**
 * Resolves the effective sticker border width for a PaperDollRig instance.
 * Rigs that explicitly declare `stickerBorderWidth <= 0` opt into authentic
 * TTYD zero-outline ink cutouts and are never clobbered by global slider overrides.
 */
export function resolveEffectiveStickerBorder(
  rigBorderWidth: number,
  overrideBorderWidth?: number
): number {
  if (rigBorderWidth <= 0) {
    return 0;
  }
  return overrideBorderWidth ?? rigBorderWidth;
}

/**
 * Determines which SVG filter pipeline renders for the rig.
 * Zero-outline always takes precedence over cardstock so bodyless/zero-outline
 * spirits (e.g. Carnival of Carnage) never receive forced cream morphology rims.
 */
export function resolveFilterRenderMode(
  resolvedFinish: 'standard' | 'cardstock',
  stickerBorder: number
): FilterRenderMode {
  if (stickerBorder <= 0) {
    return 'zero-outline';
  }
  return resolvedFinish === 'cardstock' ? 'cardstock' : 'standard-sticker';
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Prefixes every local SVG `id="..."` defined across a rig's parts and rewrites
 * all matching `url(#...)`, `href="#..."`, and `xlink:href="#..."` references
 * so simultaneously mounted instances of the same rig never collide in the DOM.
 */
export function scopeRigPartsSvgIds(parts: RigPart[], instancePrefix: string): RigPart[] {
  const safePrefix = instancePrefix.replace(/[^a-zA-Z0-9_-]/g, '');
  if (!safePrefix) return parts;

  const definedIds = new Set<string>();
  for (const part of parts) {
    for (const match of part.svgPaths.matchAll(/\bid="([^"]+)"/g)) {
      if (match[1]) {
        definedIds.add(match[1]);
      }
    }
  }

  if (definedIds.size === 0) return parts;

  // Sort longest-first so prefix substrings never partially rewrite longer IDs
  const sortedIds = [...definedIds].sort((a, b) => b.length - a.length);
  const idPattern = sortedIds.map(escapeRegExp).join('|');
  const idAttrRegex = new RegExp(`\\bid="(${idPattern})"`, 'g');
  const urlRefRegex = new RegExp(`url\\(#(${idPattern})\\)`, 'g');
  const hrefRefRegex = new RegExp(`\\b(xlink:href|href)="#(${idPattern})"`, 'g');

  return parts.map((part) => ({
    ...part,
    svgPaths: part.svgPaths
      .replace(idAttrRegex, (_m, id: string) => `id="${safePrefix}-${id}"`)
      .replace(urlRefRegex, (_m, id: string) => `url(#${safePrefix}-${id})`)
      .replace(hrefRefRegex, (_m, attr: string, id: string) => `${attr}="#${safePrefix}-${id}"`),
  }));
}
