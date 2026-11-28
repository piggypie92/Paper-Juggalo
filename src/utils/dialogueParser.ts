export interface ParsedDialogueSegment {
  text: string;
  wave?: boolean;
  shake?: boolean;
  color?: string;
}

const TAG_REGEX = /\[(wave|shake|color=(#[0-9a-fA-F]{3,8}))\]([\s\S]*?)\[\/(wave|shake|color)\]/g;

/**
 * Parses Paper Mario dialogue markup tags:
 *   [wave]...[/wave]
 *   [shake]...[/shake]
 *   [color=#RRGGBB]...[/color]
 * Resilient to malformed or unclosed tags so manual edits to dialogue.json never crash the app.
 */
export function parseDialogueText(input: string): ParsedDialogueSegment[] {
  if (!input) return [];

  const segments: ParsedDialogueSegment[] = [];
  let cursor = 0;
  TAG_REGEX.lastIndex = 0;

  let match: RegExpExecArray | null = TAG_REGEX.exec(input);
  while (match !== null) {
    const [fullMatch, openTag, colorHex, innerText, closeTag] = match;
    const expectedClose = openTag.startsWith('color=') ? 'color' : openTag;

    if (match.index > cursor) {
      segments.push({ text: input.slice(cursor, match.index) });
    }

    if (expectedClose !== closeTag) {
      // Malformed mismatched tag: preserve literal text safely
      segments.push({ text: fullMatch });
    } else if (openTag === 'wave') {
      segments.push({ text: innerText, wave: true });
    } else if (openTag === 'shake') {
      segments.push({ text: innerText, shake: true });
    } else if (openTag.startsWith('color=') && colorHex) {
      segments.push({ text: innerText, color: colorHex });
    }

    cursor = match.index + fullMatch.length;
    match = TAG_REGEX.exec(input);
  }

  if (cursor < input.length) {
    segments.push({ text: input.slice(cursor) });
  }

  return segments;
}

export function getPlainDialogueLength(segments: ParsedDialogueSegment[]): number {
  return segments.reduce((sum, seg) => sum + seg.text.length, 0);
}
