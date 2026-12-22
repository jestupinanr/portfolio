// Panels below the fold settle in once (96% -> 100%). Without JS nothing is hidden.
export function initPanels() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;

  const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-panel]'));
  const fold = window.innerHeight;
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.setAttribute('data-go', '');
        el.removeAttribute('data-pre');
        io.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.02 },
  );

  for (const el of panels) {
    if (el.getBoundingClientRect().top < fold * 0.9) continue; // already on screen
    el.setAttribute('data-pre', '');
    io.observe(el);
  }
  return () => io.disconnect();
}
