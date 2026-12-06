import { GAMES, type Game, type Hat } from "@/lib/hats";

const STORAGE_KEY = "skylanders-hat-page-views-v3";

export function hatViewKey(gameId: string, name: string) {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${gameId}:${slug}`;
}

function readCounts(): Record<string, number> {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value ? JSON.parse(value) as Record<string, number> : {};
  } catch {
    return {};
  }
}

export function recordHatView(gameId: string, name: string) {
  const counts = readCounts();
  const key = hatViewKey(gameId, name);
  counts[key] = (counts[key] ?? 0) + 1;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(counts)); } catch { /* view tracking is optional */ }
}

export function getMostViewedHats(limit = 6): Array<{ game: Game; hat: Hat; views: number }> {
  const counts = readCounts();
  const uniqueHats = new Map<string, { game: Game; hat: Hat; views: number }>();
  for (const game of GAMES) {
    for (const hat of game.hats) {
      const key = hat.name.toLowerCase().replace(/\([^)]*\)/g, "").replace(/[^a-z0-9]/g, "");
      const views = counts[hatViewKey(game.id, hat.name)] ?? 0;
      const existing = uniqueHats.get(key);
      if (existing) {
        existing.game = game;
        existing.hat = hat;
        existing.views += views;
      } else {
        uniqueHats.set(key, { game, hat, views });
      }
    }
  }

  return [...uniqueHats.values()]
    .filter((entry) => entry.views > 0)
    .sort((a, b) => b.views - a.views || a.hat.name.localeCompare(b.hat.name))
    .slice(0, limit);
}
