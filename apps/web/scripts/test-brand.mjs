import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const crest = read('public/brand/tactica-logo-animated.svg');
const layout = read('src/app/layout.tsx');
const nav = read('src/components/TopNav.tsx');

test('TACTICA crest has a meaningful accessible name and valid internal references', () => {
  assert.match(crest, /aria-label="TACTICA Animated Crest"/);
  assert.doesNotMatch(crest, /gaffer/i);
  const ids = new Set([...crest.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  for (const [, id] of crest.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.has(id), `Missing SVG id: ${id}`);
});

test('crest animation is opt-in and has no always-running SMIL animations', () => {
  assert.match(crest, /@media\s*\(prefers-reduced-motion:\s*no-preference\)\s*\{\s*\.crest-ring\s*\{[^}]*animation:[^}]*\}\s*\.crest-ball\s*\{[^}]*animation:[^}]*\}\s*\}/);
  assert.doesNotMatch(crest, /<animate\b/);
  assert.equal([...crest.matchAll(/\banimation\s*:/g)].length, 2);
});

test('startup and navigation use the new asset while the legacy URL stays available', () => {
  for (const source of [layout, nav]) {
    assert.ok(source.includes('/brand/tactica-logo-animated.svg'));
    assert.ok(!source.includes('/brand/gaffer-logo-animated.svg'));
  }
  assert.ok(read('public/brand/gaffer-logo-animated.svg').includes('<svg'));
});

test('startup overlay stays decorative, nonblocking and reduced-motion aware', () => {
  assert.match(layout, /aria-hidden="true" className="tactica-intro"/);
  assert.match(layout, /pointer-events:none/);
  assert.match(layout, /prefers-reduced-motion:no-preference/);
  assert.match(layout, /body:focus-within/);
});

test('metadata identifies TACTICA without inventing a new deployment URL', () => {
  assert.match(layout, /applicationName: 'TACTICA'/);
  assert.match(layout, /siteName: 'TACTICA'/);
  assert.match(layout, /type: 'image\/svg\+xml'/);
});
