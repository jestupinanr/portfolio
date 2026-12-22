// Dark/light toggle (kept from the previous site). Initial value is set by the inline head script.
import { esUi } from '../i18n/es';
import { getLang } from './lang';

export function initTheme() {
  const btn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (!btn) return;
  const paint = () => {
    const light = document.documentElement.dataset.theme === 'light';
    const es = getLang() === 'es';
    btn.setAttribute('aria-label', light ? (es ? esUi.toDark : 'Switch to dark theme') : es ? esUi.toLight : 'Switch to light theme');
    btn.setAttribute('aria-pressed', String(light));
  };
  paint();
  btn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage unavailable */
    }
    paint();
  });
  document.addEventListener('langchange', paint);
  return () => document.removeEventListener('langchange', paint);
}
