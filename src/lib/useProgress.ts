'use client';

import { useSyncExternalStore } from 'react';
import { getProgress, subscribeProgress } from '@/lib/progress';

export function useProgress() {
  return useSyncExternalStore(subscribeProgress, getProgress, getProgress);
}
