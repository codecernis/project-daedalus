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

// Everything a JPEG says about itself, without the pixels, where any letters can turn up by chance.
function headers(jpeg) {
  const parts = [];
  for (let at = 2; jpeg[at + 1] !== 0xda; at += 2 + jpeg.readUInt16BE(at + 2)) {
    parts.push(jpeg.subarray(at, at + 2 + jpeg.readUInt16BE(at + 2)));
  }
  return Buffer.concat(parts).toString('latin1');
}

test('the photo carries no location or phone details', () => {
  const text = headers(read(process.env.PHOTO ?? 'Photos/profile.jpg'));
  assert.doesNotMatch(text, /samsung|galaxy|apple iphone|GPS/i);
  assert.equal(/\x88\x25\0\x04|\x25\x88\x04\0/.test(text), false, 'GPS table found');
});

test('the photo is square, big enough, and stored the right way up', () => {
  const jpeg = read('Photos/profile.jpg');
  const frame = jpeg.findIndex((byte, i) => byte === 0xff && (jpeg[i + 1] === 0xc0 || jpeg[i + 1] === 0xc2));
  const [width, height] = [jpeg.readUInt16BE(frame + 7), jpeg.readUInt16BE(frame + 5)];
  assert.equal(width, height);
  assert.ok(width >= 500, `${width}`);
  // A rotation tag other than 'normal' would mean the pixels are stored sideways.
  const exif = jpeg.indexOf('Exif\0\0');
  if (exif !== -1) assert.doesNotMatch(jpeg.subarray(exif, exif + 400).toString('latin1'), /\x01\x12\0\x03\0\0\0\x01\0[\x02-\x08]|\x12\x01\x03\0\x01\0\0\0[\x02-\x08]/);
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
