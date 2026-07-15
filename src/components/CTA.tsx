import { useEffect, useRef } from 'react';
import { gsap } from '../vendor/gsap';
import { ScrollTrigger } from '../vendor/gsap/ScrollTrigger';
import { media } from '../lib/media';
import { scrollToId } from '../lib/useLenis';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      gsap.fromTo('.cta-bg',
        { scale: 1.15 },
        { scale: 1, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.from('.cta-text > *', {
        y: 50, opacity: 0, duration: 1.1, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 60%' } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative px-6 py-20 md:px-12 md:py-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] shadow-luxe">
        <img src={media.sareePink2} alt="" loading="lazy" className="cta-bg absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
        <div className="grain" />

        <div className="cta-text relative z-10 flex flex-col items-center px-6 py-28 text-center md:py-40">
          <p className="eyebrow mb-6 text-gold/90">Join the tradition</p>
          <h2 className="max-w-3xl font-display text-5xl leading-[0.95] text-beige md:text-7xl lg:text-8xl">
            Wear Tradition <span className="gold-text italic">with Pride.</span>
          </h2>
          <p className="mt-8 max-w-xl font-body text-base font-light leading-relaxed text-beige/75 md:text-lg">
            Discover a collection woven by hand, for those who carry heritage forward.
          </p>
          <div className="mt-11">
            <MagneticButton variant="primary" icon onClick={() => scrollToId('#collections')}>
              Explore the Collection
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
