import { Link } from "@tanstack/react-router";
import { StatIcon } from "@/components/StatIcon";
import { capitalizeLongWords } from "@/lib/headingText";
import { GAMES, STAT_LABEL } from "@/lib/hats";
import {
  CRIT_EXPECTED_DAMAGE_PER_POINT,
  DIFFICULTY_ARMOR_WEIGHT,
  ELEMENTAL_POWER_SCORE_WEIGHT,
  elementalUsageMinimum,
  HAT_TIER_THRESHOLDS,
  scoreHat,
  SPEED_SCORE_WEIGHT,
} from "@/lib/hatScoring";
import { STAT_GUIDE, STAT_ORDER } from "@/lib/stats";

const sources = [
  { label: "Skylanders stat reference", href: "https://spyro.fandom.com/wiki/Statistics_(Skylanders)" },
  { label: "Swap Force stat descriptions", href: "https://www.cheatcodes.com/guide/faq-and-walkthrough-skylanders-swap-force-xboxone-100641/" },
  { label: "Trap Team strategy guide", href: "https://primagames.com/eguides/skylanders-trap-team-signature-series-strategy-guide/improving-your-skylanders/improve-customize" },
];

export function HatMethodology() {
  return (
    <div className="hat-methodology-content space-y-5">
      <section aria-label="Stat guide summaries" className="space-y-3">
        <h2 className="ui-text text-center text-2xl">{capitalizeLongWords("Stat Explanations")}</h2>
        <p className="ui-text text-center text-lg">Choose a stat to read its detailed explanation.</p>
        <div className="grid gap-5 md:grid-cols-2">
          {STAT_ORDER.map((stat) => (
            <Link key={stat} to="/stats/$statId" params={{ statId: stat }} className={`skystone-card stats-card group block transition ${stat === "elemental" ? "md:col-span-2 md:mx-auto md:w-3/5" : ""}`}>
              <span className="slot-icon stat-icon"><StatIcon stat={stat} className="h-12 w-12" /></span>
              <span className="flex-1 px-5 py-4">
                <span className="ui-text block text-2xl">{STAT_LABEL[stat]}</span>
                <span className="ui-text mt-1 block text-lg">{STAT_GUIDE[stat].summary}</span>
                <span className="ui-text mt-3 block text-sm text-yellow-100 underline decoration-transparent underline-offset-4 group-hover:decoration-current">Details</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="pt-2">
        <div aria-hidden="true" className="h-px w-full bg-white/80" />
        <h2 className="ui-text mt-2 text-center text-2xl">{capitalizeLongWords("Methodology")}</h2>
      </div>

      <section aria-labelledby="hat-score-method-heading" className="space-y-3">
        <h2 id="hat-score-method-heading" className="ui-text text-center text-2xl">{capitalizeLongWords("How Hat Score is calculated")}</h2>
        <p className="ui-text mx-auto max-w-3xl text-sm">
          Add the stat values contributed by the hat. For Health, Armor, Critical Hit, and Speed, the reference is the average positive hat bonus for that stat in the selected game. Elemental Power uses the selected matching-zone usage.
        </p>
        <div className="methodology-table-wrap" role="region" aria-label="Hat Score formulas">
          <table className="methodology-table ui-text">
            <thead><tr><th scope="col">Stat</th><th scope="col">Stat value formula</th></tr></thead>
            <tbody>
              <tr><th scope="row">Max Health</th><td>Hat Health ÷ game average Health.</td></tr>
              <tr><th scope="row">Armor</th><td><span>(Hat Armor ÷ game average Armor) × difficulty weight.</span><span className="mt-3 block">Easy {DIFFICULTY_ARMOR_WEIGHT.easy}× · Normal {DIFFICULTY_ARMOR_WEIGHT.medium}× · Hard {DIFFICULTY_ARMOR_WEIGHT.hard}× · Nightmare {DIFFICULTY_ARMOR_WEIGHT.nightmare}×</span></td></tr>
              <tr><th scope="row">Critical Hit</th><td>Hat Critical Hit ÷ game average Critical Hit.</td></tr>
              <tr><th scope="row">Elemental Power</th><td>(Hat EP ÷ game average EP) × matching-zone usage fraction × {ELEMENTAL_POWER_SCORE_WEIGHT}.</td></tr>
              <tr><th scope="row">Speed</th><td>Hat Speed ÷ game average Speed × {SPEED_SCORE_WEIGHT}.</td></tr>
            </tbody>
          </table>
        </div>
        <p className="ui-text mx-auto max-w-3xl text-sm">
          Armor is multiplied by difficulty because preventing damage is more valuable when enemies hit harder. The difficulty multipliers are scoring weights, not verified in-game damage ratios. Critical Hit adds {CRIT_EXPECTED_DAMAGE_PER_POINT * 100}% expected damage per point. Grades: {HAT_TIER_THRESHOLDS.map(({ tier, minimum }) => `${tier} ≥ ${minimum}`).join(" · ")}.
        </p>
        <p className="ui-text mx-auto max-w-3xl text-sm">
          Elemental Power has a {ELEMENTAL_POWER_SCORE_WEIGHT}× weight because its damage bonus can be especially strong while you are in a matching Elemental Zone; the matching-zone usage fraction accounts for how often that condition applies. Speed works in the opposite direction: its benefit is less directly tied to combat damage, so its score contribution is reduced to {SPEED_SCORE_WEIGHT}×.
        </p>
      </section>

      <section aria-labelledby="stat-values-heading" className="space-y-3">
        <h2 id="stat-values-heading" className="ui-text text-center text-2xl">{capitalizeLongWords("Stat values")}</h2>
        <p className="ui-text mx-auto max-w-3xl text-sm">
          Each cell shows the score contribution from one raw point of that stat, calculated using that game&apos;s averages. Armor is shown at Normal difficulty; Elemental Power uses the solo matching-zone estimate.
        </p>
        <div className="methodology-table-wrap" role="region" aria-label="Relative per-point stat values by game">
          <table className="methodology-table ui-text">
            <thead><tr><th scope="col">Game</th>{STAT_ORDER.map((stat) => <th key={stat} scope="col">+1 {STAT_LABEL[stat]}{stat === "elemental" ? " (Solo)" : ""}</th>)}</tr></thead>
            <tbody>
              {GAMES.map((game) => {
                const values = scoreHat(
                  { name: "Stat point", image: null, stats: Object.fromEntries(STAT_ORDER.map((stat) => [stat, 1])) },
                  game,
                  "medium",
                  elementalUsageMinimum(game.id),
                ).contributions;
                return <tr key={game.id}><th scope="row">{game.title}</th>{STAT_ORDER.map((stat) => <td key={stat}>{values[stat] === undefined ? "—" : values[stat]!.toFixed(2)}</td>)}</tr>;
              })}
            </tbody>
          </table>
        </div>
        <p className="ui-text mx-auto max-w-3xl text-xs opacity-80">
          Averages include only hats with a positive bonus to that stat. Sources: {sources.map((source, index) => <span key={source.href}>{index > 0 && " · "}<a className="underline underline-offset-2" href={source.href} target="_blank" rel="noreferrer">{source.label}</a></span>)}.
        </p>
      </section>
    </div>
  );
}
