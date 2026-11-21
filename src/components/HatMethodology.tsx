import { Link } from "@tanstack/react-router";
import { StatIcon } from "@/components/StatIcon";
import { STAT_LABEL } from "@/lib/hats";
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
      <ul className="ui-text mx-auto max-w-3xl list-disc space-y-1 pl-5 text-base">
        <li>Compare each hat&apos;s bonus with the damage this Skylander is expected to take or deal.</li>
        <li>Use the break-even rules below to pick the winner for your game and situation.</li>
      </ul>

      <section aria-labelledby="conversion-heading" className="space-y-3">
        <h2 id="conversion-heading" className="ui-text text-center text-2xl">Average stat value</h2>
        <p className="ui-text mx-auto max-w-3xl text-sm">
          Following a cost-efficiency approach, use the average bonus hats grant as the baseline unit for each stat. Since every hat uses the same equipment slot and there is no in-game stat price, this estimates how much of a typical hat&apos;s stat budget each bonus represents. A hat&apos;s baseline score is the sum of each bonus divided by that stat&apos;s average.
        </p>
        <div className="methodology-table-wrap" role="region" aria-label="Stat conversion rules">
          <table className="methodology-table ui-text">
            <thead><tr><th scope="col">Stat</th><th scope="col">Average hat bonus</th><th scope="col">Equivalent raw points</th><th scope="col">Hat score per point</th></tr></thead>
            <tbody>
              <tr><th scope="row">Health</th><td>24.5</td><td>1 Health ≈ 0.29 Critical Hit ≈ 0.35 Armor ≈ 0.40 Elemental Power</td><td>0.041 per point</td></tr>
              <tr><th scope="row">Speed</th><td>5.3</td><td>1 Speed ≈ 4.67 Health ≈ 1.65 Armor</td><td>0.190 per point</td></tr>
              <tr><th scope="row">Armor</th><td>8.7</td><td>1 Armor ≈ 2.82 Health ≈ 0.83 Critical Hit</td><td>0.115 per point</td></tr>
              <tr><th scope="row">Critical Hit</th><td>7.2</td><td>1 Critical Hit ≈ 3.41 Health ≈ 1.21 Armor</td><td>0.139 per point</td></tr>
              <tr><th scope="row">Elemental Power</th><td>9.9</td><td>1 Elemental Power ≈ 2.48 Health ≈ 0.73 Critical Hit</td><td>0.101 per point</td></tr>
            </tbody>
          </table>
        </div>
        <ul className="ui-text mx-auto max-w-3xl list-disc space-y-1 pl-5 text-sm">
          <li><strong>Formula:</strong> hat pages divide each bonus by that stat&apos;s average in the selected game, then apply the chosen difficulty, game, and matching-zone use weights. For example, a hat with the selected game&apos;s average Critical Hit bonus contributes 1 average-stat unit before any model adjustment.</li>
          <li>The averages in this table combine all listed game appearances and show the general cross-game conversion. The live hat score uses the selected game&apos;s own averages; the page shows those reference values beside the controls.</li>
          <li>Difficulty weights survival stats (Easy 0.75×, Medium 1×, Hard 1.25×, Nightmare 1.5×); elemental damage scales from 10% use at Solo to 100% at Always; Speed has half weight as situational utility. These are transparent tier-list assumptions, not exact game damage multipliers.</li>
          <li>The raw average-stat score is the sum of each stat&apos;s average-unit value after its setting multiplier. Fixed grades are S ≥ 4, A ≥ 3, B ≥ 2, C ≥ 1, and D below 1; no hat-to-hat minimum or maximum rescales the result.</li>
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
              <tr><th scope="row">Trap Team</th><td><ul className="list-disc space-y-1 pl-5"><li>Armor wins on expected damage when <strong>D × A ÷ 300 &gt; H</strong>; otherwise Health wins.</li><li>Like Spyro&apos;s Adventure and Giants, each 3 Armor adds about a 1% chance to block all damage from a hit.</li><li>Health wins when its fixed bonus is needed to survive a particular hit.</li></ul></td></tr>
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
        <ul className="ui-text mx-auto max-w-3xl list-disc space-y-1 pl-5 text-sm"><li>Harder difficulty can raise the value of survival; sources show no change to stat conversion rates.</li><li>Judge each Skylander separately. A larger roster helps with rotation.</li><li>Same-element collections can boost Elemental Power in Spyro&apos;s Adventure, Giants, and Trap Team.</li></ul>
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
