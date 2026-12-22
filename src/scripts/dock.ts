// Floating dock: macOS-style magnification, hop on the icon under the cursor,
// active chapter highlight and scroll progress line. Transform only.
const fine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initDock() {
  const dock = document.querySelector<HTMLElement>('[data-dock]');
  if (!dock) return;
  const items = Array.from(dock.querySelectorAll<HTMLAnchorElement>('[data-dock-item]'));
  const bar = dock.querySelector<HTMLElement>('[data-dock-progress]');
  const sections = items
    .map((a) => a.dataset.sec)
    .filter((id): id is string => !!id);

  // Magnification
  let hopped: HTMLElement | null = null;
  const clearHop = () => {
    hopped?.querySelector('svg')?.classList.remove('is-hop');
    hopped = null;
  };
  dock.addEventListener('pointermove', (ev) => {
    if (ev.pointerType !== 'mouse' || reduced() || !fine()) return;
    for (const a of dock.querySelectorAll<HTMLElement>('[data-dock-item], [data-dock-tool]')) {
      const b = a.getBoundingClientRect();
      const d = Math.abs(ev.clientX - (b.left + b.width / 2));
      const k = Math.max(0, 1 - d / 120);
      const e = k * k * (3 - 2 * k);
      a.style.transform = e > 0.01 ? `translateY(${(-e * 8).toFixed(1)}px) scale(${(1 + e * 0.32).toFixed(3)})` : '';
      if (d < 12) {
        if (hopped !== a) {
          clearHop();
          hopped = a;
          a.querySelector('svg')?.classList.add('is-hop');
        }
      } else if (hopped === a && d > 22) {
        clearHop();
      }
    }
  });
  dock.addEventListener('pointerleave', () => {
    clearHop();
    for (const a of dock.querySelectorAll<HTMLElement>('[data-dock-item], [data-dock-tool]')) a.style.transform = '';
  });

  // Active chapter + progress
  let ticking = false;
  const pinned = !!dock.dataset.current; // case study pages: the current chapter is fixed by the server
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    if (!pinned) {
      let cur = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= vh * 0.45) cur = id;
      }
      for (const a of items) {
        const on = !!cur && a.dataset.sec === cur;
        if (on) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      }
    }
    if (bar) {
      const max = document.documentElement.scrollHeight - vh;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0})`;
    }
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  };
}
