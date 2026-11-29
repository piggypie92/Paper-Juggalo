import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('PaperDollRig exposes paperFinish cardstock filter and paperAnimations defines 2.5D tilt', () => {
  const rigTsx = fs.readFileSync(path.join(process.cwd(), 'src/components/PaperDollRig.tsx'), 'utf8');
  const animCss = fs.readFileSync(path.join(process.cwd(), 'src/styles/paperAnimations.css'), 'utf8');

  assert.ok(rigTsx.includes('paperFinish'), 'PaperDollRig.tsx should expose paperFinish prop');
  assert.ok(rigTsx.includes('feTurbulence'), 'PaperDollRig.tsx cardstock filter should include feTurbulence paper grain');
  assert.ok(rigTsx.includes('SourceAlpha'), 'PaperDollRig.tsx cardstock filter should mask effects strictly to SourceAlpha');
  assert.ok(
    rigTsx.includes('x="-28%" y="-28%" width="156%" height="156%"'),
    'PaperDollRig.tsx filter must retain generous bounds to avoid clipping wide vectors'
  );
  assert.ok(animCss.includes('pm-cardstock-tilt'), 'paperAnimations.css should define pm-cardstock-tilt keyframes');
  assert.ok(animCss.includes('.paper-cardstock-spirit'), 'paperAnimations.css should style .paper-cardstock-spirit');
});
