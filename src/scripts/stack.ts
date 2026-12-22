// Shared "picked stack" state. Stack cards set it; the Work rail (next step) reads it to dim
// the projects that do not use it. State lives on <html data-stack> so CSS can react to it too.
import type { StackKey } from '../data/stack';

export const getStack = (): StackKey | null =>
  (document.documentElement.dataset.stack as StackKey | undefined) ?? null;

export function setStack(key: StackKey | null) {
  if (key) document.documentElement.dataset.stack = key;
  else delete document.documentElement.dataset.stack;
  document.dispatchEvent(new CustomEvent('stackchange', { detail: { stack: key } }));
}

export function initStack() {
  for (const b of document.querySelectorAll<HTMLButtonElement>('[data-stack-clear]')) b.addEventListener('click', () => setStack(null));
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-stack-pick]'));
  if (!buttons.length) return;
  const paint = () => {
    const cur = getStack();
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.stackPick === cur));
  };
  for (const b of buttons) {
    b.addEventListener('click', () => {
      const key = b.dataset.stackPick as StackKey;
      setStack(getStack() === key ? null : key);
    });
  }
  document.addEventListener('stackchange', paint);
  paint();
  return () => document.removeEventListener('stackchange', paint);
}
