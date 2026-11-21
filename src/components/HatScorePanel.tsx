import { useCallback, useEffect, useMemo, useState } from "react";
import { GAMES, STAT_LABEL, type Stat } from "@/lib/hats";
import { ElementalUsageControl } from "@/components/ElementalUsageControl";
import {
  averageHatBonuses,
  DIFFICULTY_SURVIVAL_WEIGHT,
  DIFFICULTY_OPTIONS,
  ELEMENTAL_USAGE_SCORE_DIVISOR,
  elementalUsageMinimum,
  findHatInGame,
  formatElementalUsage,
  HAT_TIER_THRESHOLDS,
  parseElementalUsage,
  scoreHat,
  SCORE_STAT_ORDER,
  SPEED_SCORE_WEIGHT,
  type ElementalUsage,
  type HatDifficulty,
} from "@/lib/hatScoring";

type HatScorePanelProps = { hatName: string; initialGameId: string };
type ScoreSettings = { gameId: string; difficulty: HatDifficulty; elementalUsage: ElementalUsage };
const SETTINGS_KEY = "skylanders-hat-score-settings-v1";
const SSA_DIFFICULTY_OPTIONS = DIFFICULTY_OPTIONS["ssa"]!;

function getDifficultyOptions(gameId: string) {
  return DIFFICULTY_OPTIONS[gameId] ?? SSA_DIFFICULTY_OPTIONS;
}

function isDifficulty(value: unknown): value is HatDifficulty {
  return ["default", "easy", "medium", "hard", "nightmare"].includes(String(value));
}

export function HatScorePanel({ hatName, initialGameId }: HatScorePanelProps) {
  const initialGame = GAMES.find((game) => game.id === initialGameId) ?? GAMES[0]!;
  const [settings, setSettings] = useState<ScoreSettings>({ gameId: initialGame.id, difficulty: initialGame.id === "ssa" ? "default" : "medium", elementalUsage: elementalUsageMinimum(initialGame.id) });
  const [settingsLoaded, setSettingsLoaded] = useState(false);
  const commitElementalUsage = useCallback((elementalUsage: number) => {
    setSettings((current) => ({ ...current, elementalUsage }));
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SETTINGS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<ScoreSettings>;
        const game = GAMES.find((entry) => entry.id === parsed.gameId);
        if (game) {
        const allowedDifficulty = getDifficultyOptions(game.id).some((option) => option.value === parsed.difficulty);
          const elementalUsage = parseElementalUsage(parsed.elementalUsage, game.id) ?? elementalUsageMinimum(game.id);
          setSettings({
            gameId: game.id,
            difficulty: allowedDifficulty && isDifficulty(parsed.difficulty) ? parsed.difficulty : game.id === "ssa" ? "default" : "medium",
            elementalUsage,
          });
        }
      }
    } catch {
      // Ignore malformed local settings and use the page's game as the default.
    }
    setSettingsLoaded(true);
  }, []);

  useEffect(() => {
    if (!settingsLoaded) return;
    try {
      window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Scoring still works if browser storage is disabled.
    }
  }, [settings, settingsLoaded]);


  const game = GAMES.find((entry) => entry.id === settings.gameId) ?? initialGame;
  const selectedHat = findHatInGame(game, hatName);
  const difficultyOptions = getDifficultyOptions(game.id);
  const difficulty = difficultyOptions.some((option) => option.value === settings.difficulty)
    ? settings.difficulty
    : difficultyOptions[0]!.value;
  const averages = useMemo(() => averageHatBonuses(game), [game]);
  const result = selectedHat ? scoreHat(selectedHat, game, difficulty, settings.elementalUsage) : null;
  const updateGame = (gameId: string) => {
    const nextGame = GAMES.find((entry) => entry.id === gameId);
    if (!nextGame) return;
    const elementalUsage = settings.elementalUsage <= elementalUsageMinimum(settings.gameId)
      ? elementalUsageMinimum(gameId)
      : Math.max(settings.elementalUsage, elementalUsageMinimum(gameId));
    setSettings({
      ...settings,
      gameId,
      difficulty: nextGame.id === "ssa" ? "default" : settings.difficulty === "default" ? "medium" : settings.difficulty,
      elementalUsage,
    });
  };

  return (
    <section className="skystone-card stats-card hat-score-panel" aria-labelledby="hat-score-heading">
      <div className="hat-score-content">
        <h2 id="hat-score-heading" className="ui-text text-2xl">Hat value &amp; tier</h2>
        <p className="ui-text text-sm">
          Each bonus is divided by its stat&apos;s average for the selected game, then multiplied by fixed relevance weights for your settings. The contributions add directly into the raw average-stat score.
        </p>

        <div className="hat-score-controls">
          <label className="ui-text flex flex-col gap-1 text-sm">
            <span>Game</span>
            <select value={game.id} onChange={(event) => updateGame(event.target.value)} className="hat-score-select">
              {GAMES.map((entry) => <option key={entry.id} value={entry.id}>{entry.title}</option>)}
            </select>
          </label>
          <label className="ui-text flex flex-col gap-1 text-sm">
            <span>Difficulty</span>
            <select
              value={difficulty}
              onChange={(event) => setSettings((current) => ({ ...current, difficulty: event.target.value as HatDifficulty }))}
              className="hat-score-select"
            >
              {difficultyOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>
          <div className="hat-usage-control ui-text flex flex-col gap-1 text-sm">
            <ElementalUsageControl
              id="detail-elemental-usage"
              gameId={game.id}
              value={settings.elementalUsage}
              minimum={elementalUsageMinimum(game.id)}
              onCommit={commitElementalUsage}
              caption={`Solo estimate: ${formatElementalUsage(elementalUsageMinimum(game.id))}%. The slider stops at this game's minimum; Always is 100%.`}
            />
          </div>
        </div>

        <p className="ui-text text-xs">
          Average {game.title} hat bonuses used as the reference: {SCORE_STAT_ORDER.filter((stat) => averages[stat] !== undefined).map((stat) => `${STAT_LABEL[stat]} +${averages[stat]?.toFixed(1)}`).join(" · ")}.
        </p>

        {selectedHat && result ? (
          <>
            <div className="hat-score-result" aria-live="polite">
              <div>
                <span className="ui-text block text-sm">{selectedHat.name} · {game.title}</span>
                <span className="ui-text block text-xs opacity-80">Raw score: {result.score.toFixed(2)} average-stat units</span>
              </div>
              <span className={`hat-tier-badge tier-${result.tier.toLowerCase()}`} aria-label={`${result.tier} tier`}>{result.tier}</span>
            </div>

            <div>
              <h3 className="ui-text mb-2 text-lg">What this hat contributes</h3>
              <ul className="hat-score-breakdown">
                {SCORE_STAT_ORDER.map((stat) => {
                  const value = selectedHat.stats[stat];
                  const contribution = result.contributions[stat];
                  if (value === undefined || contribution === undefined) return null;
                  return (
                    <li key={stat} className="ui-text">
                      <span>{STAT_LABEL[stat]}: <strong className="text-gold">+{value}</strong></span>
                      <span>{contribution.toFixed(2)} average-stat units</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <p className="ui-text text-xs opacity-80">
              Fixed, non-relative tiers: {HAT_TIER_THRESHOLDS.map(({ tier, minimum }, index) => `${tier} ≥ ${minimum}${index < HAT_TIER_THRESHOLDS.length - 1 ? "" : " average-stat units"}`).join(" · ")}. These cutoffs stay the same regardless of the hat collection or settings.
            </p>
          </>
        ) : (
          <div className="hat-score-unavailable" role="status">
            <p className="ui-text">{hatName} has no entry in {game.title}, so it cannot be scored for that game.</p>
            <p className="ui-text text-xs">Average bonuses used for this game: {SCORE_STAT_ORDER.filter((stat) => averages[stat] !== undefined).map((stat) => `${STAT_LABEL[stat]} +${averages[stat]?.toFixed(1)}`).join(" · ")}.</p>
          </div>
        )}

        <p className="ui-text text-xs opacity-75">
          Model assumptions: matching-zone use is entered as a percentage and divided by {ELEMENTAL_USAGE_SCORE_DIVISOR}; Solo is 8.3% in Spyro&apos;s Adventure, Giants, and Swap Force, and 6.7% in Trap Team. Difficulty weights for Health and Armor are {Object.entries(DIFFICULTY_SURVIVAL_WEIGHT).map(([difficulty, weight]) => (difficulty === "default" ? "no selectable difficulty" : difficulty) + " " + weight + "×").join(" · ")}. No extra game-specific Armor multiplier is applied. Speed has a fixed {SPEED_SCORE_WEIGHT}× weight. These are tier-list weights, not exact in-game damage multipliers. Settings are saved in this browser.
        </p>
      </div>
    </section>
  );
}
