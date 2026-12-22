// The single motion module. GSAP + ScrollTrigger drive the hero tunnel (and, later, the Work rail).
// Lenis scrolls the real window, so ScrollTrigger reads native scroll events; no manual sync needed.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const fine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

function initHero() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const stage = document.querySelector<HTMLElement>('[data-hero-stage]');
  const world = document.querySelector<HTMLElement>('[data-hero-world]');
  const phrases = document.querySelector<HTMLElement>('[data-hero-phrases]');
  if (!hero || !stage || !world || !phrases) return;

  const items = Array.from(phrases.querySelectorAll<HTMLElement>('[data-phrase]'));
  const at = [0.1, 0.5, 0.9]; // each part of the sentence owns a stretch of the flight
  const DEPTH = 1700; // camera travel in px

  const paint = (p: number) => {
    gsap.set(world, { z: p * DEPTH });
    items.forEach((el, i) => {
      let d = p - at[i];
      if ((i === 0 && d < 0) || (i === items.length - 1 && d > 0)) d = 0;
      const o = Math.max(0, Math.min(1, 1 - Math.abs(d) / 0.2));
      el.style.opacity = o.toFixed(3);
      el.style.filter = o > 0.99 ? '' : `blur(${((1 - o) * 10).toFixed(1)}px)`;
      el.style.transform = `translateY(${(-d * 90).toFixed(1)}px) scale(${(0.96 + o * 0.04).toFixed(3)})`;
    });
  };
  paint(0);

  ScrollTrigger.create({
    trigger: hero,
    start: 'top 16px',
    end: () => `bottom ${16 + stage.offsetHeight}px`,
    invalidateOnRefresh: true,
    onUpdate: (self) => paint(self.progress),
  });

  // Mouse tilts the scene a few degrees
  if (fine()) {
    const rx = gsap.quickTo(world, 'rotationX', { duration: 0.7, ease: 'power3.out' });
    const ry = gsap.quickTo(world, 'rotationY', { duration: 0.7, ease: 'power3.out' });
    stage.addEventListener('pointermove', (ev) => {
      const b = stage.getBoundingClientRect();
      rx(-(((ev.clientY - b.top) / b.height) * 2 - 1) * 4);
      ry((((ev.clientX - b.left) / b.width) * 2 - 1) * 6);
    });
    stage.addEventListener('pointerleave', () => {
      rx(0);
      ry(0);
    });
  }
}

function initAbout() {
  // Manifesto words ink in one by one as the paragraph scrolls through the viewport
  const p = document.querySelector<HTMLElement>('[data-manifesto]');
  if (!p) return;
  const words = Array.from(p.querySelectorAll<HTMLElement>('[data-w]'));
  let last = -1;
  p.setAttribute('data-armed', '');
  ScrollTrigger.create({
    trigger: p,
    start: 'top 80%',
    end: 'bottom 55%',
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      const k = Math.round(self.progress * words.length);
      if (k === last) return;
      last = k;
      words.forEach((w, i) => w.classList.toggle('is-on', i < k));
    },
  });
  return () => p.removeAttribute('data-armed');
}

function initWork() {
  // Pinned horizontal rail: the section sticks while vertical scroll slides the cards sideways.
  // Phones keep a swipeable scroll-snap row (CSS default), as does reduced motion.
  const rail = document.querySelector<HTMLElement>('[data-rail]');
  const pin = document.querySelector<HTMLElement>('[data-rail-pin]');
  const track = document.querySelector<HTMLElement>('[data-rail-track]');
  if (!rail || !pin || !track) return;
  const bar = document.querySelector<HTMLElement>('[data-rail-bar]');
  const count = document.querySelector<HTMLElement>('[data-rail-count]');
  const cards = Array.from(track.querySelectorAll<HTMLElement>('.rcard'));
  const pars = cards.map((c) => c.querySelector<HTMLElement>('[data-par]'));
  const n = Math.max(1, cards.length); // the GitHub end card is not counted
  let dist = 0;
  let centers: number[] = [];

  rail.setAttribute('data-pinned', '');
  const measure = () => {
    rail.style.height = '';
    track.style.transform = 'none';
    dist = Math.max(0, track.scrollWidth - pin.clientWidth);
    rail.style.height = `${pin.offsetHeight + dist}px`;
    const left = track.getBoundingClientRect().left;
    centers = cards.map((c) => c.getBoundingClientRect().left - left + c.offsetWidth / 2);
  };
  const paint = (p: number) => {
    gsap.set(track, { x: -p * dist });
    if (bar) bar.style.transform = `scaleX(${p.toFixed(3)})`;
    if (count) count.textContent = `${Math.min(n, Math.round(p * (n - 1)) + 1)} / ${n}`;
    const vw = window.innerWidth;
    pars.forEach((el, i) => {
      if (!el) return;
      const off = (centers[i] - p * dist - vw / 2) / vw;
      el.style.transform = `translate3d(${(-off * 36).toFixed(1)}px, 0, 0) scale(1.12)`;
    });
  };

  measure();
  const st = ScrollTrigger.create({
    trigger: rail,
    start: 'top 16px',
    end: () => `+=${dist}`,
    invalidateOnRefresh: true,
    onRefreshInit: measure,
    onRefresh: (self) => paint(self.progress),
    onUpdate: (self) => paint(self.progress),
  });
  paint(0);

  return () => {
    st.kill();
    rail.removeAttribute('data-pinned');
    rail.style.height = '';
    gsap.set(track, { clearProps: 'transform' });
    pars.forEach((el) => el?.style.removeProperty('transform'));
  };
}

function showStill() {
  // Reduced motion: static collage, the three phrases stacked, nothing moves.
  document.querySelector('[data-hero-phrases]')?.setAttribute('data-still', '');
}

export function initMotion() {
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    initHero();
    return initAbout();
  });
  mm.add('(prefers-reduced-motion: no-preference) and (min-width: 721px)', initWork);
  mm.add('(prefers-reduced-motion: reduce)', showStill);
}
