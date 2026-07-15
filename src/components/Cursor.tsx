import { useEffect, useRef } from 'react';
import { gsap } from '../vendor/gsap';

/**
 * Interactive dual-element cursor: a small precise dot that follows instantly
 * and a soft ring that lags. Grows on hoverable elements; inverts on dark areas.
 * Disabled on touch / coarse pointers.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    const xD = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const yD = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const xR = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3.out' });
    const yR = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3.out' });

    const move = (e: MouseEvent) => {
      xD(e.clientX); yD(e.clientY);
      xR(e.clientX); yR(e.clientY);
    };

    const grow = () => gsap.to(ring, { scale: 2.2, borderColor: 'rgba(199,154,59,0.9)', duration: 0.4, ease: 'power3.out' });
    const shrink = () => gsap.to(ring, { scale: 1, borderColor: 'rgba(199,154,59,0.5)', duration: 0.4, ease: 'power3.out' });
    const press = () => gsap.to(dot, { scale: 0.5, duration: 0.2 });
    const release = () => gsap.to(dot, { scale: 1, duration: 0.3 });

    window.addEventListener('mousemove', move);

    const hoverables = 'a, button, [data-cursor], input, .cursor-hover';
    const onOver = (e: Event) => {
      if ((e.target as Element).closest(hoverables)) grow();
    };
    const onOut = (e: Event) => {
      if ((e.target as Element).closest(hoverables)) shrink();
    };
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    window.addEventListener('mousedown', press);
    window.addEventListener('mouseup', release);

    gsap.set([dot, ring], { autoAlpha: 1 });

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      window.removeEventListener('mousedown', press);
      window.removeEventListener('mouseup', release);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="pointer-events-none fixed left-0 top-0 z-[300] h-9 w-9 rounded-full border border-gold/50 opacity-0 mix-blend-difference" />
      <div ref={dotRef} className="pointer-events-none fixed left-0 top-0 z-[300] h-1.5 w-1.5 rounded-full bg-gold opacity-0 mix-blend-difference" />
    </>
  );
}
