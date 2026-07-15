import { useEffect, useRef } from 'react';
import { gsap } from '../vendor/gsap';
import { ScrollTrigger } from '../vendor/gsap/ScrollTrigger';
import { Play } from 'lucide-react';
import { media, heroHeadline } from '../lib/media';
import { scrollToId } from '../lib/useLenis';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = root.current!;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set('.hero-line, .hero-sub, .hero-cta, .hero-scroll', { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      // Slow zoom on the video
      gsap.fromTo(videoRef.current, { scale: 1.18 }, { scale: 1, duration: 16, ease: 'power1.out' });

      // Headline line-by-line mask reveal
      gsap.set('.hero-line > span', { yPercent: 115 });
      const tl = gsap.timeline({ delay: 0.4 });
      tl.to('.hero-line > span', { yPercent: 0, duration: 1.3, stagger: 0.18, ease: 'power4.out' })
        .from('.hero-sub', { opacity: 0, y: 30, duration: 1, ease: 'power3.out' }, '-=0.6')
        .from('.hero-cta', { opacity: 0, y: 24, duration: 0.9, stagger: 0.12, ease: 'power3.out' }, '-=0.5')
        .from('.hero-scroll', { opacity: 0, y: 20, duration: 0.8 }, '-=0.4');

      // Parallax fade on scroll
      gsap.to('.hero-content', {
        yPercent: 22, opacity: 0, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to(videoRef.current, {
        yPercent: 14, scale: 1.22, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={root} className="relative h-[100svh] w-full overflow-hidden">
      {/* Background video */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          autoPlay muted loop playsInline poster={media.heroPoster}
        >
          <source src={media.heroVideo} type="video/mp4" />
          <source src={media.heroVideoAlt} type="video/mp4" />
        </video>
        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/55 via-primary/30 to-primary/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/40 to-transparent" />
        <div className="grain" />
      </div>

      {/* Content */}
      <div className="hero-content relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <p className="hero-sub eyebrow mb-7 text-gold/90">Heritage · Handmade · Timeless</p>
        <h1 className="font-display text-[12vw] leading-[0.95] tracking-tight text-beige sm:text-7xl md:text-8xl lg:text-[7.5rem]">
          {heroHeadline.map((line, i) => (
            <span key={i} className="hero-line block overflow-hidden py-1">
              <span className="inline-block">
                {i === 1 ? <span className="gold-text italic">{line}</span> : line}
              </span>
            </span>
          ))}
        </h1>
        <p className="hero-sub mt-8 max-w-xl font-body text-base font-light leading-relaxed text-beige/80 md:text-lg">
          Every thread tells a story of heritage, craftsmanship, and timeless elegance —
          woven by master artisans across India.
        </p>

        <div className="hero-cta mt-11 flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
          <MagneticButton variant="primary" icon onClick={() => scrollToId('#collections')}>
            Explore Collection
          </MagneticButton>
          <MagneticButton variant="ghost" onClick={() => scrollToId('#showcase')}>
            <Play size={14} className="mr-1" /> Watch Our Story
          </MagneticButton>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollToId('#story')}
        className="hero-scroll absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
        aria-label="Scroll down"
      >
        <span className="eyebrow text-beige/70">Scroll</span>
        <span className="relative flex h-10 w-6 justify-center rounded-full border border-beige/40">
          <span className="mt-1.5 h-2 w-1 rounded-full bg-gold animate-scrolldown" />
        </span>
      </button>
    </section>
  );
}
