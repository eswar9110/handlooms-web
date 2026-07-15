import { useEffect, useRef } from 'react';
import { gsap } from '../vendor/gsap';
import { ScrollTrigger } from '../vendor/gsap/ScrollTrigger';
import { media } from '../lib/media';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    kicker: 'The Thread',
    title: 'It begins with a single thread.',
    body: 'Spun by hand from the finest cotton and silk, each thread carries the memory of the soil it came from — a promise of what it will become.',
    img: media.weaverHands,
  },
  {
    kicker: 'The Loom',
    title: 'The loom remembers every hand.',
    body: 'For generations, the wooden loom has been the heartbeat of the village. Each clack of the shuttle is a heartbeat — steady, patient, eternal.',
    img: media.weaveLoom,
  },
  {
    kicker: 'The Weaver',
    title: 'The artisan becomes the artist.',
    body: 'No machine can replicate the intuition of a master weaver. They feel the tension, read the pattern, and breathe life into fabric.',
    img: media.weaverPortrait,
  },
  {
    kicker: 'The Heritage',
    title: 'And a tradition is reborn.',
    body: 'What emerges is more than cloth. It is heritage made visible — a living tradition, woven for the generations yet to come.',
    img: media.sareePink,
  },
];

/**
 * Apple-style pinned scroll storytelling. The section pins while scrolling
 * crossfades through 4 cinematic panels (image + text), then releases.
 */
export default function ScrollStory() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const panels = gsap.utils.toArray<HTMLElement>('.story-panel');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(panels, { opacity: 1 });
      gsap.set(panels.slice(1), { opacity: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      // Pin the stage and step through panels
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: `+=${panels.length * 90}%`,
          pin: '.story-stage',
          scrub: 1,
        },
      });

      panels.forEach((panel, i) => {
        if (i === 0) {
          tl.fromTo(panel, { opacity: 1 }, { opacity: 1, duration: 1 });
          return;
        }
        // crossfade: incoming panel fades in, outgoing text slides
        tl.fromTo(panel,
          { opacity: 0, scale: 1.08 },
          { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.inOut' },
          i,
        )
          .fromTo(panel.querySelector('.story-text'),
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
            i + 0.2,
          );
        if (panels[i - 1]) {
          tl.to(panels[i - 1], { opacity: 0, scale: 1.04, duration: 1.4, ease: 'power2.inOut' }, i);
        }
      });

      // Progress indicator
      tl.to('.story-progress-bar', { scaleX: 1, ease: 'none' }, 0);

      // Parallax on images
      panels.forEach((panel) => {
        const img = panel.querySelector('.story-img');
        if (img) gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="story" ref={root} className="relative">
      <div className="story-stage relative h-[100svh] w-full overflow-hidden bg-primary">
        {STEPS.map((s, i) => (
          <div
            key={i}
            className="story-panel absolute inset-0"
            style={{ opacity: i === 0 ? 1 : 0 }}
          >
            <div className="absolute inset-0 overflow-hidden">
              <img
                src={s.img}
                alt={s.title}
                loading={i === 0 ? 'eager' : 'lazy'}
                className="story-img h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-primary/30" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent" />
            </div>

            <div className="relative z-10 flex h-full items-center px-6 md:px-16 lg:px-24">
              <div className="story-text max-w-xl" style={{ opacity: i === 0 ? 1 : 0 }}>
                <p className="eyebrow mb-5 text-gold">{s.kicker}</p>
                <h2 className="font-display text-4xl leading-tight text-beige md:text-6xl lg:text-7xl">
                  {s.title}
                </h2>
                <p className="mt-6 max-w-md font-body text-base font-light leading-relaxed text-beige/75 md:text-lg">
                  {s.body}
                </p>
              </div>
            </div>
          </div>
        ))}

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 z-20 h-px w-full bg-beige/15">
          <div className="story-progress-bar h-full w-full origin-left scale-x-0 bg-gold" />
        </div>
        <div className="absolute right-8 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 md:flex">
          {STEPS.map((_, i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-beige/40" />
          ))}
        </div>
      </div>
    </section>
  );
}
