'use client';

import { useEffect } from 'react';
import { explorePath } from '@/lib/progress';

type PathTrackerProps = {
  slug: string;
};

export function PathTracker({ slug }: PathTrackerProps) {
  useEffect(() => {
    explorePath(slug);
  }, [slug]);

  return null;
}
