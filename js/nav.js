import { prefersReducedMotion } from './loop.js';

export function startNav() {
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('progress-bar');
  const backToTop = document.getElementById('back-to-top');
  const sections = [...document.querySelectorAll('#about, #experience, #projects, #contact')];
  const about = document.getElementById('about');
  const links = [...document.querySelectorAll('.nav-links a')];
  let waiting = false;

  function update() {
    waiting = false;
    const scrolled = window.scrollY;
    const longest = document.body.scrollHeight - window.innerHeight;

    let current = sections.findLast((section) => scrolled >= section.offsetTop - 200)?.id;
    if (scrolled > 0 && scrolled >= longest - 50) current = 'contact';

    navbar.classList.toggle('scrolled', scrolled > 50);
    backToTop.classList.toggle('show', scrolled > about.offsetTop - 200);
    links.forEach((link) => link.classList.toggle('active', link.hash === '#' + current));
    progressBar.style.width = (longest > 0 ? (scrolled / longest) * 100 : 0) + '%';
  }

  // Scrolling can fire many times per frame; once is enough.
  window.addEventListener('scroll', () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(update);
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });

  update();
}
