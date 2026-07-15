import { useRef, type ReactNode, type MouseEvent } from 'react';
import { gsap } from '../vendor/gsap';
import { ArrowRight } from 'lucide-react';

interface MagneticButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  icon?: boolean;
  onClick?: () => void;
  className?: string;
}

/**
 * Magnetic button: drifts toward the cursor on hover and emits a ripple
 * from the click point. Combines magnetic + ripple premium interactions.
 */
export default function MagneticButton({
  children,
  variant = 'primary',
  icon = false,
  onClick,
  className = '',
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const rippleRef = useRef<HTMLSpanElement>(null);

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    const btn = ref.current!;
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    gsap.to(btn, { x: x * 0.25, y: y * 0.35, duration: 0.6, ease: 'power3.out' });
  };

  const handleLeave = () => {
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,0.4)' });
  };

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const btn = ref.current!;
    const r = btn.getBoundingClientRect();
    const ripple = rippleRef.current!;
    const size = Math.max(r.width, r.height);
    gsap.fromTo(ripple,
      { x: e.clientX - r.left - size / 2, y: e.clientY - r.top - size / 2, scale: 0, opacity: 0.5 },
      { scale: 1, opacity: 0, duration: 0.7, ease: 'power2.out' },
    );
    onClick?.();
  };

  return (
    <button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={handleClick}
      className={`${variant === 'primary' ? 'btn-primary' : 'btn-ghost'} group ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon && <ArrowRight size={15} className="transition-transform duration-500 group-hover:translate-x-1" />}
      </span>
      <span ref={rippleRef} className="pointer-events-none absolute left-0 top-0 z-0 h-20 w-20 rounded-full bg-white/30" />
    </button>
  );
}
