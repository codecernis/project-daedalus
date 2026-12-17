export function startTheme() {
  const toggle = document.getElementById('theme-toggle');

  toggle.addEventListener('click', () => {
    const light = document.body.classList.toggle('light');
    document.body.classList.toggle('dark', !light);
    toggle.textContent = light ? 'Dark' : 'Light';
    document.dispatchEvent(new Event('themechange')); // the canvas can't see CSS change
  });
}
