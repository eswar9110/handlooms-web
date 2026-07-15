import { useEffect, useRef } from 'react';
import { gsap } from '../vendor/gsap';
import { ScrollTrigger } from '../vendor/gsap/ScrollTrigger';
import { Leaf, Recycle, Sprout, HeartHandshake } from 'lucide-react';
import { media } from '../lib/media';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  { icon: Sprout, title: 'Natural Materials', desc: 'Organic cotton, ahimsa silk, and plant fibres — never synthetic.' },
  { icon: Leaf, title: 'Eco Friendly', desc: 'Natural dyes from roots and leaves. Zero chemical runoff.' },
  { icon: Recycle, title: 'Zero Waste', desc: 'Every offcut becomes patchwork, padding, or packaging.' },
  { icon: HeartHandshake, title: 'Supporting Artisans', desc: 'Fair wages, dignified work, and a future for the craft.' },
];

/** Image comparison slider — drag to reveal woven vs. finished fabric. */
function ComparisonSlider() {
  const wrap = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const r = range.current!;
    const update = (v: number) => {
      gsap.to(wrap.current!.querySelector('.comp-after'), { clipPath: `inset(0 0 0 ${v}%)`, duration: 0.1, ease: 'none' });
      gsap.to(wrap.current!.querySelector('.comp-handle'), { left: `${v}%`, duration: 0.1, ease: 'none' });
    };
    update(50);
    r.addEventListener('input', () => update(Number(r.value)));
  }, []);

  return (
    <div ref={wrap} className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-luxe select-none">
      <img src={media.sareePink} alt="Finished saree" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="comp-after absolute inset-0" style={{ clipPath: 'inset(0 0 0 50%)' }}>
        <img src={media.weaveLoom} alt="Raw weaving" loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="comp-handle absolute top-0 bottom-0 z-10 w-0.5 bg-gold" style={{ left: '50%' }}>
        <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold bg-bg/90 backdrop-blur dark:bg-primary-dark/90">
          <span className="font-body text-xs font-bold text-gold">⇆</span>
        </div>
      </div>
      <input ref={range} type="range" min={0} max={100} defaultValue={50} className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0" aria-label="Compare images" />
      <span className="absolute bottom-4 left-4 rounded-full bg-primary/60 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-beige backdrop-blur">Finished</span>
      <span className="absolute bottom-4 right-4 rounded-full bg-primary/60 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-beige backdrop-blur">In progress</span>
    </div>
  );
}

export default function Sustainability() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      gsap.from('.sus-pillar', {
        y: 50, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.sus-grid', start: 'top 78%' } });
      gsap.from('.sus-comp', {
        y: 60, opacity: 0, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 70%' } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow mb-4 text-gold">Sustainability</p>
            <h2 className="font-display text-4xl leading-tight text-primary dark:text-beige md:text-5xl lg:text-6xl">
              Luxury that <span className="gold-text italic">honours the earth.</span>
            </h2>
            <p className="mt-7 max-w-lg font-body text-base font-light leading-relaxed text-primary/65 dark:text-beige/65 md:text-lg">
              True luxury leaves no scar. Every Vastra piece is made to last a lifetime and
              return to the soil without a trace — proof that heritage and responsibility
              are woven from the same thread.
            </p>

            <div className="sus-grid mt-12 grid gap-6 sm:grid-cols-2">
              {PILLARS.map((p) => (
                <div key={p.title} className="sus-pillar group flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/5 text-gold transition-all duration-500 group-hover:bg-gold group-hover:text-beige dark:bg-beige/5">
                    <p.icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-primary dark:text-beige">{p.title}</h3>
                    <p className="mt-1 font-body text-sm font-light leading-relaxed text-primary/60 dark:text-beige/60">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="sus-comp">
            <ComparisonSlider />
            <p className="mt-4 text-center font-body text-xs uppercase tracking-[0.18em] text-secondary dark:text-beige/50">
              Drag to compare · raw thread to finished weave
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
