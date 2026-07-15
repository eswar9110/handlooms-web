import { useEffect, useRef } from 'react';
import { gsap } from '../vendor/gsap';
import { ScrollTrigger } from '../vendor/gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface RevealOptions {
  y?: number;
  opacity?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  start?: string;
  once?: boolean;
  scale?: number;
}

/**
 * Fade-up reveal for any element group. Pass a CSS selector scoped to the container.
 * Children matching `selector` animate in with stagger when scrolled into view.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  selector: string,
  opts: RevealOptions = {},
) {
  const ref = useRef<T>(null);
  const {
    y = 40,
    opacity = 0,
    duration = 1,
    delay = 0,
    stagger = 0.12,
    start = 'top 85%',
    once = true,
    scale = 1,
  } = opts;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll(selector);
    if (!targets.length) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(targets, { opacity: 1, y: 0, scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(targets, { opacity, y, scale });
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration,
        delay,
        stagger,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start, once },
      });
    }, el);

    return () => ctx.revert();
  }, [selector, y, opacity, duration, delay, stagger, start, once, scale]);

  return ref;
}
