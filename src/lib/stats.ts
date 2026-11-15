import type { Stat } from "@/lib/hats";

export type StatGuideEntry = {
  summary: string;
  explanation: string;
  facts: string[];
  sources: { label: string; href: string }[];
};

const consoleStatsSource = {
  label: "Skylanders console stat reference",
  href: "https://spyro.fandom.com/wiki/Statistics_(Skylanders)",
};
const trapTeamStatsSource = {
  label: "Prima Games: Trap Team stats",
  href: "https://primagames.com/eguides/skylanders-trap-team-signature-series-strategy-guide/improving-your-skylanders/improve-customize",
};
const trapTeamManualSource = {
  label: "Activision: Trap Team manual",
  href: "https://s.activision.com/228754/skylanders/trapteam/ps4/en-gb/STT_PS4_Manual_Online.pdf",
};

export const STAT_ORDER: Stat[] = ["health", "speed", "armor", "crit", "elemental"];

export const STAT_GUIDE: Record<Stat, StatGuideEntry> = {
  health: {
    summary: "Maximum damage a Skylander can take before being knocked out.",
    explanation:
      "Health is the Skylander's life meter. Damage lowers it; at zero, that Skylander can no longer fight and must be swapped out.",
    facts: [
      "Leveling up increases maximum Health.",
      "The level cap is 10 in Spyro's Adventure, 15 in Giants, and 20 in Swap Force and Trap Team.",
      "Leveling raises Health; other stats come from game systems, collection bonuses, equipment, or upgrades.",
    ],
    sources: [
      consoleStatsSource,
      {
        label: "Activision: Swap Force fact sheet",
        href: "https://s.activision.com/press/games/SkylandersSwapForceV2/Fact_Sheet/SkylandersSWAPForceFactSheetOctober.pdf",
      },
      {
        label: "Activision: Skylanders SuperChargers figure FAQ",
        href: "https://support.activision.com/skylanders-superchargers/articles/skylanders-superchargers-toy-issues-faq",
      },
      trapTeamManualSource,
    ],
  },
  speed: {
    summary: "How quickly a Skylander moves around a level.",
    explanation:
      "Speed describes movement speed. It affects how quickly a Skylander travels and repositions, not how much damage an attack deals.",
    facts: [
      "A higher Speed stat means faster movement.",
      "Different Skylanders have different movement speeds, so the same stat score may not feel identical on every character.",
      "The listed stat is a rating; it does not translate directly into a fixed number of units per second.",
    ],
    sources: [consoleStatsSource, trapTeamStatsSource],
  },
  armor: {
    summary: "Can deflect hits or reduce damage, depending on the game.",
    explanation:
      "Armor works differently across these games. Spyro's Adventure, Giants, and Trap Team use a chance to deflect an entire hit. Swap Force uses Armor to reduce damage taken.",
    facts: [
      "In Spyro's Adventure and Giants, the estimate is about 3 Armor points per 1 percentage point of block chance.",
      "In Trap Team, the guide estimates about 6 Armor points per 1 percentage point of deflect chance.",
      "These are guide estimates for chance-based deflection; they do not describe Swap Force's damage-reduction system.",
    ],
    sources: [
      consoleStatsSource,
      {
        label: "GameFAQs: Trap Team stats (Armor mechanics by game)",
        href: "https://gamefaqs.gamespot.com/ps3/789629-skylanders-trap-team/faqs/73346",
      },
      trapTeamStatsSource,
    ],
  },
  crit: {
    summary: "Raises the chance for an attack to deal bonus damage.",
    explanation:
      "A Critical Hit is a stronger-than-normal hit. In these console games, a critical hit deals 50% more damage than that attack normally would.",
    facts: [
      "About 5 Critical Hit points add 1 percentage point to the chance of landing a critical hit.",
      "The point-to-chance conversion is a rule of thumb based on gameplay measurements.",
      "Critical Hit changes the chance of a stronger hit, not the damage of every attack.",
    ],
    sources: [consoleStatsSource, trapTeamStatsSource],
  },
  elemental: {
    summary: "Adds bonus damage in a matching Elemental Zone.",
    explanation:
      "Elemental Power increases the bonus damage a Skylander deals in a zone that matches its element. It is separate from Elemental Gates, which control access to areas.",
    facts: [
      "Each Elemental Power point adds 1% to the matching-zone damage bonus.",
      "Spyro's Adventure also applies the bonus against Skylanders of an element your Skylander is strong against; later games focus this bonus on matching Elemental Zones.",
      "Trap Team also raises Elemental Power as you add Skylanders of the same element to your collection.",
    ],
    sources: [consoleStatsSource, trapTeamStatsSource],
  },
};
