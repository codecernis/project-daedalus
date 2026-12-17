import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const html = readFileSync(new URL('index.html', root), 'utf8');
const css = readFileSync(new URL('styles.css', root), 'utf8');
const jobs = html.match(/<li class="job"[\s\S]*?<\/li>/g);
const cards = html.match(/<article class="project-card[^"]*">[\s\S]*?<\/article>/g);

test('the Flight Log comes first, and the menu and numbers follow the page', () => {
  const order = ['Experience', 'About', 'Projects', 'Contact'];
  assert.deepEqual([...html.matchAll(/<li><a href="#\w+">(\w+)</g)].map(([, name]) => name), order);
  const ids = order.map((name) => html.indexOf(`id="${name.toLowerCase()}"`));
  assert.deepEqual(ids, [...ids].sort((a, b) => a - b));
  assert.deepEqual([...html.matchAll(/section-number">(\d+)/g)].map(([, n]) => n), ['01', '02', '03', '04']);
});

test('every job has all its parts', () => {
  assert.equal(jobs.length, 5);
  for (const job of jobs) {
    assert.match(job, /style="--job: \d+, \d+, \d+" data-size="\d+" data-angle="[\d.]+"/);
    for (const part of ['company', 'type', 'role', 'date', 'description']) assert.ok(job.includes(`exp-${part}`));
  }
});

test('the newest job is Averis, and it is last', () => {
  assert.match(jobs.at(-1), /Averis[\s\S]*Business Associate[\s\S]*Jul 2026 — Present/);
});

test('the site no longer says what is out of date', () => {
  assert.doesNotMatch(html, /open to new\s+opportunities|Currently on a mission|long game/i);
});

test('Argus and Asteria link to their repos', () => {
  const link = (name) => cards.find((card) => card.includes(`>${name}<`)).match(/href="([^"]+)"/)[1];
  assert.equal(link('Project Argus'), 'https://github.com/codecernis/project-argus');
  assert.equal(link('Project Asteria'), 'https://github.com/codecernis/project-asteria');
});

test('every local picture exists, and the demo waits until it is needed', () => {
  for (const [, path] of html.matchAll(/(?:src|srcset)="((?!http)[^"]+)"/g)) assert.ok(existsSync(new URL(path, root)), path);
  assert.match(html, /<img src="Photos\/asteria-demo\.gif"[^>]*loading="lazy"/);
  assert.match(html, /prefers-reduced-motion: reduce\)" srcset="Photos\/asteria-still\.jpg"/);
});

// WCAG contrast between two hex colours.
function contrast(a, b) {
  const [light, dark] = [a, b].map((hex) => {
    const [r, g, bl] = hex.match(/\w\w/g).map((pair) => parseInt(pair, 16) / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  }).sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

for (const mode of ['dark', 'light']) test(`${mode} mode text can be read`, () => {
  const theme = css.match(new RegExp(`body\\.${mode}\\s*\\{([^}]*)\\}`))[1];
  const color = (name) => theme.match(new RegExp(`--${name}:\\s*(#\\w{6})`))[1];
  for (const name of ['text', 'text-soft', 'text-muted', 'text-faint', 'text-hint', 'accent']) {
    for (const behind of ['bg', 'surface']) {
      const ratio = contrast(color(name), color(behind));
      assert.ok(ratio >= 3, `${name} on ${behind}: ${ratio.toFixed(2)}`);
    }
  }
  for (const name of ['ship']) assert.ok(contrast(color(name), color('bg')) >= 3, name);
});
