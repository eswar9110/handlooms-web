import { useEffect, useState } from 'react';
import { ScrollTrigger } from './vendor/gsap/ScrollTrigger';
import { useLenis } from './lib/useLenis';
import { useTheme } from './lib/useTheme';
import Loader from './components/Loader';
import Cursor from './components/Cursor';
import BackgroundGradient from './components/BackgroundGradient';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ScrollStory from './components/ScrollStory';
import Heritage from './components/Heritage';
import Collections from './components/Collections';
import Craftsmanship from './components/Craftsmanship';
import VideoShowcase from './components/VideoShowcase';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Sustainability from './components/Sustainability';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const { theme, toggle } = useTheme();
  useLenis(loaded);

  // Lock scroll during loading
  useEffect(() => {
    document.body.style.overflow = loaded ? '' : 'hidden';
  }, [loaded]);

  // Recalculate ScrollTrigger positions after the loader curtain lifts,
  // so pinned sections (ScrollStory) measure against final layout.
  useEffect(() => {
    if (!loaded) return;
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize);
    return () => { clearTimeout(t); window.removeEventListener('resize', onResize); };
  }, [loaded]);

  return (
    <>
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      <Cursor />
      <BackgroundGradient />
      <Navbar theme={theme} onToggleTheme={toggle} />

      <main>
        <Hero />
        <ScrollStory />
        <Heritage />
        <Collections />
        <Craftsmanship />
        <VideoShowcase />
        <Gallery />
        <Testimonials />
        <Sustainability />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
