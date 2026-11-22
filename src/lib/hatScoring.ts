import { GAMES, type Game, type Hat, type Stat } from "@/lib/hats";

export type HatDifficulty = "default" | "easy" | "medium" | "hard" | "nightmare";
export type ElementalUsage = number;

export const DEFAULT_ELEMENTAL_USAGE = 8.3;
export const TRAP_TEAM_ELEMENTAL_USAGE_MIN = 6.7;
export const ELEMENTAL_USAGE_MAX = 100;
export const ELEMENTAL_USAGE_STEP = 1;

export function elementalUsageMinimum(gameId: string) {
  return gameId === "trap" ? TRAP_TEAM_ELEMENTAL_USAGE_MIN : DEFAULT_ELEMENTAL_USAGE;
}

const LEGACY_ELEMENTAL_USAGE: Record<string, number> = {
  sometimes: 25,
  often: 50,
  always: 100,
};

export function parseElementalUsage(value: unknown, gameId = "ssa"): ElementalUsage | undefined {
  if (value === "solo") return elementalUsageMinimum(gameId);
  if (typeof value === "number" && Number.isFinite(value)) {
    const clamped = Math.max(elementalUsageMinimum(gameId), Math.min(ELEMENTAL_USAGE_MAX, value));
    return Math.round(clamped);
  }
  if (typeof value === "string" && value in LEGACY_ELEMENTAL_USAGE) {
    return LEGACY_ELEMENTAL_USAGE[value];
  }
  return undefined;
}

export function elementalTypeCount(gameId: string) {
  return gameId === "trap" ? 10 : 8;
}

export function formatElementalUsage(percent: number) {
  return String(Math.round(percent));
}

const standardDifficulties = ["easy", "medium", "hard", "nightmare"] as const;
const standardDifficultyOptions = standardDifficulties.map((value) => ({
  value,
  label: value === "medium" ? "Normal" : value[0]!.toUpperCase() + value.slice(1),
}));
export const DIFFICULTY_OPTIONS: Record<string, { value: HatDifficulty; label: string }[]> = {
  ssa: [{ value: "default", label: "No selectable difficulty" }],
  giants: standardDifficultyOptions,
  swap: standardDifficultyOptions,
  trap: standardDifficultyOptions,
};

// Difficulty weights are tier-list assumptions, not claims about exact game damage multipliers.
export const DIFFICULTY_HEALTH_WEIGHT: Record<HatDifficulty, number> = {
  default: 1,
  easy: 1.25,
  medium: 1,
  hard: 0.9,
  nightmare: 0.8,
};

export const DIFFICULTY_ARMOR_WEIGHT: Record<HatDifficulty, number> = {
  default: 1,
  easy: 0.75,
  medium: 1,
  hard: 1.25,
  nightmare: 1.5,
};

export const ELEMENTAL_USAGE_SCORE_DIVISOR = 10;
export const SPEED_SCORE_WEIGHT = 0.5;

export const HAT_TIER_THRESHOLDS = [
  { tier: "S", minimum: 4 },
  { tier: "A", minimum: 3 },
  { tier: "B", minimum: 2 },
  { tier: "C", minimum: 1 },
  { tier: "D", minimum: 0 },
] as const;

const STAT_ORDER: Stat[] = ["health", "armor", "crit", "elemental", "speed"];

export function normalizeHatName(name: string) {
  return name.toLowerCase().replace(/\([^)]*\)/g, "").replace(/[^a-z0-9]/g, "");
}

export function findHatInGame(game: Game, hatName: string): Hat | undefined {
  const aliases = new Set([normalizeHatName(hatName)]);
  const parenthetical = hatName.match(/\(([^)]+)\)/)?.[1];
  if (parenthetical) aliases.add(normalizeHatName(parenthetical));
  return game.hats.find((hat) => aliases.has(normalizeHatName(hat.name)));
}

export function averageHatBonuses(game: Game): Partial<Record<Stat, number>> {
  const averages: Partial<Record<Stat, number>> = {};
  for (const stat of STAT_ORDER) {
    const values = game.hats.flatMap((hat) => {
      const value = hat.stats[stat];
      return value !== undefined && value > 0 ? [value] : [];
    });
    if (values.length) averages[stat] = values.reduce((sum, value) => sum + value, 0) / values.length;
  }
  return averages;
}

export function scoreHat(hat: Hat, game: Game, difficulty: HatDifficulty, elementalUsage: ElementalUsage) {
  const averages = averageHatBonuses(game);
  const contributions = scoreContributions(hat, averages, difficulty, elementalUsage);
  const score = Object.values(contributions).reduce((sum, value) => sum + (value ?? 0), 0);
  const tier = HAT_TIER_THRESHOLDS.find(({ minimum }) => score >= minimum)?.tier ?? "D";
  return { score, contributions, averages, tier };
}

function scoreContributions(
  hat: Hat,
  averages: Partial<Record<Stat, number>>,
  difficulty: HatDifficulty,
  elementalUsage: ElementalUsage,
) {
  const healthWeight = DIFFICULTY_HEALTH_WEIGHT[difficulty];
  const armorWeight = DIFFICULTY_ARMOR_WEIGHT[difficulty];
  const zoneWeight = elementalUsage / ELEMENTAL_USAGE_SCORE_DIVISOR;
  const contributions: Partial<Record<Stat, number>> = {};
  for (const stat of STAT_ORDER) {
    const bonus = hat.stats[stat];
    const average = averages[stat];
    if (bonus === undefined || !average) continue;
    const multiplier = stat === "health" ? healthWeight
      : stat === "armor" ? armorWeight
        : stat === "elemental" ? zoneWeight
        : stat === "speed" ? SPEED_SCORE_WEIGHT : 1;
    contributions[stat] = (bonus / average) * multiplier;
  }
  return contributions;
}

export const SCORE_STAT_ORDER = STAT_ORDER;
export const HAT_SCORE_GAMES = GAMES;
