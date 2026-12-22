// ES | EN pill. Persists the choice, sets <html lang> and announces it so
// content islands can swap copy. The UI is ready; the dictionaries come with the copy.
export type Lang = 'es' | 'en';
const KEY = 'lang';

export function getLang(): Lang {
  try {
    return localStorage.getItem(KEY) === 'es' ? 'es' : 'en';
  } catch {
    return 'en';
  }
}

export function setLang(lang: Lang) {
  document.documentElement.lang = lang;
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    /* storage unavailable: choice just won't persist */
  }
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

export function initLang() {
  const pill = document.querySelector<HTMLElement>('[data-lang]');
  if (!pill) return;
  const buttons = Array.from(pill.querySelectorAll<HTMLButtonElement>('button[data-set-lang]'));
  const paint = (lang: Lang) => {
    pill.dataset.active = lang;
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.setLang === lang));
  };
  paint(getLang());
  for (const b of buttons) {
    b.addEventListener('click', () => {
      const lang = b.dataset.setLang as Lang;
      paint(lang);
      setLang(lang);
    });
  }
}
