const FAVORITES_KEY = "devtoolbox:favorites";
const RECENTS_KEY = "devtoolbox:recents";

function readList(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function getFavorites() { return readList(FAVORITES_KEY); }
export function getRecents() { return readList(RECENTS_KEY); }

export function toggleFavorite(slug: string) {
  const current = getFavorites();
  const next = current.includes(slug) ? current.filter((item) => item !== slug) : [slug, ...current];
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
  return next;
}

export function addRecent(slug: string) {
  const next = [slug, ...getRecents().filter((item) => item !== slug)].slice(0, 8);
  localStorage.setItem(RECENTS_KEY, JSON.stringify(next));
  return next;
}
