import { Link } from "@tanstack/react-router";
import { StatIcon } from "@/components/StatIcon";
import { GAMES, STAT_LABEL } from "@/lib/hats";
import {
  DIFFICULTY_ARMOR_WEIGHT,
  DIFFICULTY_HEALTH_WEIGHT,
  armorScoreWeight,
  CRIT_EXPECTED_DAMAGE_PER_POINT,
  HAT_TIER_THRESHOLDS,
  PERCENTAGE_DIVISOR,
  SPEED_SCORE_WEIGHT,
} from "@/lib/hatScoring";
import { STAT_GUIDE, STAT_ORDER } from "@/lib/stats";

const sources = [
  {
    label: "Spyro Wiki: console stat reference",
    href: "https://spyro.fandom.com/wiki/Statistics_(Skylanders)",
  },
  {
    label: "Spyro's Adventure walkthrough: Speed and timed challenges",
    href: "https://gamefaqs.gamespot.com/pc/625203-skylanders-spyros-adventure/faqs/64432",
  },
  {
    label: "Giants walkthrough",
    href: "https://www.neoseeker.com/skylanders-giants/faqs/262649-walkthrough.html",
  },
  {
    label: "Swap Force stat descriptions",
    href: "https://www.cheatcodes.com/guide/faq-and-walkthrough-skylanders-swap-force-xboxone-100641/",
  },
  {
    label: "Giants armor and stat notes",
    href: "https://forum.darkspyro.net/spyro/viewposts.php?topic=69257",
  },
  {
    label: "Swap Force walkthrough",
    href: "https://www.neoseeker.com/skylanders-swap-force/faqs/765933-walkthrough.html",
  },
  {
    label: "Trap Team strategy guide",
    href: "https://primagames.com/eguides/skylanders-trap-team-signature-series-strategy-guide/improving-your-skylanders/improve-customize",
  },
  {
    label: "Trap Team difficulty guide",
    href: "https://primagames.com/eguides/skylanders-trap-team-signature-series-strategy-guide/arena/arena-challenges",
  },
  {
    label: "Trap Team boss tactics",
    href: "https://primagames.com/eguides/skylanders-trap-team-signature-series-strategy-guide/story-mode/chapter-18-the-ultimate-weapon",
  },
  {
    label: "Activision: Trap Team manual",
    href: "https://s.activision.com/228754/skylanders/trapteam/ps4/en-gb/STT_PS4_Manual_Online.pdf",
  },
];

export function HatMethodology() {
  return (
    <div className="space-y-5">
      <section aria-label="Stat guide summaries" className="space-y-3">
        <h2 className="ui-text text-center text-2xl">Stat Explanations</h2>
        <p className="ui-text text-center text-lg">
          Choose a stat to read its detailed explanation. The comparisons below show how those stats affect hat value in each game.
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          {STAT_ORDER.map((stat) => (
            <Link
              key={stat}
              to="/stats/$statId"
              params={{ statId: stat }}
              className={`skystone-card stats-card group block transition ${stat === "elemental" ? "md:col-span-2 md:mx-auto md:w-3/5" : ""}`}
            >
              <span className="slot-icon stat-icon">
                <StatIcon stat={stat} className="h-12 w-12" />
              </span>
              <span className="flex-1 px-5 py-4">
                <span className="ui-text block text-2xl">{STAT_LABEL[stat]}</span>
                <span className="ui-text mt-1 block text-lg">{STAT_GUIDE[stat].summary}</span>
                <span className="ui-text mt-3 block text-sm text-yellow-100 underline decoration-transparent underline-offset-4 group-hover:decoration-current">
                  Details
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="pt-2">
        <div aria-hidden="true" className="h-px w-full bg-white/80" />
        <h2 className="ui-text mt-2 text-center text-2xl">Methodology</h2>
      </div>
      <p className="ui-text mx-auto max-w-3xl text-center text-sm">
        Hat Score is calculated from each hat&apos;s bonuses, the selected game&apos;s hat averages, and the chosen settings. The game-mechanics comparisons below are separate and do not change the numeric score or tier.
      </p>

      <section aria-labelledby="hat-score-method-heading" className="space-y-3">
        <h2 id="hat-score-method-heading" className="ui-text text-center text-2xl">How Hat Score is calculated</h2>
        <p className="ui-text mx-auto max-w-3xl text-sm">
          For the selected game, Health, Armor, Critical Hit, and Speed bonuses are compared with that stat&apos;s mean positive hat bonus and multiplied by the listed weight. Elemental Power uses its estimated average damage increase percentage directly. The contributions are added together.
        </p>
        <div className="methodology-table-wrap" role="region" aria-label="Hat Score formula by stat">
          <table className="methodology-table ui-text">
            <thead><tr><th scope="col">Stat</th><th scope="col">Contribution to Hat Score</th></tr></thead>
            <tbody>
              <tr><th scope="row">Max Health</th><td>(hat&apos;s Health bonus ÷ selected game&apos;s average Health bonus) × difficulty weight</td></tr>
              <tr><th scope="row">Armor</th><td>(hat&apos;s Armor bonus ÷ selected game&apos;s average Armor bonus) × game-specific Armor relevance weight × Swap Force difficulty weight (Swap Force only)</td></tr>
              <tr><th scope="row">Critical Hit</th><td>(hat&apos;s Critical Hit bonus ÷ selected game&apos;s average Critical Hit bonus) × 1</td></tr>
              <tr><th scope="row">Elemental Power</th><td>hat&apos;s Elemental Power bonus × (matching-zone use % ÷ {PERCENTAGE_DIVISOR}) = average damage increase %</td></tr>
              <tr><th scope="row">Speed</th><td>(hat&apos;s Speed bonus ÷ selected game&apos;s average Speed bonus) × {SPEED_SCORE_WEIGHT}</td></tr>
            </tbody>
          </table>
        </div>
        <ul className="ui-text mx-auto max-w-3xl list-disc space-y-1 pl-5 text-sm">
          <li><strong>Total:</strong> add all stat contributions; a missing bonus contributes zero. The score is linear and is never rescaled against the best or worst hat.</li>
          <li><strong>Game-specific reference averages:</strong> the scoring method recalculates each stat&apos;s average using only hats in the selected game that have a positive bonus for that stat. This customizes the score baseline to the game you choose.</li>
          <li><strong>Max Health difficulty weights:</strong> {Object.entries(DIFFICULTY_HEALTH_WEIGHT).map(([difficulty, weight]) => (difficulty === "default" ? "No selectable difficulty" : difficulty === "medium" ? "Normal" : difficulty[0]!.toUpperCase() + difficulty.slice(1)) + " " + weight + "×").join(" · ")}.</li>
          <li><strong>Armor and Critical Hit relevance:</strong> an average Critical Hit bonus is the 1× reference. Critical Hit&apos;s expected damage gain is 0.1% per point (5 points add 1 percentage point chance to deal 50% extra damage). For games with a documented Armor conversion, Armor&apos;s weight is (average Armor × damage prevented per Armor point) ÷ (average Critical Hit × {CRIT_EXPECTED_DAMAGE_PER_POINT}): {GAMES.filter((game) => game.id !== "swap").map((game) => `${game.title} ${armorScoreWeight(game).toFixed(2)}×`).join(" · ")}. Swap Force confirms Armor reduces damage but has no published per-point conversion, so it uses the neutral 1× reference before its difficulty weight.</li>
          <li><strong>Swap Force Armor difficulty weights:</strong> {Object.entries(DIFFICULTY_ARMOR_WEIGHT).map(([difficulty, weight]) => (difficulty === "default" ? "No selectable difficulty" : difficulty === "medium" ? "Normal" : difficulty[0]!.toUpperCase() + difficulty.slice(1)) + " " + weight + "×").join(" · ")}. These are a scoring assumption for Armor&apos;s rising value as incoming damage rises, not a published formula for the game&apos;s Armor stat.</li>
          <li><strong>Elemental Power:</strong> each point adds 1% damage while in a matching zone, so its average damage increase is the hat&apos;s Elemental Power bonus × matching-zone usage fraction. For example, +10 Elemental Power at 8% usage adds 0.8% average damage; at 100% usage it adds 10%. This percentage is added directly as that stat&apos;s score contribution. Solo is 8.3% in Spyro&apos;s Adventure, Giants, and Swap Force, and 6.7% in Trap Team.</li>
          <li><strong>Speed:</strong> Speed&apos;s effects on movement and abilities depend on the Skylander and situation, and there is no published point-to-outcome formula. Its contribution is discounted to 0.5× because movement utility is more situational than direct combat bonuses; this is a scoring choice, not an in-game conversion.</li>
          <li><strong>Model boundary:</strong> this Armor-to-Crit comparison treats the same percentage of incoming damage prevented and outgoing damage added as equally valuable. Armor&apos;s game mechanic itself is not difficulty-scaled, so there is no Armor difficulty multiplier.</li>
          <li><strong>Fixed tiers:</strong> {HAT_TIER_THRESHOLDS.map(({ tier, minimum }, index) => { const upperBound = HAT_TIER_THRESHOLDS[index - 1]?.minimum; return tier + " " + (upperBound === undefined ? "≥ " + minimum : minimum + " to < " + upperBound); }).join(" · ")}. These cutoffs stay the same for every hat and setting.</li>
        </ul>
      </section>

      <section aria-labelledby="survival-heading" className="space-y-3">
        <h2 id="survival-heading" className="ui-text text-center text-2xl">Survival</h2>
        <ul className="ui-text mx-auto max-w-3xl list-disc space-y-1 pl-5 text-sm">
          <li><strong>H</strong> = extra Health from the hat.</li>
          <li><strong>A</strong> = extra Armor from the hat.</li>
          <li><strong>D</strong> = incoming damage this Skylander would take during the encounter before Armor.</li>
        </ul>
        <div className="methodology-table-wrap" role="region" aria-label="Survival comparison">
          <table className="methodology-table ui-text">
            <thead><tr><th scope="col">Games</th><th scope="col">Definitive rule</th></tr></thead>
            <tbody>
              <tr><th scope="row">Spyro&apos;s Adventure &amp; Giants</th><td><ul className="list-disc space-y-1 pl-5"><li>Armor wins on expected damage when <strong>D × A ÷ 300 &gt; H</strong>; otherwise Health wins.</li><li>Each 3 Armor adds about a 1% chance to block an entire hit.</li><li>Health wins when its fixed bonus is needed to survive a particular hit.</li></ul></td></tr>
              <tr><th scope="row">Trap Team</th><td><ul className="list-disc space-y-1 pl-5"><li>Armor wins on expected damage when <strong>D × A ÷ 600 &gt; H</strong>; otherwise Health wins.</li><li>Each 6 Armor adds a 1% chance to block all damage from a hit.</li><li>Health wins when its fixed bonus is needed to survive a particular hit.</li></ul></td></tr>
              <tr><th scope="row">Swap Force</th><td><ul className="list-disc space-y-1 pl-5"><li>Armor wins when its percentage reduction prevents more than <strong>H</strong> total Health during the encounter; Health wins below that point.</li><li>Higher difficulty increases incoming damage, which pushes the result toward Armor.</li><li>Health wins if its fixed bonus prevents a knockout.</li></ul></td></tr>
            </tbody>
          </table>
        </div>
        <ul className="ui-text mx-auto max-w-3xl list-disc space-y-1 pl-5 text-sm"><li>Use damage and hit counts for this Skylander alone.</li><li>Harder difficulty raises D; co-op and a larger roster do not pool Health or Armor.</li></ul>
      </section>

      <section aria-labelledby="damage-heading" className="space-y-3">
        <h2 id="damage-heading" className="ui-text text-center text-2xl">Damage</h2>
        <ul className="ui-text mx-auto max-w-3xl list-disc space-y-1 pl-5 text-sm">
          <li><strong>E</strong> = extra Elemental Power; <strong>C</strong> = extra Critical Hit.</li>
          <li><strong>Z</strong> = share of attacks made in a matching Elemental Zone, as a decimal (for example, 20% = 0.2).</li>
        </ul>
        <div className="methodology-table-wrap" role="region" aria-label="Damage comparison">
          <table className="methodology-table ui-text">
            <thead><tr><th scope="col">Games</th><th scope="col">Definitive rule</th></tr></thead>
            <tbody>
              <tr><th scope="row">Spyro&apos;s Adventure, Giants &amp; Trap Team</th><td><ul className="list-disc space-y-1 pl-5"><li>Compare <strong>Z × E</strong> with <strong>0.1 × C</strong>.</li><li>Elemental Power wins when Z × E is larger; Critical Hit wins when 0.1 × C is larger; equal values tie.</li><li>For equal-size bonuses, the cutoff is 10% of attacks in matching zones.</li></ul></td></tr>
              <tr><th scope="row">Swap Force</th><td><ul className="list-disc space-y-1 pl-5"><li><strong>p/m</strong> = current Critical Hit chance/multiplier; <strong>Δp/Δm</strong> = the hat&apos;s increases.</li><li>Critical Hit wins if <strong>(p + Δp) × (m + Δm − 1) − p × (m − 1) &gt; Z × E ÷ 100</strong>.</li><li>Elemental Power wins below that value; equality is a tie.</li></ul></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="speed-heading" className="space-y-3">
        <h2 id="speed-heading" className="ui-text text-center text-2xl">Speed</h2>
        <ul className="ui-text mx-auto max-w-3xl list-disc space-y-1 pl-5 text-base"><li>Usually lower priority for story play if you already dodge comfortably.</li><li>Can be valuable for timed goals, movement abilities, or fights where faster repositioning matters.</li></ul>
      </section>

      <section aria-label="Gameplay context" className="space-y-3">
        <h2 className="ui-text text-center text-lg">Adjust for your run</h2>
        <ul className="ui-text mx-auto max-w-3xl list-disc space-y-1 pl-5 text-sm"><li>Difficulty weights are scoring assumptions and do not change the games&apos; underlying stat mechanics. Only Swap Force Armor uses the difficulty weights listed above.</li><li>Judge each Skylander separately. A larger roster helps with rotation.</li><li>Same-element collections can boost Elemental Power in Spyro&apos;s Adventure, Giants, and Trap Team.</li></ul>
      </section>

      <footer className="ui-text flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t border-white/30 px-1 pt-3 text-xs opacity-80">
        <span>Sources:</span>
        {sources.map((source, index) => (
          <span key={source.href} className="inline-flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">·</span>}
            <a className="underline underline-offset-2" href={source.href} target="_blank" rel="noreferrer">
              {source.label}
            </a>
          </span>
        ))}
      </footer>
    </div>
  );
}
