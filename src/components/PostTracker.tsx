'use client';

import { useEffect } from 'react';
import { recordPostRead } from '@/lib/progress';

type PostTrackerProps = {
  slug: string;
};

export function PostTracker({ slug }: PostTrackerProps) {
  useEffect(() => {
    recordPostRead(slug);
  }, [slug]);

  return null;
}
