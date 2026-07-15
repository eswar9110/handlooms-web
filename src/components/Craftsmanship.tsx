import { useEffect, useRef } from 'react';
import { gsap } from '../vendor/gsap';
import { ScrollTrigger } from '../vendor/gsap/ScrollTrigger';
import { Sprout, Palette, Hammer, Search, Sparkles } from 'lucide-react';
import { media } from '../lib/media';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { n: '01', icon: Sprout, title: 'Cotton Selection', desc: 'The finest handpicked fibres — long-staple, sun-dried, sorted by touch.', img: media.fabricThreads },
  { n: '02', icon: Palette, title: 'Natural Dyeing', desc: 'Indigo, madder, turmeric. Pigments drawn from roots, leaves and minerals.', img: media.fabricDye },
  { n: '03', icon: Hammer, title: 'Hand Weaving', desc: 'On wooden looms, the shuttle dances for days. No machine, no shortcut.', img: media.weaveLoom },
  { n: '04', icon: Search, title: 'Quality Inspection', desc: 'Every metre examined by hand under natural light. Only the flawless pass.', img: media.fabricLoom },
  { n: '05', icon: Sparkles, title: 'Ready to Wear', desc: 'Pressed, folded, and wrapped — a tradition ready to be lived in.', img: media.sareeElegant },
];

export default function Craftsmanship() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set('.craft-line-fill', { scaleY: 1, transformOrigin: 'top' });
        return;
      }

      // Draw the vertical line as you scroll
      gsap.fromTo('.craft-line-fill',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', transformOrigin: 'top',
          scrollTrigger: { trigger: '.craft-timeline', start: 'top 70%', end: 'bottom 70%', scrub: true } });

      // Each step reveals with image clip
      gsap.utils.toArray<HTMLElement>('.craft-step').forEach((step) => {
        gsap.from(step.querySelector('.step-content'), {
          x: -60, opacity: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: step, start: 'top 78%' } });
        gsap.fromTo(step.querySelector('.step-img-wrap'),
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: 1.2, ease: 'power4.inOut',
            scrollTrigger: { trigger: step, start: 'top 80%' } });
        gsap.from(step.querySelector('.step-node'), {
          scale: 0, duration: 0.6, ease: 'back.out(2)',
          scrollTrigger: { trigger: step, start: 'top 75%' } });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="craftsmanship" ref={root} className="relative px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="mb-20 text-center">
          <p className="eyebrow mb-4 text-gold">Craftsmanship</p>
          <h2 className="mx-auto max-w-2xl font-display text-4xl leading-tight text-primary dark:text-beige md:text-5xl lg:text-6xl">
            From field to fabric, <span className="gold-text italic">five sacred steps.</span>
          </h2>
        </div>

        <div className="craft-timeline relative">
          {/* Vertical line */}
          <div className="absolute left-[27px] top-2 bottom-2 w-px bg-primary/12 dark:bg-beige/12 md:left-1/2 md:-translate-x-1/2">
            <div className="craft-line-fill absolute inset-0 w-full origin-top scale-y-0 bg-gradient-to-b from-gold via-gold to-secondary" />
          </div>

          <div className="space-y-16 md:space-y-24">
            {STEPS.map((s, i) => (
              <div key={s.n} className={`craft-step relative flex items-start gap-6 md:gap-0 ${i % 2 ? 'md:flex-row-reverse' : ''}`}>
                {/* Node */}
                <div className="step-node absolute left-[19px] top-1 z-10 flex h-5 w-5 items-center justify-center rounded-full border-2 border-gold bg-bg dark:bg-primary-dark md:left-1/2 md:-translate-x-1/2">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                </div>

                {/* Content */}
                <div className={`step-content ml-14 md:ml-0 md:w-1/2 ${i % 2 ? 'md:pl-16' : 'md:pr-16 md:text-right'}`}>
                  <div className={`flex items-center gap-3 ${i % 2 ? '' : 'md:flex-row-reverse'}`}>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/5 text-gold dark:bg-beige/5">
                      <s.icon size={18} />
                    </span>
                    <span className="font-display text-2xl text-gold/50">{s.n}</span>
                  </div>
                  <h3 className="mt-4 font-display text-3xl text-primary dark:text-beige md:text-4xl">{s.title}</h3>
                  <p className="mt-3 font-body text-base font-light leading-relaxed text-primary/65 dark:text-beige/65">{s.desc}</p>
                </div>

                {/* Image */}
                <div className={`hidden md:block md:w-1/2 ${i % 2 ? 'md:pr-16' : 'md:pl-16'}`}>
                  <div className="step-img-wrap aspect-[4/3] overflow-hidden rounded-[1.5rem] shadow-soft">
                    <img src={s.img} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
