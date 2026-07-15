import { useRef, type MouseEvent } from 'react';
import { gsap } from '../vendor/gsap';
import { ScrollTrigger } from '../vendor/gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { media } from '../lib/media';
import { useReveal } from '../lib/useReveal';

gsap.registerPlugin(ScrollTrigger);

const COLLECTIONS = [
  { name: 'Silk Sarees', desc: 'Lustrous mulberry silk, hand-woven with zari motifs.', img: media.sareePink, tag: 'Banarasi' },
  { name: 'Cotton Sarees', desc: 'Breathable handspun cotton, dyed in natural indigo.', img: media.sareeIndoor, tag: 'Khadi' },
  { name: 'Pochampally', desc: 'Geometric resist-dyed patterns from Telangana.', img: media.fabricIkat, tag: 'Ikat' },
  { name: 'Ikat', desc: 'Threads tied and dyed before weaving — pure geometry.', img: media.fabricPattern, tag: 'Pochampally' },
  { name: 'Linen', desc: 'Crisp, cooling linen for the modern minimalist.', img: media.fabricStriped, tag: 'Bhagalpur' },
  { name: 'Kalamkari', desc: 'Hand-painted narratives with natural pigments.', img: media.fabricSwirl, tag: 'Andhra' },
];

function CollectionCard({ item }: { item: (typeof COLLECTIONS)[number] }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = ref.current!;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(card, { rotateY: px * 10, rotateX: py * -10, duration: 0.5, ease: 'power2.out' });
  };
  const onLeave = () => gsap.to(ref.current, { rotateY: 0, rotateX: 0, duration: 0.8, ease: 'elastic.out(1,0.5)' });

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-cursor
      className="collection-card perspective group relative aspect-[3/4] overflow-hidden rounded-[1.75rem] shadow-soft preserve-3d"
    >
      <img
        src={item.img}
        alt={item.name}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/20 to-transparent transition-opacity duration-500 group-hover:from-primary/90" />
      <span className="absolute left-5 top-5 rounded-full bg-beige/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-beige backdrop-blur-md">
        {item.tag}
      </span>

      <div className="absolute inset-x-0 bottom-0 p-6 transition-transform duration-500 ease-luxe group-hover:-translate-y-1">
        <h3 className="font-display text-3xl text-beige md:text-4xl">{item.name}</h3>
        <p className="mt-2 max-h-0 overflow-hidden font-body text-sm font-light leading-relaxed text-beige/75 opacity-0 transition-all duration-500 ease-luxe group-hover:max-h-24 group-hover:opacity-100">
          {item.desc}
        </p>
        <div className="mt-4 flex items-center gap-2 text-gold">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.18em]">Discover</span>
          <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
      </div>
    </div>
  );
}

export default function Collections() {
  const ref = useReveal<HTMLDivElement>('.collection-card', { y: 70, stagger: 0.1, start: 'top 80%' });

  return (
    <section id="collections" ref={ref} className="relative px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-4 text-gold">Featured Collections</p>
            <h2 className="max-w-xl font-display text-4xl leading-tight text-primary dark:text-beige md:text-5xl lg:text-6xl">
              Six traditions, <span className="gold-text italic">one timeless craft.</span>
            </h2>
          </div>
          <p className="max-w-sm font-body text-base font-light leading-relaxed text-primary/60 dark:text-beige/60">
            Each collection is rooted in a region, a technique, and a community of artisans
            who have practised it for centuries.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COLLECTIONS.map((item) => <CollectionCard key={item.name} item={item} />)}
        </div>
      </div>
    </section>
  );
}
