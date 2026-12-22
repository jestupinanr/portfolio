// ES | EN copy swap. English is the source of truth in the markup; Spanish comes from src/i18n/es.ts,
// keyed by the exact English string. Text nodes and a few attributes are swapped in place and
// remembered, so switching back restores the original. Missing keys stay in English.
import { es, esPatterns } from '../i18n/es';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLang, type Lang } from './lang';

const ATTRS = ['aria-label', 'title', 'alt'] as const;
const textOrig = new WeakMap<Text, string>();
const attrOrig = new WeakMap<Element, Record<string, string>>();

const norm = (s: string) => s.replace(/\s+/g, ' ').trim();
function translate(key: string): string | null {
  if (!key) return null;
  if (es[key]) return es[key];
  for (const [re, to] of esPatterns) if (re.test(key)) return key.replace(re, to);
  return null;
}

function apply(lang: Lang) {
  const root = document.body;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => {
      const p = n.parentElement;
      if (!p || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(p.tagName)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  for (const n of nodes) {
    if (lang === 'es') {
      const base = textOrig.get(n) ?? n.data;
      const t = translate(norm(base));
      if (t === null) continue;
      textOrig.set(n, base);
      const lead = /^\s/.test(base) ? ' ' : '';
      const trail = /\s$/.test(base) ? ' ' : '';
      n.data = lead + t + trail;
    } else if (textOrig.has(n)) {
      n.data = textOrig.get(n)!;
      textOrig.delete(n);
    }
  }
  for (const el of root.querySelectorAll<HTMLElement>(ATTRS.map((a) => `[${a}]`).join(','))) {
    for (const a of ATTRS) {
      const cur = el.getAttribute(a);
      if (cur === null) continue;
      const saved = attrOrig.get(el) ?? {};
      if (lang === 'es') {
        const base = saved[a] ?? cur;
        const t = translate(norm(base));
        if (t === null) continue;
        saved[a] = base;
        attrOrig.set(el, saved);
        el.setAttribute(a, t);
      } else if (saved[a] !== undefined) {
        el.setAttribute(a, saved[a]);
        delete saved[a];
      }
    }
  }
  document.title = lang === 'es' ? translate(document.title) ?? document.title : document.title;
}

export function initI18n() {
  const onChange = (e: Event) => {
    apply((e as CustomEvent<{ lang: Lang }>).detail.lang);
    ScrollTrigger.refresh(); // text length changes layout (manifesto, accordions, rail)
  };
  document.addEventListener('langchange', onChange);
  if (getLang() === 'es') apply('es');
  return () => document.removeEventListener('langchange', onChange);
}
