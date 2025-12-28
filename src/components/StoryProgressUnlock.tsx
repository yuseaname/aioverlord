'use client';

import { useEffect } from 'react';
import { unlockChapter } from '@/lib/progress';

type StoryProgressUnlockProps = {
  chapter: number;
};

export function StoryProgressUnlock({ chapter }: StoryProgressUnlockProps) {
  useEffect(() => {
    unlockChapter(chapter);
  }, [chapter]);

  return null;
}
