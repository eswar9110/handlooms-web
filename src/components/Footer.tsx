import { useState } from 'react';
import { Instagram, Facebook, Youtube, Twitter, ArrowRight, MapPin } from 'lucide-react';
import { scrollToId } from '../lib/useLenis';

const QUICK = [
  { label: 'Home', id: '#hero' },
  { label: 'Collections', id: '#collections' },
  { label: 'Craftsmanship', id: '#craftsmanship' },
  { label: 'Our Story', id: '#heritage' },
  { label: 'Gallery', id: '#gallery' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setDone(true);
    setEmail('');
    setTimeout(() => setDone(false), 3500);
  };

  return (
    <footer id="contact" className="relative border-t border-primary/10 px-6 pt-20 pb-10 md:px-12 dark:border-beige/10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <span className="font-display text-4xl text-primary dark:text-beige">V<span className="gold-text">a</span>stra</span>
            <p className="mt-4 max-w-xs font-body text-sm font-light leading-relaxed text-primary/60 dark:text-beige/60">
              Luxury Indian handloom. Woven by hand, crafted for generations — a living
              tradition from the looms of India.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Youtube, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/15 text-primary transition-all hover:border-gold hover:text-gold dark:border-beige/15 dark:text-beige"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="eyebrow mb-5 text-secondary dark:text-beige/50">Explore</p>
            <ul className="space-y-3">
              {QUICK.map((l) => (
                <li key={l.id}>
                  <button onClick={() => scrollToId(l.id)} className="font-body text-sm text-primary/70 transition-colors hover:text-gold dark:text-beige/70 dark:hover:text-gold">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Address */}
          <div>
            <p className="eyebrow mb-5 text-secondary dark:text-beige/50">Atelier</p>
            <p className="flex items-start gap-2 font-body text-sm font-light leading-relaxed text-primary/70 dark:text-beige/70">
              <MapPin size={15} className="mt-0.5 shrink-0 text-gold" />
              12 Heritage Lane, Varanasi<br />Uttar Pradesh, India 221001
            </p>
            <p className="mt-4 font-body text-sm text-primary/70 dark:text-beige/70">+91 98765 43210</p>
            <p className="font-body text-sm text-primary/70 dark:text-beige/70">hello@vastra.in</p>
          </div>

          {/* Newsletter */}
          <div>
            <p className="eyebrow mb-5 text-secondary dark:text-beige/50">Newsletter</p>
            <p className="mb-4 font-body text-sm font-light leading-relaxed text-primary/60 dark:text-beige/60">
              Stories from the loom, four times a year. No noise, only craft.
            </p>
            <form onSubmit={submit} className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full rounded-full border border-primary/20 bg-transparent px-5 py-3.5 pr-14 font-body text-sm text-primary outline-none transition-colors placeholder:text-primary/40 focus:border-gold dark:border-beige/20 dark:text-beige dark:placeholder:text-beige/40"
              />
              <button type="submit" aria-label="Subscribe" className="absolute right-1.5 top-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-gold text-primary transition-transform hover:scale-110">
                <ArrowRight size={15} />
              </button>
            </form>
            {done && <p className="mt-3 font-body text-xs text-gold">Thank you — woven into our list.</p>}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-primary/10 pt-8 md:flex-row dark:border-beige/10">
          <p className="font-body text-xs text-primary/50 dark:text-beige/50">© {new Date().getFullYear()} Vastra. Woven by hand in India.</p>
          <p className="font-body text-xs text-primary/50 dark:text-beige/50">Privacy · Terms · Crafted with care</p>
        </div>
      </div>
    </footer>
  );
}
