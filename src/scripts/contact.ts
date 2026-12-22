// Copy-email button with a short toast. Falls back to showing the address if the clipboard is blocked.
import { esUi } from '../i18n/es';
import { getLang } from './lang';

export function initContact() {
  const btn = document.querySelector<HTMLButtonElement>('[data-copy-email]');
  const toast = document.querySelector<HTMLElement>('[data-copy-toast]');
  const hint = document.querySelector<HTMLElement>('[data-copy-hint]');
  if (!btn || !toast) return;
  let timer: number | undefined;
  const show = (msg: string, label: string) => {
    toast.textContent = msg;
    toast.setAttribute('data-show', '');
    if (hint) hint.textContent = label;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      toast.removeAttribute('data-show');
      if (hint) hint.textContent = getLang() === 'es' ? esUi.copy : 'Copy';
    }, 2200);
  };
  btn.addEventListener('click', async () => {
    const email = btn.dataset.copyEmail ?? '';
    try {
      await navigator.clipboard.writeText(email);
      const es = getLang() === 'es';
      show(es ? esUi.copied : 'Email copied', es ? esUi.copiedLabel : 'Copied');
    } catch {
      show(email, getLang() === 'es' ? esUi.copy : 'Copy');
    }
  });
  return () => window.clearTimeout(timer);
}
