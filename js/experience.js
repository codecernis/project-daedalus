// Reads the jobs from the HTML, hands them to the solar system, and shows
// whichever one is picked. If the planets fail, the jobs stay as a plain list.
import { scramble, tilt } from './effects.js';
import { ringFor } from './orbits.js';
import { startSolarSystem } from './solar-system.js';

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
  const older = document.getElementById('older-job');
  const newer = document.getElementById('newer-job');
  let current = newest;

  function show(picked) {
    const from = picked < current ? '-60px' : '60px'; // older jobs come in from the left
    current = picked;
    older.disabled = picked === 0;
    newer.disabled = picked === newest;
    cards.forEach((card, i) => {
      card.classList.toggle('current', i === picked);
      card.classList.remove('arriving');
    });
    cards[picked].style.setProperty('--arrives-from', from);
    cards[picked].offsetWidth; // so picking the same job twice plays it again
    cards[picked].classList.add('arriving');
  }

  // The jobs go into one spot first, so the space they need can be measured.
  list.classList.add('interactive');
  let system;
  try {
    system = startSolarSystem(cards.map(readJob), newest, show);
  } catch (error) {
    list.classList.remove('interactive');
    document.documentElement.classList.remove('js'); // back to the plain page
    throw error;
  }

  cards[newest].classList.add('current');
  newer.disabled = true;

  function step(by) {
    show(current + by);
    system.pick(current);
  }
  older.addEventListener('click', () => step(-1));
  newer.addEventListener('click', () => step(1));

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
