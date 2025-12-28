import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/60 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 text-sm text-[var(--muted)] md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-white">Lost in the Woods Digital</p>
          <p className="mt-1 text-xs uppercase tracking-[0.2em]">Story Mode Beta</p>
        </div>
        <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.2em]">
          <Link href="/legal/privacy">Privacy</Link>
          <Link href="/legal/terms">Terms</Link>
          <Link href="/legal/disclosure">Disclosure</Link>
          <Link href="/sitemap.xml">Sitemap</Link>
        </div>
        <div className="flex gap-3 text-xs">
          <span>Social portals awakening soon.</span>
        </div>
      </div>
    </footer>
  );
}
