export type ProgressState = {
  createdAt: string;
  lastVisitAt: string;
  activeDays: number;
  chaptersUnlocked: number;
  pathsExplored: string[];
  badges: string[];
  architectScore: number;
  explorerScore: number;
  pagesVisited: number;
  visitedPages: string[];
  postsRead: number;
  readPosts: string[];
};

const STORAGE_KEY = 'litwd.progress.v1';

const defaultState: ProgressState = {
  createdAt: new Date().toISOString(),
  lastVisitAt: new Date().toISOString(),
  activeDays: 1,
  chaptersUnlocked: 1,
  pathsExplored: [],
  badges: [],
  architectScore: 0,
  explorerScore: 0,
  pagesVisited: 0,
  visitedPages: [],
  postsRead: 0,
  readPosts: [],
};

const isBrowser = () => typeof window !== 'undefined';
const PROGRESS_EVENT = 'litwd-progress';

export function getProgress(): ProgressState {
  if (!isBrowser()) return defaultState;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return defaultState;
  try {
    return { ...defaultState, ...JSON.parse(raw) } as ProgressState;
  } catch {
    return defaultState;
  }
}

export function setProgress(partial: Partial<ProgressState>) {
  if (!isBrowser()) return;
  const current = getProgress();
  const next = { ...current, ...partial };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(PROGRESS_EVENT));
  return next;
}

export function subscribeProgress(callback: () => void) {
  if (!isBrowser()) return () => {};
  const handler = () => callback();
  window.addEventListener(PROGRESS_EVENT, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(PROGRESS_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
}

export function bumpVisit() {
  if (!isBrowser()) return;
  const current = getProgress();
  const today = new Date().toISOString().slice(0, 10);
  const last = current.lastVisitAt.slice(0, 10);
  const activeDays = last === today ? current.activeDays : current.activeDays + 1;
  return setProgress({
    lastVisitAt: new Date().toISOString(),
    activeDays,
  });
}

export function recordPageVisit(path: string) {
  if (!isBrowser()) return;
  const current = getProgress();
  const visitedPages = current.visitedPages.includes(path)
    ? current.visitedPages
    : [...current.visitedPages, path];
  return setProgress({
    pagesVisited: current.pagesVisited + 1,
    visitedPages,
  });
}

export function recordPostRead(slug: string) {
  if (!isBrowser()) return;
  const current = getProgress();
  const readPosts = current.readPosts.includes(slug)
    ? current.readPosts
    : [...current.readPosts, slug];
  return setProgress({
    postsRead: current.readPosts.includes(slug) ? current.postsRead : current.postsRead + 1,
    readPosts,
  });
}

export function unlockBadge(id: string) {
  if (!isBrowser()) return;
  const current = getProgress();
  if (current.badges.includes(id)) return current;
  return setProgress({ badges: [...current.badges, id] });
}

export function recordChoice(type: 'architect' | 'explorer') {
  if (!isBrowser()) return;
  const current = getProgress();
  if (type === 'architect') {
    return setProgress({ architectScore: current.architectScore + 1 });
  }
  return setProgress({ explorerScore: current.explorerScore + 1 });
}

export function explorePath(slug: string) {
  if (!isBrowser()) return;
  const current = getProgress();
  if (current.pathsExplored.includes(slug)) return current;
  return setProgress({ pathsExplored: [...current.pathsExplored, slug] });
}

export function unlockChapter(chapter: number) {
  if (!isBrowser()) return;
  const current = getProgress();
  if (chapter <= current.chaptersUnlocked) return current;
  return setProgress({ chaptersUnlocked: chapter });
}
