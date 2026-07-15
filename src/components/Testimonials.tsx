import { useEffect, useRef } from 'react';
import { gsap } from '../vendor/gsap';
import { ScrollTrigger } from '../vendor/gsap/ScrollTrigger';
import { Star } from 'lucide-react';
import { media } from '../lib/media';

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
  { name: 'Ananya Reddy', role: 'Patron, Hyderabad', quote: 'The Pochampally Ikat I bought feels like wearing a piece of living history. The craftsmanship is simply unmatched.', img: media.avatar1, rating: 5 },
  { name: 'Meera Krishnan', role: 'Collector, Chennai', quote: 'Each saree arrives like a heirloom — the hand, the weight, the imperfection that proves it is human. Vastra has spoiled me for anything else.', img: media.sareePink2, rating: 5 },
  { name: 'Priya Nair', role: 'Architect, Mumbai', quote: 'I have worn my Kalamkari linen for three years and it only grows more beautiful. This is what sustainability should feel like.', img: media.sareeElegant, rating: 5 },
];

export default function Testimonials() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      gsap.from('.tst-card', {
        y: 80, opacity: 0, duration: 1, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 75%' } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="eyebrow mb-4 text-gold">Patrons Speak</p>
          <h2 className="mx-auto max-w-2xl font-display text-4xl leading-tight text-primary dark:text-beige md:text-5xl lg:text-6xl">
            Loved across <span className="gold-text italic">generations.</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              className={`tst-card glass-card animate-floaty p-8 ${i === 1 ? 'md:-translate-y-6' : ''}`}
              style={{ animationDelay: `${i * 1.2}s` }}
            >
              <div className="mb-5 flex gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={15} className="fill-gold text-gold" />
                ))}
              </div>
              <blockquote className="font-display text-xl italic leading-relaxed text-primary dark:text-beige md:text-2xl">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-4">
                <div className="h-12 w-12 overflow-hidden rounded-full ring-2 ring-gold/30">
                  <img src={t.img} alt={t.name} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div>
                  <p className="font-body text-sm font-semibold text-primary dark:text-beige">{t.name}</p>
                  <p className="font-body text-xs uppercase tracking-[0.14em] text-secondary dark:text-beige/50">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
