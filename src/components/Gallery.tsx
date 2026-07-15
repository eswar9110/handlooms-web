import { useEffect, useRef, useState } from 'react';
import { gsap } from '../vendor/gsap';
import { ScrollTrigger } from '../vendor/gsap/ScrollTrigger';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { media } from '../lib/media';

gsap.registerPlugin(ScrollTrigger);

const GALLERY = [
  { src: media.sareePink, h: 'row-span-2', label: 'Silk · Varanasi' },
  { src: media.weaverHands, h: '', label: 'The Weaver' },
  { src: media.textileMarket, h: '', label: 'Bazaar' },
  { src: media.fabricDye, h: 'row-span-2', label: 'Natural Dye' },
  { src: media.sareeIndoor, h: '', label: 'Cotton' },
  { src: media.fabricIkat, h: '', label: 'Ikat' },
  { src: media.weaverPortrait, h: 'row-span-2', label: 'Masterji' },
  { src: media.fabricStriped, h: '', label: 'Linen' },
  { src: media.textileFolds, h: '', label: 'Texture' },
];

export default function Gallery() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      gsap.from('.gallery-item', {
        y: 60, opacity: 0, duration: 1, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 75%' } });
    }, el);
    return () => ctx.revert();
  }, []);

  const close = () => setActive(null);
  const next = () => setActive((a) => (a === null ? a : (a + 1) % GALLERY.length));
  const prev = () => setActive((a) => (a === null ? a : (a - 1 + GALLERY.length) % GALLERY.length));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (active === null) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  return (
    <section id="gallery" ref={root} className="relative px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="eyebrow mb-4 text-gold">Gallery</p>
          <h2 className="mx-auto max-w-2xl font-display text-4xl leading-tight text-primary dark:text-beige md:text-5xl lg:text-6xl">
            A visual <span className="gold-text italic">tapestry.</span>
          </h2>
        </div>

        {/* Masonry grid */}
        <div className="grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-3 md:auto-rows-[240px] lg:grid-cols-4">
          {GALLERY.map((g, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              data-cursor
              className={`gallery-item group relative overflow-hidden rounded-2xl shadow-soft ${g.h}`}
            >
              <img src={g.src} alt={g.label} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1s] ease-luxe group-hover:scale-110" />
              <div className="absolute inset-0 bg-primary/0 transition-colors duration-500 group-hover:bg-primary/30" />
              <span className="absolute bottom-4 left-4 translate-y-3 font-body text-xs uppercase tracking-[0.18em] text-beige opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {g.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-primary/95 backdrop-blur-md" onClick={close}>
          <button className="absolute right-6 top-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-beige/30 text-beige hover:border-gold hover:text-gold" aria-label="Close">
            <X size={20} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-beige/30 text-beige hover:border-gold hover:text-gold md:left-10" aria-label="Previous">
            <ChevronLeft size={22} />
          </button>
          <figure className="max-h-[85vh] max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
            <img src={GALLERY[active].src} alt={GALLERY[active].label} className="max-h-[80vh] w-auto rounded-2xl shadow-luxe" />
            <figcaption className="mt-4 text-center font-body text-sm uppercase tracking-[0.18em] text-beige/70">{GALLERY[active].label}</figcaption>
          </figure>
          <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-beige/30 text-beige hover:border-gold hover:text-gold md:right-10" aria-label="Next">
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </section>
  );
}
