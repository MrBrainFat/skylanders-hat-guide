import { GAMES, type Game, type Hat, type Stat } from "@/lib/hats";

export type HatDifficulty = "default" | "easy" | "medium" | "hard" | "nightmare";
export type ElementalUsage = number;

export const DEFAULT_ELEMENTAL_USAGE = 8.3;
export const TRAP_TEAM_ELEMENTAL_USAGE_MIN = 6.7;
export const ELEMENTAL_USAGE_MAX = 100;
export const ELEMENTAL_USAGE_STEP = 0.1;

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
    return Math.max(elementalUsageMinimum(gameId), Math.min(ELEMENTAL_USAGE_MAX, value));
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
  return Number.isInteger(percent) ? String(percent) : percent.toFixed(1);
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

// Health's hat bonus is a fixed amount, so difficulty does not change its score weight.
export const DIFFICULTY_HEALTH_WEIGHT: Record<HatDifficulty, number> = {
  default: 1,
  easy: 1,
  medium: 1,
  hard: 1,
  nightmare: 1,
};

export const PERCENTAGE_DIVISOR = 100;
export const DIFFICULTY_ARMOR_WEIGHT: Record<HatDifficulty, number> = {
  default: 1,
  easy: 0.75,
  medium: 1,
  hard: 1.25,
  nightmare: 1.5,
};
export const SPEED_SCORE_WEIGHT = 0.5;

// Expected effect per point, measured as a fraction of the relevant damage total.
// SSA/Giants: ~1% more full-hit blocks per 3 Armor (community-measured estimate).
// Trap Team: 1% more full-hit blocks per 6 Armor (Prima guide).
// Swap Force's sources confirm damage reduction but do not give a per-point rate.
const ARMOR_DAMAGE_PREVENTED_PER_POINT: Partial<Record<string, number>> = {
  ssa: 1 / 300,
  giants: 1 / 300,
  trap: 1 / 600,
};
// +5 Crit = +1 percentage point chance at 1.5x damage, or +0.1% expected damage.
export const CRIT_EXPECTED_DAMAGE_PER_POINT = 0.001;

export function armorScoreWeight(game: Game, averages = averageHatBonuses(game)) {
  const armorEffect = ARMOR_DAMAGE_PREVENTED_PER_POINT[game.id];
  const averageArmor = averages.armor;
  const averageCrit = averages.crit;
  // Where a game-specific Armor rate is unpublished, retain an explicit neutral
  // baseline rather than substituting an unsupported damage formula.
  if (!armorEffect || !averageArmor || !averageCrit) return 1;
  return (averageArmor * armorEffect) / (averageCrit * CRIT_EXPECTED_DAMAGE_PER_POINT);
}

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
  const contributions = scoreContributions(hat, game, averages, difficulty, elementalUsage);
  const score = Object.values(contributions).reduce((sum, value) => sum + (value ?? 0), 0);
  const tier = HAT_TIER_THRESHOLDS.find(({ minimum }) => score >= minimum)?.tier ?? "D";
  return { score, contributions, averages, tier };
}

function scoreContributions(
  hat: Hat,
  game: Game,
  averages: Partial<Record<Stat, number>>,
  difficulty: HatDifficulty,
  elementalUsage: ElementalUsage,
) {
  const healthWeight = DIFFICULTY_HEALTH_WEIGHT[difficulty];
  const armorWeight = armorScoreWeight(game, averages)
    * (game.id === "swap" ? DIFFICULTY_ARMOR_WEIGHT[difficulty] : 1);
  const contributions: Partial<Record<Stat, number>> = {};
  for (const stat of STAT_ORDER) {
    const bonus = hat.stats[stat];
    const average = averages[stat];
    if (bonus === undefined || !average) continue;
    const multiplier = stat === "health" ? healthWeight
      : stat === "armor" ? armorWeight
        : stat === "elemental" ? (bonus * elementalUsage) / PERCENTAGE_DIVISOR
        : stat === "speed" ? SPEED_SCORE_WEIGHT : 1;
    contributions[stat] = stat === "elemental" ? multiplier : (bonus / average) * multiplier;
  }
  return contributions;
}

export const SCORE_STAT_ORDER = STAT_ORDER;
export const HAT_SCORE_GAMES = GAMES;
