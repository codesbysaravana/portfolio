'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

/**
 * RuleLine
 *
 * A hairline that draws itself left to right the first time it comes into
 * view, then stays put. Without JS or under reduced motion it is simply there.
 */
export function RuleLine({
  className = '',
  background,
}: {
  className?: string;
  background?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced) return;

    el.style.transform = 'scaleX(0)';
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        el.style.transition = 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)';
        el.style.transform = 'scaleX(1)';
      },
      { threshold: 0.9 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReduced]);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 top-0 block h-px w-full ${className}`}
      style={{ background: background ?? 'var(--portfolio-border)', transformOrigin: 'left center' }}
    />
  );
}
