import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root));

test('the page weighs under 250 KB', () => {
  const files = ['index.html', 'styles.css', 'Photos/profile.jpg',
    ...readdirSync(new URL('js/', root)).map((name) => 'js/' + name)];
  const total = files.reduce((sum, file) => sum + statSync(new URL(file, root)).size, 0);
  assert.ok(total < 250_000, `${total} bytes`);
});

test('the photo carries no location or phone details', () => {
  const jpeg = read('Photos/profile.jpg');
  for (let at = 2; jpeg[at] === 0xff && jpeg[at + 1] !== 0xda; at += 2 + jpeg.readUInt16BE(at + 2)) {
    assert.notEqual(jpeg[at + 1], 0xe1, 'EXIF or XMP segment found');
  }
  assert.equal(jpeg.includes('samsung'), false);
});

test('colours are written only in the theme variables', () => {
  const rules = read('styles.css').toString()
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/body\.(dark|light)\s*\{[^}]*\}/g, '');
  assert.deepEqual(rules.match(/#[0-9a-f]{3,8}\b(?=[^{}]*;)|rgba?\(\s*\d[^)]*\)/gi) ?? [], []);
});

test('there is nothing to install', () => {
  assert.equal(existsSync(new URL('package.json', root)), false);
  assert.equal(existsSync(new URL('node_modules', root)), false);
});
