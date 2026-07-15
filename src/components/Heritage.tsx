import { useEffect, useRef } from 'react';
import { gsap } from '../vendor/gsap';
import { ScrollTrigger } from '../vendor/gsap/ScrollTrigger';
import { media } from '../lib/media';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 50, suffix: '+', label: 'Years of Heritage' },
  { value: 5000, suffix: '+', label: 'Loyal Patrons' },
  { value: 120, suffix: '+', label: 'Master Artisans' },
  { value: 100, suffix: '%', label: 'Handmade' },
];

export default function Heritage() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      // Image reveal with clip-path
      if (!prefersReduced) {
        gsap.fromTo('.heritage-img-wrap',
          { clipPath: 'inset(100% 0 0 0)' },
          { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'power4.inOut',
            scrollTrigger: { trigger: el, start: 'top 70%' } });
        gsap.from('.heritage-text > *', {
          y: 50, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 65%' } });
        gsap.to('.heritage-img', {
          yPercent: -12, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
      }

      // Counter animation
      const counters = gsap.utils.toArray<HTMLElement>('.stat-value');
      counters.forEach((c) => {
        const target = Number(c.dataset.value);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2.2,
          ease: 'power2.out',
          scrollTrigger: { trigger: c, start: 'top 85%', once: true },
          onUpdate: () => { c.textContent = Math.round(obj.v).toLocaleString(); },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="heritage" ref={root} className="relative px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-24">
        {/* Image */}
        <div className="heritage-img-wrap relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-luxe">
          <img src={media.weaverWoman} alt="Artisan weaving" loading="lazy" className="heritage-img h-full w-full scale-110 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
          {/* Floating glass badge */}
          <div className="absolute bottom-6 left-6 glass-card px-5 py-4 animate-floaty">
            <p className="font-display text-3xl text-primary dark:text-beige">1974</p>
            <p className="eyebrow mt-1 text-secondary dark:text-gold/70">Since</p>
          </div>
        </div>

        {/* Text + stats */}
        <div className="heritage-text">
          <p className="eyebrow mb-5 text-gold">Our Story</p>
          <h2 className="font-display text-4xl leading-tight text-primary dark:text-beige md:text-5xl lg:text-6xl">
            Preserving India's weaving traditions,
            <span className="gold-text italic"> generation after generation.</span>
          </h2>
          <p className="mt-7 max-w-lg font-body text-base font-light leading-relaxed text-primary/70 dark:text-beige/70 md:text-lg">
            Our artisans have preserved India's weaving traditions for generations.
            From the looms of Varanasi to the dye pits of Jaipur, every Vastra piece
            is a chapter in an unbroken story — one we are honoured to continue.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10">
            {STATS.map((s) => (
              <div key={s.label} className="border-t border-primary/15 pt-5 dark:border-beige/15">
                <p className="font-display text-5xl text-primary dark:text-beige md:text-6xl">
                  <span className="stat-value" data-value={s.value}>0</span>
                  <span className="gold-text">{s.suffix}</span>
                </p>
                <p className="mt-2 font-body text-sm font-medium uppercase tracking-[0.14em] text-secondary dark:text-beige/55">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
