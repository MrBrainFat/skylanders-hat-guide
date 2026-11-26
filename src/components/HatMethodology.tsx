import { Link } from "@tanstack/react-router";
import { StatIcon } from "@/components/StatIcon";
import { STAT_LABEL } from "@/lib/hats";
import {
  DIFFICULTY_HEALTH_WEIGHT,
  CRIT_EXPECTED_DAMAGE_PER_POINT,
  HAT_TIER_THRESHOLDS,
  PERCENTAGE_DIVISOR,
  STANDARD_COMBAT_DAMAGE,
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
        Scores use one fixed reference encounter: 1,000 incoming damage and 1,000 outgoing damage before hat bonuses. Health is counted as raw HP; armor and damage bonuses are converted into expected damage prevented or added. Contributions combine with Speed utility, weighted at 0.5 per point.
      </p>

      <section aria-labelledby="hat-score-method-heading" className="space-y-3">
        <h2 id="hat-score-method-heading" className="ui-text text-center text-2xl">How Hat Score is calculated</h2>
        <p className="ui-text mx-auto max-w-3xl text-sm">
          The fixed scenario uses 1,000 base damage dealt and 1,000 base damage received. It lets the guide compare a hat&apos;s direct HP gain with its expected damage effects using one consistent reference.
        </p>
        <div className="methodology-table-wrap" role="region" aria-label="Hat Score formula by stat">
          <table className="methodology-table ui-text">
            <thead><tr><th scope="col">Stat</th><th scope="col">Contribution to Hat Score</th></tr></thead>
            <tbody>
              <tr><th scope="row">Max Health</th><td>hat&apos;s Health bonus × {DIFFICULTY_HEALTH_WEIGHT.medium} = HP value</td></tr>
              <tr><th scope="row">Armor</th><td>Spyro&apos;s Adventure/Giants: {STANDARD_COMBAT_DAMAGE} × Armor bonus ÷ 300; Trap Team: {STANDARD_COMBAT_DAMAGE} × Armor bonus ÷ 600. Swap Force Armor is shown as a raw bonus but not scored: its per-point conversion is unverified.</td></tr>
              <tr><th scope="row">Critical Hit</th><td>{STANDARD_COMBAT_DAMAGE} × Critical Hit bonus × {CRIT_EXPECTED_DAMAGE_PER_POINT} = expected damage added</td></tr>
              <tr><th scope="row">Elemental Power</th><td>{STANDARD_COMBAT_DAMAGE} × (Elemental Power bonus ÷ {PERCENTAGE_DIVISOR}) × (matching-zone use % ÷ {PERCENTAGE_DIVISOR}) = expected damage added</td></tr>
              <tr><th scope="row">Speed</th><td>hat&apos;s Speed bonus × {SPEED_SCORE_WEIGHT} = Speed utility points</td></tr>
            </tbody>
          </table>
        </div>
        <ul className="ui-text mx-auto max-w-3xl list-disc space-y-1 pl-5 text-sm">
          <li><strong>Total:</strong> add the expected HP, damage prevented, damage added, and Speed utility points. The model is a fixed reference encounter, not a prediction for every Skylander or level.</li>
          <li><strong>Max Health difficulty weights:</strong> {Object.entries(DIFFICULTY_HEALTH_WEIGHT).map(([difficulty, weight]) => (difficulty === "default" ? "No selectable difficulty" : difficulty === "medium" ? "Normal" : difficulty[0]!.toUpperCase() + difficulty.slice(1)) + " " + weight + "×").join(" · ")}.</li>
          <li><strong>Critical Hit:</strong> every 5 points add a 1 percentage-point chance to deal 1.5× damage, or 0.1% expected damage per point. In the {STANDARD_COMBAT_DAMAGE}-damage scenario, each point adds {STANDARD_COMBAT_DAMAGE * CRIT_EXPECTED_DAMAGE_PER_POINT} expected damage.</li>
          <li><strong>Armor:</strong> Spyro&apos;s Adventure and Giants use a community-measured conversion of 3 points per 1% full-hit deflection; Trap Team&apos;s Prima guide specifies 6 points per 1%. Expected prevented damage applies the resulting chance to {STANDARD_COMBAT_DAMAGE} incoming scenario damage. Swap Force changes Armor to per-hit damage reduction, but the available guide gives no per-point conversion, so those hats have no complete numeric grade until the rate is verified.</li>
          <li><strong>Elemental Power:</strong> each point adds 1% damage in a matching zone. Expected damage is {STANDARD_COMBAT_DAMAGE} × (Elemental Power ÷ 100) × matching-zone use fraction. For example, +10 at 8% use adds 8 damage in this scenario; +2 at 8.3% use adds 1.66.</li>
          <li><strong>Speed:</strong> the hat&apos;s raw Speed bonus × {SPEED_SCORE_WEIGHT}. This is a scoring weight for movement utility, not an in-game damage or distance conversion.</li>
          <li><strong>Fixed tiers:</strong> {HAT_TIER_THRESHOLDS.map(({ tier, minimum }, index) => { const upperBound = HAT_TIER_THRESHOLDS[index - 1]?.minimum; return tier + " " + (upperBound === undefined ? "≥ " + minimum : minimum + " to < " + upperBound); }).join(" · ")} encounter-value points. These are fixed display bands, not in-game grades.</li>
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
              <tr><th scope="row">Spyro&apos;s Adventure &amp; Giants</th><td><ul className="list-disc space-y-1 pl-5"><li>Expected Armor value is <strong>D × A ÷ 300</strong>.</li><li>Each 3 Armor points add 1 percentage point chance to deflect a full hit.</li><li>Health remains a direct fixed HP increase and can prevent a knockout.</li></ul></td></tr>
              <tr><th scope="row">Trap Team</th><td><ul className="list-disc space-y-1 pl-5"><li>Expected Armor value is <strong>D × A ÷ 600</strong>.</li><li>Each 6 Armor points add 1 percentage point chance to deflect a full hit.</li><li>Health remains a direct fixed HP increase and can prevent a knockout.</li></ul></td></tr>
              <tr><th scope="row">Swap Force</th><td><ul className="list-disc space-y-1 pl-5"><li>Armor reduces damage per hit, but its per-point reduction has not been verified.</li><li>Hat Armor is displayed as a raw stat bonus and omitted from the numeric grade.</li><li>Health remains a direct fixed HP increase and can prevent a knockout.</li></ul></td></tr>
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
        <ul className="ui-text mx-auto max-w-3xl list-disc space-y-1 pl-5 text-sm"><li>Health is weighted 1× at every difficulty.</li><li>Judge each Skylander separately. A larger roster helps with rotation.</li><li>Same-element collections can boost Elemental Power in Spyro&apos;s Adventure, Giants, and Trap Team.</li></ul>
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
