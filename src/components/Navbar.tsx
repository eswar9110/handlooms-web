import { useEffect, useRef, useState } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { scrollToId } from '../lib/useLenis';

const LINKS = [
  { label: 'Home', id: '#hero' },
  { label: 'Collections', id: '#collections' },
  { label: 'Craftsmanship', id: '#craftsmanship' },
  { label: 'Our Story', id: '#heritage' },
  { label: 'Gallery', id: '#gallery' },
  { label: 'Contact', id: '#contact' },
];

export default function Navbar({ theme, onToggleTheme }: { theme: string; onToggleTheme: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollToId(id), open ? 350 : 0);
  };

  return (
    <>
      <header
        ref={barRef}
        className={`fixed inset-x-0 top-0 z-[120] transition-all duration-700 ease-luxe ${
          scrolled ? 'glass py-3 shadow-soft' : 'bg-transparent py-5'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <button onClick={() => go('#hero')} className="group flex items-center gap-2" aria-label="Vastra home">
            <span className="font-display text-2xl tracking-tight text-primary dark:text-beige">
              V<span className="gold-text">a</span>stra
            </span>
            <span className="hidden sm:block h-1.5 w-1.5 rounded-full bg-gold transition-transform duration-500 group-hover:scale-150" />
          </button>

          <ul className="hidden items-center gap-9 lg:flex">
            {LINKS.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className="group relative font-body text-[13px] font-medium uppercase tracking-[0.18em] text-primary/80 transition-colors hover:text-primary dark:text-beige/75 dark:hover:text-beige"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-500 ease-luxe group-hover:w-full" />
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <button
              onClick={onToggleTheme}
              aria-label="Toggle dark mode"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/15 text-primary transition-all hover:border-gold hover:text-gold dark:border-beige/20 dark:text-beige dark:hover:border-gold dark:hover:text-gold"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/15 text-primary lg:hidden dark:border-beige/20 dark:text-beige"
            >
              <Menu size={16} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-[130] lg:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        <div
          className={`absolute inset-0 bg-primary/40 backdrop-blur-sm transition-opacity duration-500 ${open ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setOpen(false)}
        />
        <aside
          className={`absolute right-0 top-0 flex h-full w-[80%] max-w-sm flex-col bg-bg dark:bg-primary-dark px-8 py-8 shadow-luxe transition-transform duration-700 ease-luxe ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="mb-12 flex items-center justify-between">
            <span className="font-display text-2xl text-primary dark:text-beige">V<span className="gold-text">a</span>stra</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/15 text-primary dark:border-beige/20 dark:text-beige">
              <X size={16} />
            </button>
          </div>
          <ul className="flex flex-col gap-1">
            {LINKS.map((l, i) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className="w-full border-b border-primary/10 py-4 text-left font-display text-3xl text-primary transition-colors hover:text-gold dark:border-beige/10 dark:text-beige dark:hover:text-gold"
                  style={{ transitionDelay: `${i * 40}ms` }}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}
