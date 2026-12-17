import { startNav } from './nav.js';
import { startTypewriter } from './typewriter.js';
import { startParticles } from './particles.js';
import { startReveal } from './reveal.js';
import { startProjectCards } from './effects.js';
import { startExperience } from './experience.js';
import { startTheme } from './theme.js';
import { startConfetti } from './confetti.js';

const features = [
  startNav,
  startTypewriter,
  startParticles,
  startReveal,
  startProjectCards,
  startExperience,
  startTheme,
  startConfetti,
];

// One feature breaking must not take the others down with it.
for (const start of features) {
  try {
    start();
  } catch (error) {
    console.error(`${start.name} failed`, error);
  }
}
