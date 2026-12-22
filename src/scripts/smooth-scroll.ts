// Lenis smooth wheel scrolling. Keyboard, touch and find-in-page stay native.
// Off with prefers-reduced-motion. Other motion code (GSAP/ScrollTrigger) reads
// the instance via getLenis() to stay in sync.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

let lenis: Lenis | null = null;

export const getLenis = () => lenis;

export function initSmoothScroll() {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const start = () => {
    if (lenis) return;
    lenis = new Lenis({
      autoRaf: true,
      anchors: true, // dock links and #hash links glide instead of jumping
      lerp: 0.1,
    });
  };
  const stop = () => {
    lenis?.destroy();
    lenis = null;
  };
  const onChange = () => (mq.matches ? stop() : start());
  if (!mq.matches) start();
  mq.addEventListener('change', onChange);
  return () => {
    mq.removeEventListener('change', onChange);
    stop();
  };
}
