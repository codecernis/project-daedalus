// Text scramble and card tilt, shared by the project and job cards.
import { prefersReducedMotion } from './loop.js';

const SCRAMBLE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&';
const SCRAMBLE_MS = 600;

const randomLetter = () => SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)];

export function scramble(element, delay) {
  if (prefersReducedMotion()) return;
  // Kept from the first time, so hovering mid-scramble can't save the garbled version.
  const text = (element.dataset.text ??= element.textContent);
  const start = Date.now() + delay;

  function update() {
    const progress = (Date.now() - start) / SCRAMBLE_MS;
    if (progress >= 1) {
      element.textContent = text;
      return;
    }
    if (progress >= 0) {
      element.textContent = [...text]
        .map((letter, i) => (letter === ' ' || i < text.length * progress ? letter : randomLetter()))
        .join('');
    }
    requestAnimationFrame(update);
  }

  update();
}

export function tilt(card, degrees, lift = 0) {
  card.addEventListener('mousemove', (e) => {
    if (prefersReducedMotion()) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width * 2 - 1;
    const y = (e.clientY - rect.top) / rect.height * 2 - 1;
    card.style.transform =
      `perspective(600px) rotateX(${y * -degrees}deg) rotateY(${x * degrees}deg) translateY(${-lift}px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
}

export function startProjectCards() {
  document.querySelectorAll('.project-card').forEach((card) => {
    const title = card.querySelector('.project-title');
    const tags = card.querySelectorAll('.project-tech span');
    tilt(card, 8, 6);
    card.addEventListener('mouseenter', () => {
      scramble(title, 0);
      tags.forEach((tag, i) => scramble(tag, 100 + i * 50));
    });
  });
}
