'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { bumpVisit, recordPageVisit } from '@/lib/progress';

export function ClientTracker() {
  const pathname = usePathname();

  useEffect(() => {
    bumpVisit();
    if (pathname) recordPageVisit(pathname);
  }, [pathname]);

  return null;
}
