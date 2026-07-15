import { useEffect, useRef, useState } from 'react';
import { gsap } from '../vendor/gsap';
import { ScrollTrigger } from '../vendor/gsap/ScrollTrigger';
import { Play, X } from 'lucide-react';
import { media } from '../lib/media';

gsap.registerPlugin(ScrollTrigger);

export default function VideoShowcase() {
  const root = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      gsap.from('.showcase-title', {
        y: 60, opacity: 0, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 60%' } });
      gsap.from('.showcase-play', {
        scale: 0, opacity: 0, duration: 0.8, ease: 'back.out(2)',
        scrollTrigger: { trigger: el, start: 'top 55%' } });
      // slow zoom on bg
      gsap.fromTo(bgRef.current, { scale: 1.15 }, {
        scale: 1, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="showcase" ref={root} className="relative h-[90svh] w-full overflow-hidden">
      <video ref={bgRef} className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline poster={media.handloomBD}>
        <source src={media.showcaseVideo} type="video/mp4" />
        <source src={media.showcaseVideoAlt} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-primary/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-primary/40" />
      <div className="grain" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <p className="showcase-title eyebrow mb-6 text-gold/90">The Art of the Loom</p>
        <h2 className="showcase-title font-display text-4xl leading-tight text-beige md:text-6xl lg:text-7xl">
          Watch a tradition <span className="gold-text italic">come alive.</span>
        </h2>

        <button
          onClick={() => setPlaying(true)}
          data-cursor
          className="showcase-play group relative mt-12 flex h-24 w-24 items-center justify-center rounded-full border border-beige/40 backdrop-blur-md transition-all duration-500 hover:border-gold hover:scale-110"
          aria-label="Play video"
        >
          <span className="absolute inset-0 animate-ping rounded-full border border-gold/40" />
          <Play size={28} className="ml-1 text-beige transition-colors group-hover:text-gold" />
        </button>
        <p className="mt-6 font-body text-sm uppercase tracking-[0.2em] text-beige/60">2 min film</p>
      </div>

      {/* Lightbox modal */}
      {playing && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-primary/95 backdrop-blur-md" onClick={() => setPlaying(false)}>
          <button className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-beige/30 text-beige transition-colors hover:border-gold hover:text-gold" aria-label="Close">
            <X size={20} />
          </button>
          <video className="max-h-[85vh] w-auto max-w-[90vw] rounded-2xl shadow-luxe" autoPlay controls playsInline onClick={(e) => e.stopPropagation()}>
            <source src={media.heroVideo} type="video/mp4" />
          </video>
        </div>
      )}
    </section>
  );
}
