import { useEffect, useRef, useState } from 'react';
import { gsap } from '../vendor/gsap';

/**
 * Cinematic loading screen — animated brand reveal with a weaving-thread motif,
 * progress counter, and smooth curtain exit.
 */
export default function Loader({ onComplete }: { onComplete: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = rootRef.current!;
    let done = false;
    const safeComplete = () => { if (!done) { done = true; onComplete(); } };

    if (prefersReduced) {
      setProgress(100);
      gsap.set(root, { autoAlpha: 0 });
      safeComplete();
      return;
    }

    const counter = { v: 0 };
    const tl = gsap.timeline();
    tl.to(counter, {
      v: 100,
      duration: 2.4,
      ease: 'power2.inOut',
      onUpdate: () => setProgress(Math.round(counter.v)),
    })
      .to('.loader-thread', {
        scaleX: 1,
        duration: 1.6,
        ease: 'power3.inOut',
        stagger: 0.08,
      }, 0)
      .to('.loader-brand', {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
      }, 0.3)
      .to('.loader-sub', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
      }, 0.9)
      .to('.loader-curtain', {
        scaleY: 0,
        transformOrigin: 'top',
        duration: 1.1,
        ease: 'power4.inOut',
        onComplete: safeComplete,
      }, '+=0.25');

    return () => { tl.kill(); };
  }, [onComplete]);

  return (
    <div ref={rootRef} className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-primary loader-curtain">
      <div className="grain" />
      {/* weaving threads motif */}
      <div className="flex flex-col gap-1.5 mb-10 overflow-hidden">
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className="loader-thread block h-px w-40 origin-left bg-gradient-to-r from-transparent via-gold to-transparent"
            style={{ transform: 'scaleX(0)' }}
          />
        ))}
      </div>

      <h1 className="loader-brand font-display text-5xl md:text-7xl text-beige opacity-0 translate-y-6 tracking-tight">
        V<span className="gold-text">a</span>stra
      </h1>
      <p className="loader-sub mt-4 eyebrow text-gold/80 opacity-0 translate-y-3">
        Indian Handloom · Est. 1974
      </p>

      <div className="absolute bottom-10 flex items-center gap-4">
        <span className="font-display text-2xl text-beige tabular-nums">{progress}</span>
        <span className="font-display text-2xl text-gold/60">%</span>
      </div>
    </div>
  );
}
