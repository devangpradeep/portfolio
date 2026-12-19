const root = document.documentElement;
const system = matchMedia('(prefers-color-scheme: dark)');
let preference;
try { preference = localStorage.getItem('theme'); } catch {}
function renderTheme() {
  const theme = preference || (system.matches ? 'dark' : 'light');
  root.dataset.theme = theme;
  document.querySelector('button')?.setAttribute('aria-pressed', String(theme === 'dark'));
}
renderTheme();
system.addEventListener('change', renderTheme);
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('button');
  toggle.hidden = false;
  renderTheme();
  toggle.onclick = () => {
    preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
    renderTheme();
    try { localStorage.setItem('theme', preference); } catch {}
  };
});
