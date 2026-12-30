import { useEffect, useRef, type RefObject } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

/**
 * Parallax leve baseado em scroll. Escreve a variável CSS --parallax-y no
 * elemento; o CSS decide como aplicar (e desativa em prefers-reduced-motion).
 */
export function useParallax<T extends HTMLElement>(strength = 18): RefObject<T | null> {
  const ref = useRef<T | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (prefersReducedMotion) {
      element.style.setProperty('--parallax-y', '0px');
      return;
    }

    let frame = 0;
    const update = () => {
      const rect = element.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const elementCenter = rect.top + rect.height / 2;
      const offset = (elementCenter - viewportCenter) / window.innerHeight;
      const clamped = Math.max(-1.2, Math.min(1.2, offset));
      element.style.setProperty('--parallax-y', `${(clamped * -strength).toFixed(2)}px`);
    };

    const onScrollOrResize = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [prefersReducedMotion, strength]);

  return ref;
}
