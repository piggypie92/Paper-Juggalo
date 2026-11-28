import test from 'node:test';
import assert from 'node:assert/strict';
import { getPlainDialogueLength, parseDialogueText } from '../utils/dialogueParser';

test('parses plain text without tags', () => {
  const segments = parseDialogueText('Welcome to the Dark Carnival!');
  assert.equal(segments.length, 1);
  assert.equal(segments[0].text, 'Welcome to the Dark Carnival!');
  assert.equal(getPlainDialogueLength(segments), 29);
});

test('parses [wave], [shake], and [color=#hex] inline tags', () => {
  const input = 'Yo [wave]wobbly[/wave] and [shake]shaky[/shake] in [color=#a855f7]Milenko purple[/color]!';
  const segments = parseDialogueText(input);

  const waveSeg = segments.find((s) => s.wave);
  const shakeSeg = segments.find((s) => s.shake);
  const colorSeg = segments.find((s) => s.color === '#a855f7');

  assert.equal(waveSeg?.text, 'wobbly');
  assert.equal(shakeSeg?.text, 'shaky');
  assert.equal(colorSeg?.text, 'Milenko purple');
});

test('handles malformed or unclosed tags safely without throwing', () => {
  const malformed = 'Oops [wave]unclosed tag and [color=#ff0000]mismatch[/wave] text';
  const segments = parseDialogueText(malformed);
  assert.ok(segments.length > 0);
  assert.ok(getPlainDialogueLength(segments) > 0);
});
