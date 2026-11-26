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
// A fixed encounter makes HP and damage contributions comparable: each hat is
// evaluated against 1,000 incoming and 1,000 outgoing base damage.
export const STANDARD_COMBAT_DAMAGE = 1_000;
export const SPEED_SCORE_WEIGHT = 0.5;

// Chance of fully deflecting a hit per Armor point in the games that publish a
// conversion. Swap Force changes Armor to damage reduction but publishes no
// point-to-reduction conversion, so its Armor remains visible but unscored.
const ARMOR_DAMAGE_PREVENTED_PER_POINT: Partial<Record<string, number>> = {
  ssa: 1 / 300,
  giants: 1 / 300,
  trap: 1 / 600,
};
// +5 Critical Hit adds a 1% chance to deal 1.5x damage: 0.1% expected damage
// per point, applied to the scenario's 1,000 outgoing damage.
export const CRIT_EXPECTED_DAMAGE_PER_POINT = 0.001;

export const HAT_TIER_THRESHOLDS = [
  { tier: "S", minimum: 100 },
  { tier: "A", minimum: 75 },
  { tier: "B", minimum: 50 },
  { tier: "C", minimum: 25 },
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

export function scoreHat(hat: Hat, game: Game, difficulty: HatDifficulty, elementalUsage: ElementalUsage) {
  const contributions = scoreContributions(hat, game, difficulty, elementalUsage);
  const score = Object.values(contributions).reduce((sum, value) => sum + (value ?? 0), 0);
  const scoreComplete = game.id !== "swap" || hat.stats.armor === undefined;
  const tier = scoreComplete ? (HAT_TIER_THRESHOLDS.find(({ minimum }) => score >= minimum)?.tier ?? "D") : null;
  return { score, contributions, tier, scoreComplete };
}

function scoreContributions(
  hat: Hat,
  game: Game,
  difficulty: HatDifficulty,
  elementalUsage: ElementalUsage,
) {
  const contributions: Partial<Record<Stat, number>> = {};
  for (const stat of STAT_ORDER) {
    const bonus = hat.stats[stat];
    if (bonus === undefined) continue;
    if (stat === "health") contributions[stat] = bonus * DIFFICULTY_HEALTH_WEIGHT[difficulty];
    else if (stat === "armor") {
      const armorDamagePrevented = ARMOR_DAMAGE_PREVENTED_PER_POINT[game.id];
      if (armorDamagePrevented !== undefined) {
        contributions[stat] = STANDARD_COMBAT_DAMAGE * bonus * armorDamagePrevented;
      }
      // Swap Force Armor has no verified point conversion; omit it instead of
      // inventing a damage value. scoreComplete tells the UI not to show a tier.
    } else if (stat === "crit") {
      contributions[stat] = STANDARD_COMBAT_DAMAGE * bonus * CRIT_EXPECTED_DAMAGE_PER_POINT;
    } else if (stat === "elemental") {
      contributions[stat] = STANDARD_COMBAT_DAMAGE
        * (bonus / PERCENTAGE_DIVISOR)
        * (elementalUsage / PERCENTAGE_DIVISOR);
    } else if (stat === "speed") {
      contributions[stat] = bonus * SPEED_SCORE_WEIGHT;
    }
  }
  return contributions;
}

export const SCORE_STAT_ORDER = STAT_ORDER;
export const HAT_SCORE_GAMES = GAMES;
