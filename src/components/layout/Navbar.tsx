'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { clsx } from 'clsx';
import { Button } from '@/components/ui/Button';

const links = [
  { href: '/play', label: 'Play' },
  { href: '/paths', label: 'Paths' },
  { href: '/tools', label: 'Tools' },
  { href: '/progress', label: 'Progress' },
  { href: '/blog', label: 'Journal' },
  { href: '/about', label: 'About' },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/40 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-white">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]" />
          Lost in the Woods
        </Link>
        <nav className="hidden items-center gap-6 text-xs uppercase tracking-[0.2em] text-[var(--muted)] md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                'transition hover:text-white',
                pathname === link.href && 'text-white',
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" href="/how-to-play">
            How to Play
          </Button>
          <Button href="/play">Step Into the Forest</Button>
        </div>
        <button
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {open ? 'X' : 'Menu'}
        </button>
      </div>
      {open ? (
        <div className="border-t border-white/10 bg-black/70 px-4 pb-4 md:hidden">
          <div className="flex flex-col gap-4 pt-4 text-sm text-[var(--muted)]">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm uppercase tracking-[0.18em] text-white"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/how-to-play" className="text-sm text-[var(--accent)]" onClick={() => setOpen(false)}>
              How to Play
            </Link>
            <Link
              href="/play"
              className="rounded-full bg-[var(--accent)] px-4 py-2 text-center text-sm font-semibold text-black"
              onClick={() => setOpen(false)}
            >
              Step Into the Forest
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
