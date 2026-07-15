/**
 * Subtle animated mesh gradient fixed behind content.
 * Uses CSS-only keyframes for performance; adapts to theme via Tailwind.
 */
export default function BackgroundGradient() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-1/3 left-1/2 h-[80vh] w-[80vh] -translate-x-1/2 rounded-full bg-gold/10 blur-[120px] animate-floaty" />
      <div className="absolute bottom-0 right-0 h-[60vh] w-[60vh] rounded-full bg-secondary/10 blur-[120px] animate-floaty" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-1/3 left-0 h-[50vh] w-[50vh] rounded-full bg-[#C79A3B]/5 blur-[100px] animate-floaty" style={{ animationDelay: '4s' }} />
      <div className="grain" />
    </div>
  );
}
