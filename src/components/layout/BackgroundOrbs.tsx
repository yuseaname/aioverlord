export function BackgroundOrbs() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-[var(--accent)]/10 blur-[120px]" />
      <div className="absolute right-10 top-40 h-64 w-64 rounded-full bg-[var(--accent2)]/10 blur-[120px]" />
      <div className="absolute left-1/2 top-[50%] h-72 w-72 -translate-x-1/2 rounded-full bg-white/5 blur-[140px]" />
    </div>
  );
}
