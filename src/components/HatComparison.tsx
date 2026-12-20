import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { GAMES, STAT_LABEL, type Hat } from "@/lib/hats";
import { assetUrl } from "@/lib/assets";
import { ElementalUsageControl } from "@/components/ElementalUsageControl";
import { capitalizeLongWords } from "@/lib/headingText";
import {
  DIFFICULTY_OPTIONS,
  elementalUsageMinimum,
  formatElementalUsage,
  normalizeHatName,
  scoreHat,
  type HatDifficulty,
} from "@/lib/hatScoring";

const STAT_GROUPS = [
  { title: "Survivability", stats: ["health", "armor"] as const },
  { title: "Damage", stats: ["elemental", "crit"] as const },
];

const ALL_HATS = [...new Map(GAMES.flatMap((game) => game.hats.map((hat) => [normalizeHatName(hat.name), hat] as const))).values()];

function HatSearchPicker({ value, label, hats, onSelect }: {
  value: string;
  label: string;
  hats: Hat[];
  onSelect: (name: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [position, setPosition] = useState({ left: 0, top: 0, width: 0 });
  const inputRef = useRef<HTMLInputElement>(null);
  const matches = query.trim() ? hats.filter((hat) => hat.name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())) : [];
  const suggestions = showAll ? matches : matches.slice(0, 3);

  function updateDropdownPosition() {
    const rect = inputRef.current?.getBoundingClientRect();
    if (rect) setPosition({ left: rect.left, top: rect.bottom + 6, width: rect.width });
  }

  useEffect(() => {
    if (!focused) return;
    updateDropdownPosition();
    window.addEventListener("resize", updateDropdownPosition);
    window.addEventListener("scroll", updateDropdownPosition, true);
    return () => {
      window.removeEventListener("resize", updateDropdownPosition);
      window.removeEventListener("scroll", updateDropdownPosition, true);
    };
  }, [focused]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!matches[0]) return;
    onSelect(matches[0].name);
    setQuery("");
    setFocused(false);
    setShowAll(false);
  }

  return (
    <form role="search" className="relative flex w-full flex-col gap-1" onSubmit={submitSearch}>
      <label className="ui-text text-sm" htmlFor={`compare-search-${label}`}>{label}</label>
      <Search aria-hidden="true" className="pointer-events-none absolute bottom-4 left-3 h-4 w-4 text-white/85" />
      <input
        ref={inputRef}
        id={`compare-search-${label}`}
        className="global-site-search-input ui-text"
        type="search"
        autoComplete="off"
        role="combobox"
        aria-expanded={focused && suggestions.length > 0}
        aria-controls={`compare-suggestions-${label}`}
        aria-label={`${label}, search hats`}
        placeholder="Search hats"
        value={focused ? query : value}
        style={{ height: "3rem" }}
        onFocus={() => { setFocused(true); setQuery(""); updateDropdownPosition(); }}
        onChange={(event) => { setQuery(event.target.value); setShowAll(false); }}
        onBlur={() => { setFocused(false); setQuery(""); setShowAll(false); }}
      />
      {focused && suggestions.length > 0 && <div id={`compare-suggestions-${label}`} className="global-site-search-results" style={position} role="listbox" aria-label={`${label} suggestions`}>
        {suggestions.map((hat) => <button key={hat.name} type="button" role="option" aria-selected={hat.name === value} className="global-site-search-result" onMouseDown={(event) => event.preventDefault()} onClick={() => { onSelect(hat.name); setQuery(""); setFocused(false); setShowAll(false); }}>
          <img className="global-site-search-result-image" src={hat.image ? assetUrl(hat.image) : undefined} alt="" />
          <span className="global-site-search-result-text">{hat.name}</span>
        </button>)}
        {matches.length > 3 && <button type="button" className="global-site-search-view-more ui-text" onMouseDown={(event) => event.preventDefault()} onClick={() => setShowAll((current) => !current)}>{showAll ? "View Less" : "View More"}</button>}
      </div>}
    </form>
  );
}

type ComparisonEntry = { hat: Hat; result: ReturnType<typeof scoreHat> | null };

function ComparisonTable({ entries }: { entries: [ComparisonEntry, ComparisonEntry] }) {
  const [first, second] = entries;
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ Survivability: false, Damage: false });
  const tierValue = (tier: string | undefined) => tier ? ({ S: 5, A: 4, B: 3, C: 2, D: 1 } as Record<string, number>)[tier] ?? 0 : null;
  const statValue = (entry: ComparisonEntry, stat: (typeof STAT_GROUPS)[number]["stats"][number]) => entry.result ? entry.result.contributions[stat] ?? 0 : null;
  const sumStats = (entry: ComparisonEntry, stats: readonly ((typeof STAT_GROUPS)[number]["stats"][number])[]) => entry.result ? stats.reduce((sum, stat) => sum + (entry.result!.contributions[stat] ?? 0), 0) : null;
  type ComparisonRow = { label: string; first: number | null; second: number | null; firstText?: string; secondText?: string; section?: boolean; group?: string };
  const rows: ComparisonRow[] = [
    { label: "Best rank", first: tierValue(first.result?.tier), second: tierValue(second.result?.tier), firstText: first.result?.tier ?? "—", secondText: second.result?.tier ?? "—" },
    { label: "Hat score", first: first.result?.score ?? null, second: second.result?.score ?? null },
    { label: "Survivability", first: sumStats(first, STAT_GROUPS[0].stats), second: sumStats(second, STAT_GROUPS[0].stats), section: true },
    { label: STAT_LABEL.health, first: statValue(first, "health"), second: statValue(second, "health"), group: "Survivability" },
    { label: STAT_LABEL.armor, first: statValue(first, "armor"), second: statValue(second, "armor"), group: "Survivability" },
    { label: "Damage", first: sumStats(first, STAT_GROUPS[1].stats), second: sumStats(second, STAT_GROUPS[1].stats), section: true },
    { label: STAT_LABEL.elemental, first: statValue(first, "elemental"), second: statValue(second, "elemental"), group: "Damage" },
    { label: STAT_LABEL.crit, first: statValue(first, "crit"), second: statValue(second, "crit"), group: "Damage" },
    { label: STAT_LABEL.speed, first: statValue(first, "speed"), second: statValue(second, "speed") },
  ];
  const direction = (left: number | null, right: number | null) => left === null || right === null ? "—" : left > right ? ">" : left < right ? "<" : "=";
  const tone = (left: number | null, right: number | null, side: 0 | 1) => left === null || right === null || left === right ? "compare-value-tie" : (side === 0) === (left > right) ? "compare-value-more" : "compare-value-less";

  return (
    <section className="skystone-card methodology-card compare-table-wrap" aria-label="Hat comparison results">
      <div className="compare-table ui-text">
        {rows.filter((row) => !row.group || expanded[row.group]).map((row) => <div key={row.label} className={`compare-table-item ${row.section ? "compare-section-item" : ""}`}>
          {row.section ? <button type="button" className="compare-section-toggle" aria-expanded={expanded[row.label]} onClick={() => setExpanded((current) => ({ ...current, [row.label]: !current[row.label] }))}><span className={`compare-chevron ${expanded[row.label] ? "is-open" : ""}`} aria-hidden="true">›</span>{row.label}</button> : <div className="compare-metric-label">{row.label}</div>}
          <div className="compare-pair-values">
            <div className={`compare-stat-value ${tone(row.first, row.second, 0)}`}>{row.firstText ?? (row.first === null ? "—" : row.first.toFixed(2))}</div>
            <div className="compare-direction-tab" aria-label={`${first.hat.name} ${direction(row.first, row.second)} ${second.hat.name}`}>{direction(row.first, row.second)}</div>
            <div className={`compare-stat-value ${tone(row.first, row.second, 1)}`}>{row.secondText ?? (row.second === null ? "—" : row.second.toFixed(2))}</div>
          </div>
        </div>)}
      </div>
    </section>
  );
}

export function HatComparison() {
  const [gameId, setGameId] = useState(GAMES[0]!.id);
  const game = GAMES.find((entry) => entry.id === gameId) ?? GAMES[0]!;
  const [hatNames, setHatNames] = useState(["", ""]);
  const [difficulty, setDifficulty] = useState<HatDifficulty>(game.id === "ssa" ? "default" : "medium");
  const [elementalUsage, setElementalUsage] = useState(elementalUsageMinimum(game.id));
  const difficultyOptions = DIFFICULTY_OPTIONS[game.id] ?? DIFFICULTY_OPTIONS.ssa!;

  const scores = useMemo(() => hatNames.map((name) => {
    const key = normalizeHatName(name);
    const hat = ALL_HATS.find((entry) => normalizeHatName(entry.name) === key);
    const inGame = game.hats.find((entry) => normalizeHatName(entry.name) === key);
    return hat ? { hat: inGame ?? hat, result: inGame ? scoreHat(inGame, game, difficulty, elementalUsage) : null } : null;
  }), [difficulty, elementalUsage, game, hatNames]);

  const updateGame = (nextGameId: string) => {
    const nextGame = GAMES.find((entry) => entry.id === nextGameId);
    if (!nextGame) return;
    setGameId(nextGame.id);
    setDifficulty(nextGame.id === "ssa" ? "default" : "medium");
    setElementalUsage(elementalUsageMinimum(nextGame.id));
  };

  return (
    <main className="mx-auto max-w-5xl space-y-5 px-4 pb-12 pt-4">
      <header className="compare-page-heading space-y-2 text-center">
        <h1 className="ui-text text-3xl">{capitalizeLongWords("Compare hats")}</h1>
        <p className="ui-text">Compare two hats using the same game and scoring conditions.</p>
        <p className="ui-text compare-collection-note">Choose from {game.hats.length} hats available in {game.title}.</p>
      </header>

      <section className="skystone-card methodology-card compare-settings-card" aria-label="Comparison settings">
        <div className="grid w-full gap-4 p-5 md:grid-cols-2">
          <label className="ui-text flex flex-col gap-1 text-sm">
            <span>Game</span>
            <select className="hat-score-select" value={game.id} onChange={(event) => updateGame(event.target.value)}>
              {GAMES.map((entry) => <option key={entry.id} value={entry.id}>{entry.title}</option>)}
            </select>
          </label>
          {game.id !== "ssa" && <label className="ui-text flex flex-col gap-1 text-sm">
            <span>Difficulty</span>
            <select className="hat-score-select" value={difficulty} onChange={(event) => setDifficulty(event.target.value as HatDifficulty)}>
              {difficultyOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>}
          <div className="hat-usage-control ui-text text-sm md:col-span-2">
            <ElementalUsageControl
              id="compare-elemental-usage"
              gameId={game.id}
              value={elementalUsage}
              minimum={elementalUsageMinimum(game.id)}
              onCommit={setElementalUsage}
              caption={`Solo estimate: ${formatElementalUsage(elementalUsageMinimum(game.id))}%. The slider stops at this game's minimum; Always is 100%.`}
            />
          </div>
          {hatNames.map((name, index) => (
            <HatSearchPicker key={`hat-search-${index}`} value={name} label={`Hat ${index + 1}`} hats={game.hats} onSelect={(nextName) => setHatNames((current) => current.map((entry, itemIndex) => itemIndex === index ? nextName : entry))} />
          ))}
        </div>
      </section>

      <section className="compare-hat-row" aria-label="Compared hats">
        {hatNames.map((_, index) => {
          const entry = scores[index];
          return (
            <div key={`compare-art-${index}`} style={{ gridColumn: index === 0 ? "1" : "3" }} className="compare-hat-column">
              <div className={`compare-hat-art ${entry ? "has-hat" : "is-empty"}`}>
                {entry?.hat.image
                  ? <img key={entry.hat.name} src={assetUrl(entry.hat.image)} alt={entry.hat.name} />
                  : entry
                    ? <span className="ui-text skystone-art-missing">?</span>
                    : <div className="compare-empty-state"><Search aria-hidden="true" /><span className="ui-text">Choose Hat {index + 1}</span><small className="ui-text">Search above to add a hat</small></div>}
              </div>
            </div>
          );
        })}
      </section>
      {!(scores[0] && scores[1]) && <p className="ui-text compare-hint" role="status">{scores[0] || scores[1] ? "Choose one more hat to see the comparison." : "Choose two hats to see their scores side by side."}</p>}
      {scores[0] && scores[1] && <ComparisonTable entries={[scores[0], scores[1]]} />}
    </main>
  );
}
