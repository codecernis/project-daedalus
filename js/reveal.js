// Fades each section in the first time it scrolls into view. The opening has its own entrance.
export function startReveal() {
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('visible');
      observer.unobserve(target);
    }
  }, { threshold: 0.15 });

  document.querySelectorAll('section:not(#hero)').forEach((section) => {
    section.classList.add('reveal');
    observer.observe(section);
  });
}
