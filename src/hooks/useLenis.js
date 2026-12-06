import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

let lenisInstance = null;
export function getLenis() {
  return lenisInstance;
}

export function useLenis() {
  const rafRef = useRef();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 1.2,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenisInstance = lenis;
    function loop(time) {
      lenis.raf(time);
      rafRef.current = requestAnimationFrame(loop);
    }
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafRef.current);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);
}