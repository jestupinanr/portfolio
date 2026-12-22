// Starts every script once per page. With Astro view transitions the document is swapped
// without a reload, so each init runs on `astro:page-load` (also fired on the first load)
// and returns an optional cleanup that runs before the next swap.
import { initDock } from './dock';
import { initLang } from './lang';
import { initTheme } from './theme';
import { initPanels } from './panels';
import { initSmoothScroll } from './smooth-scroll';
import { initMotion } from './motion';
import { initAccordions } from './accordion';
import { initStack } from './stack';
import { initContact } from './contact';
import { initI18n } from './i18n';

type Cleanup = (() => void) | void;
const inits: Array<() => Cleanup> = [initI18n, initDock, initLang, initTheme, initPanels, initSmoothScroll, initMotion, initAccordions, initStack, initContact];
let cleanups: Array<() => void> = [];

document.addEventListener('astro:page-load', () => {
  for (const init of inits) {
    const c = init();
    if (typeof c === 'function') cleanups.push(c);
  }
});

document.addEventListener('astro:before-swap', (e) => {
  for (const c of cleanups) c();
  cleanups = [];
  // The swap replaces <html> attributes: carry over theme, language and the picked stack, and never replay the preloader.
  const from = document.documentElement;
  const to = (e as Event & { newDocument: Document }).newDocument.documentElement;
  for (const a of ['data-theme', 'lang', 'data-stack']) {
    const v = from.getAttribute(a);
    if (v === null) to.removeAttribute(a);
    else to.setAttribute(a, v);
  }
  to.removeAttribute('data-preloader');
});
