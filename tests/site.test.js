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
  const text = read('Photos/profile.jpg').toString('latin1');
  assert.doesNotMatch(text, /samsung|galaxy|S926B|GPS/i);
  // An EXIF block may exist, but only without its GPS table (tag 0x8825).
  for (let at = text.indexOf('Exif\0\0'); at !== -1; at = text.indexOf('Exif\0\0', at + 1)) {
    const exif = text.slice(at, at + 2000);
    assert.equal(exif.includes('\x88\x25\0\x04') || exif.includes('\x25\x88\x04\0'), false);
  }
});

test('the photo is stored upright and keeps its HDR layer', () => {
  const jpeg = read('Photos/profile.jpg');
  const frame = jpeg.findIndex((byte, i) => byte === 0xff && (jpeg[i + 1] === 0xc0 || jpeg[i + 1] === 0xc2));
  assert.deepEqual([jpeg.readUInt16BE(frame + 7), jpeg.readUInt16BE(frame + 5)], [600, 800]);
  assert.ok(jpeg.includes('urn:iso:std:iso:ts:21496:-1') || jpeg.includes('hdrgm'));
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
