import { useCallback, useEffect, useMemo, useState } from "react";
import { GAMES, STAT_LABEL, type Stat } from "@/lib/hats";
import { ElementalUsageControl } from "@/components/ElementalUsageControl";
import {
  DIFFICULTY_HEALTH_WEIGHT,
  DIFFICULTY_OPTIONS,
  elementalUsageMinimum,
  findHatInGame,
  formatElementalUsage,
  HAT_TIER_THRESHOLDS,
  parseElementalUsage,
  scoreHat,
  SCORE_STAT_ORDER,
  type ElementalUsage,
  type HatDifficulty,
} from "@/lib/hatScoring";

type HatScorePanelProps = { hatName: string };
type ScoreSettings = { gameId: string; difficulty: HatDifficulty; elementalUsage: ElementalUsage };
const SETTINGS_KEY = "skylanders-hat-score-settings-v1";
const SSA_DIFFICULTY_OPTIONS = DIFFICULTY_OPTIONS["ssa"]!;

function getDifficultyOptions(gameId: string) {
  return DIFFICULTY_OPTIONS[gameId] ?? SSA_DIFFICULTY_OPTIONS;
}

function isDifficulty(value: unknown): value is HatDifficulty {
  return ["default", "easy", "medium", "hard", "nightmare"].includes(String(value));
}

export function HatScorePanel({ hatName }: HatScorePanelProps) {
  const availableGames = useMemo(() => GAMES.filter((game) => findHatInGame(game, hatName)), [hatName]);
  const initialGame = availableGames[0] ?? GAMES[0]!;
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
        const game = initialGame;
        const allowedDifficulty = getDifficultyOptions(game.id).some((option) => option.value === parsed.difficulty);
        const elementalUsage = parseElementalUsage(parsed.elementalUsage, game.id) ?? elementalUsageMinimum(game.id);
        setSettings({
          gameId: game.id,
          difficulty: allowedDifficulty && isDifficulty(parsed.difficulty) ? parsed.difficulty : game.id === "ssa" ? "default" : "medium",
          elementalUsage,
        });
      }
    } catch {
      // Ignore malformed local settings and use the page's game as the default.
    }
    setSettingsLoaded(true);
  }, [availableGames, initialGame]);

  useEffect(() => {
    if (!settingsLoaded) return;
    try {
      window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Scoring still works if browser storage is disabled.
    }
  }, [settings, settingsLoaded]);


  const game = availableGames.find((entry) => entry.id === settings.gameId) ?? initialGame;
  const selectedHat = findHatInGame(game, hatName);
  const difficultyOptions = getDifficultyOptions(game.id);
  const difficulty = difficultyOptions.some((option) => option.value === settings.difficulty)
    ? settings.difficulty
    : difficultyOptions[0]!.value;
  const result = selectedHat ? scoreHat(selectedHat, game, difficulty, settings.elementalUsage) : null;
  const updateGame = (gameId: string) => {
    const nextGame = availableGames.find((entry) => entry.id === gameId);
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
          Scenario value uses 1,000 incoming and 1,000 outgoing base damage. It adds raw HP, expected damage prevented or added, and Speed utility points.
        </p>

        <div className="hat-score-controls">
          <label className="ui-text flex flex-col gap-1 text-sm">
            <span>Game</span>
            <select value={game.id} onChange={(event) => updateGame(event.target.value)} className="hat-score-select">
              {availableGames.map((entry) => <option key={entry.id} value={entry.id}>{entry.title}</option>)}
            </select>
          </label>
          {game.id !== "ssa" && <label className="ui-text flex flex-col gap-1 text-sm">
            <span>Difficulty</span>
            <select
              value={difficulty}
              onChange={(event) => setSettings((current) => ({ ...current, difficulty: event.target.value as HatDifficulty }))}
              className="hat-score-select"
            >
              {difficultyOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>}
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

        {selectedHat && result ? (
          <>
            <div className="hat-score-result" aria-live="polite">
              <div>
                <span className="ui-text block text-sm">{selectedHat.name} · {game.title}</span>
                <span className="ui-text block text-xs opacity-80">{result.scoreComplete ? "Scenario value" : "Known scenario value (Armor not quantified)"}: {result.score.toFixed(2)} encounter-value points</span>
              </div>
              {result.tier ? <span className={`hat-tier-badge tier-${result.tier.toLowerCase()}`} aria-label={`${result.tier} tier`}>{result.tier}</span> : <span className="hat-tier-badge" aria-label="Grade unavailable until Swap Force Armor is quantified">—</span>}
            </div>

            <div>
              <h3 className="ui-text mb-2 text-lg">What this hat contributes</h3>
              <ul className="hat-score-breakdown">
                {SCORE_STAT_ORDER.map((stat) => {
                  const value = selectedHat.stats[stat];
                  const contribution = result.contributions[stat];
                  if (value === undefined) return null;
                  const unquantifiedSwapArmor = stat === "armor" && game.id === "swap" && contribution === undefined;
                  if (contribution === undefined && !unquantifiedSwapArmor) return null;
                  const unit = stat === "health" ? "HP"
                    : stat === "armor" ? "damage prevented"
                      : stat === "speed" ? "Speed utility points"
                        : "damage added";
                  return (
                    <li key={stat} className="ui-text">
                      <span>{STAT_LABEL[stat]}: <strong className="text-gold">+{value}</strong></span>
                      <span>{unquantifiedSwapArmor ? "Not included: no verified point conversion" : `${contribution!.toFixed(2)} ${unit}`}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <p className="ui-text text-xs opacity-80">
              Fixed encounter-value bands: {HAT_TIER_THRESHOLDS.map(({ tier, minimum }, index) => `${tier} ≥ ${minimum}${index < HAT_TIER_THRESHOLDS.length - 1 ? "" : " points"}`).join(" · ")}. These are display grades, not in-game ratings.
            </p>
          </>
        ) : (
          <div className="hat-score-unavailable" role="status">
            <p className="ui-text">{hatName} has no entry in {game.title}, so it cannot be scored for that game.</p>
          </div>
        )}

      </div>
    </section>
  );
}
