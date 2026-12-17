// Reads the jobs from the HTML, hands them to the solar system, and shows
// whichever one is picked. If the planets fail, the jobs stay as a plain list.
import { scramble, tilt } from './effects.js';
import { ringFor } from './orbits.js';
import { startSolarSystem } from './solar-system.js';

const FADE_MS = 350;

function readJob(card, index, cards) {
  const [moonOrbit, moonSpeed] = (card.dataset.moon ?? '').split(' ').map(Number);
  return {
    name: card.querySelector('.exp-company').textContent,
    nameColor: () => getComputedStyle(card.querySelector('.exp-company')).color,
    color: getComputedStyle(card).getPropertyValue('--job').trim(),
    size: Number(card.dataset.size ?? 12),
    angle: Number(card.dataset.angle ?? index * 2.4),
    moon: moonOrbit ? { orbit: moonOrbit, speed: moonSpeed } : null,
    ring: ringFor(index, cards.length),
  };
}

export function startExperience() {
  const list = document.getElementById('jobs');
  const cards = [...list.querySelectorAll('.job')];
  const newest = cards.length - 1;
  let fading;

  function show(picked) {
    cards.forEach((card) => card.classList.remove('visible'));
    clearTimeout(fading);
    fading = setTimeout(() => {
      cards.forEach((card, i) => card.classList.toggle('current', i === picked));
      cards[picked].offsetWidth; // let the browser place it before fading it in
      cards[picked].classList.add('visible');
    }, FADE_MS);
  }

  startSolarSystem(cards.map(readJob), newest, show);

  list.classList.add('interactive');
  cards[newest].classList.add('current', 'visible');

  cards.forEach((card) => {
    const role = card.querySelector('.exp-role');
    const company = card.querySelector('.exp-company');
    tilt(card, 5);
    card.addEventListener('mouseenter', () => {
      scramble(role, 0);
      scramble(company, 100);
    });
  });
}
