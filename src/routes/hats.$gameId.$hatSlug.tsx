import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { StatIcon } from "@/components/StatIcon";
import { HatScorePanel } from "@/components/HatScorePanel";
import { GAMES, STAT_LABEL, type Stat } from "@/lib/hats";
import { assetUrl } from "@/lib/assets";
import type { HatDifficulty } from "@/lib/hatScoring";
import { recordHatView } from "@/lib/hatViews";
import { capitalizeLongWords } from "@/lib/headingText";

function hatSlug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function normalizeHatName(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function hatNameAliases(name: string) {
  const aliases = [normalizeHatName(name)];
  const parentheticalName = name.match(/\(([^)]+)\)/)?.[1];
  if (parentheticalName) aliases.push(normalizeHatName(parentheticalName));
  const nameWithoutParentheses = name.replace(/\s*\([^)]+\)/g, "").trim();
  if (nameWithoutParentheses) aliases.push(normalizeHatName(nameWithoutParentheses));
  return new Set(aliases);
}

// Location tables: darkSpyro's console hat guides for SSA, Giants, Swap Force, and Trap Team.
const HAT_LOCATIONS = Object.fromEntries(
  [
    // Spyro's Adventure console locations.
    "ssa|Combat Hat|Battlefield", "ssa|Napoleon Hat|Leviathan Lagoon", "ssa|Spy Gear|Troll Warehouse",
    "ssa|Miner Hat|Molekin Mine", "ssa|General's Hat|Goo Factory", "ssa|Pirate Hat|Pirate Seas",
    "ssa|Propeller Cap|Sky Schooner Docks", "ssa|Coonskin Cap|Falling Forest", "ssa|Straw Hat|PS3 exclusive",
    "ssa|Fancy Hat|Stormy Stronghold", "ssa|Top Hat|Stonetown", "ssa|Viking Helmet|Shattered Island",
    "ssa|Spiked Hat|Goo Factory", "ssa|Anvil Hat|Shattered Island", "ssa|Beret|Crawling Catacombs",
    "ssa|Birthday Hat|Perilous Pastures", "ssa|Bone Head|Cadaverous Crypt", "ssa|Bowler Hat|PC exclusive",
    "ssa|Wabbit Ears|Lair of Kaos", "ssa|Tropical Turban|Dark Water Cove", "ssa|Chef Hat|Darklight Crypt",
    "ssa|Cowboy Hat|Perilous Pastures", "ssa|Rocker Hair|Creepy Citadel", "ssa|Royal Crown|Dragon's Peak",
    "ssa|Lil Devil|Lava Lakes Railway", "ssa|Eye Hat|Crystal Eye Castle", "ssa|Fez|Stormy Stronghold",
    "ssa|Crown of Light|Cadaverous Crypt", "ssa|Jester Hat|Sky Schooner Docks", "ssa|Winged Hat|Dragon's Peak",
    "ssa|Moose Hat|Treetop Terrace", "ssa|Plunger Head|Oilspill Island", "ssa|Pan Hat|Shattered Island",
    "ssa|Rocket Hat|Troll Warehouse", "ssa|Santa Hat|Empire of Ice", "ssa|Tiki Hat|Dark Water Cove",
    "ssa|Trojan Helmet|Crystal Eye Castle", "ssa|Unicorn Hat|Quicksilver Vault", "ssa|Wizard Hat|Arkeyan Armory",
    "ssa|Pumpkin Hat|Darklight Crypt", "ssa|Pirate Doo Rag|Pirate Seas", "ssa|Cossack Hat|Empire of Ice",
    "ssa|Flower Hat|Xbox 360 exclusive", "ssa|Balloon Hat|3DS exclusive", "ssa|Happy Birthday!|Wii exclusive",
    // Giants console locations.
    "giants|Combat Hat|Drill-X's Big Rig (Auric)", "giants|Napoleon Hat|Lost City of Arkus (Auric)",
    "giants|Spy Gear|Secret Vault of Secrets (Auric)", "giants|Miner Hat|Dread-Yacht (Hatterson)",
    "giants|General's Hat|Aerial Attack (Auric)", "giants|Pirate Hat|Pirate Seas", "giants|Propeller Cap|Glacier Gully (Auric)",
    "giants|Coonskin Cap|Dread-Yacht (Hatterson)", "giants|Straw Hat|Dread-Yacht (Hatterson)",
    "giants|Fancy Hat|Rumbletown (Auric)", "giants|Top Hat|Glacier Gully (Auric)",
    "giants|Viking Helmet|Cutthroat Carnival (Auric)", "giants|Spiked Hat|Aerial Attack (Auric)",
    "giants|Anvil Hat|Autogyro Adventure (Auric)", "giants|Beret|Drill-X's Big Rig (Auric)",
    "giants|Birthday Hat|Rumbletown (Auric)", "giants|Bone Head|Dread-Yacht (Hatterson)",
    "giants|Bowler Hat|Dread-Yacht (Auric)", "giants|Wabbit Ears|Lost City of Arkus (Auric)",
    "giants|Tropical Turban|Secret Vault of Secrets (Auric)", "giants|Chef Hat|Darklight Crypt",
    "giants|Cowboy Hat|Junkyard Isles (Auric)", "giants|Rocker Hair|Wilikin Village (Auric)",
    "giants|Royal Crown|Dragon's Peak", "giants|Lil Devil|Dread-Yacht (Hatterson)", "giants|Eye Hat|Wilikin Village (Auric)",
    "giants|Fez|Cutthroat Carnival (Auric)", "giants|Crown of Light|The Oracle (Auric)",
    "giants|Jester Hat|Dread-Yacht (Hatterson)", "giants|Winged Hat|Dragon's Peak", "giants|Moose Hat|Troll Home Security (Auric)",
    "giants|Plunger Head|Junkyard Isles (Auric)", "giants|Pan Hat|Dread-Yacht (Hatterson)",
    "giants|Rocket Hat|Molekin Mountain (Auric)", "giants|Santa Hat|Empire of Ice", "giants|Tiki Hat|The Oracle (Auric)",
    "giants|Trojan Helmet|Troll Home Security (Auric)", "giants|Unicorn Hat|Bringing Order to Kaos (Auric)",
    "giants|Wizard Hat|Bringing Order to Kaos (Auric)", "giants|Pumpkin Hat|Darklight Crypt",
    "giants|Pirate Doo Rag|Pirate Seas", "giants|Cossack Hat|Empire of Ice", "giants|Flower Hat|Dread-Yacht (Hatterson)",
    "giants|Balloon Hat|Dread-Yacht (Auric)", "giants|Happy Birthday!|Dread-Yacht (Auric)",
    "giants|Vintage Baseball Cap|Dread-Yacht (Hatterson)", "giants|Bowling Pin Hat|The Oracle",
    "giants|Officer Cap|Secret Vault of Secrets", "giants|Firefighter Helmet|Glacier Gully",
    "giants|Graduation Hat|Kaos' Kastle", "giants|Lampshade Hat|Cutthroat Carnival", "giants|Mariachi Hat|Cutthroat Carnival",
    "giants|Paper Fast Food Hat|Time of the Giants", "giants|Pilgrim Hat|Rumbletown", "giants|Police Siren Hat|Junkyard Isles",
    "giants|Purple Fedora|Glacier Gully", "giants|Archer Hat|Secret Vault of Secrets", "giants|Safari Hat|Drill-X's Big Rig",
    "giants|Sailor Hat|Aerial Attack", "giants|Dancer Hat|Kaos' Kastle (Auric)", "giants|Traffic Cone Hat|Drill-X's Big Rig",
    "giants|Turban|Time of the Giants", "giants|Battle Helmet|Molekin Mountain", "giants|Bottle Cap Hat|Autogyro Adventure",
    "giants|Carrot Hat|Rumbletown", "giants|Elf Hat|Rumbletown (Auric)", "giants|Fishing Hat|Wilikin Village",
    "giants|Future Hat|Autogyro Adventure", "giants|Nefertiti Hat|Aerial Attack", "giants|Pants Hat|Troll Home Security",
    "giants|Princess Hat|Kaos' Kastle",
    // Swap Force locations. Tuk hats are bought in Woodburrow.
    "swap|Anvil Hat|Woodburrow (Tuk)", "swap|Archer Hat|Woodburrow (Tuk)", "swap|Asteroid Hat|Kaos' Fortress (Water Gate)",
    "swap|Atom Hat|Woodburrow (Tuk)", "swap|Aviator's Cap|Sheep Wreck Islands (Sneak zone)", "swap|Awesome Hat|Woodburrow (Tuk, Portal Master Rank 48)",
    "swap|Bacon Bandana|Woodburrow (Tuk, Portal Master Rank 30)", "swap|Balloon Hat|Woodburrow (Tuk)",
    "swap|Baseball Cap (Vintage)|Woodburrow (Tuk, Portal Master Rank 38)", "swap|Battle Helmet|Woodburrow (Tuk, Portal Master Rank 24)",
    "swap|Beacon Hat|Frostfest Mountains (Air zone)", "swap|Beanie Cap|Tower of Time (Life/Water zone)",
    "swap|Bearskin Cap|Boney Islands (Rocket zone)", "swap|Beret|Woodburrow (Tuk)", "swap|Birthday Hat|Woodburrow (Tuk)",
    "swap|Biter Hat|Woodburrow (Tuk)", "swap|Boater Hat|Mudwater Hollow (Rocket zone)", "swap|Bone Head|Woodburrow (Tuk)",
    "swap|Boonie Hat|Rampant Ruins (Earth zone)", "swap|Bottle Cap Hat|Woodburrow (Tuk)", "swap|Bowler Hat|Woodburrow (Tuk)",
    "swap|Bowling Pin Hat|Woodburrow (Tuk)", "swap|Bronze Top Hat|Woodburrow (Tuk)", "swap|Cactus Hat|Woodburrow (Tuk)",
    "swap|Caesar Hat|Woodburrow (Tuk)", "swap|Capuchon|Motleyville (Spin zone)", "swap|Card Shark Hat|Woodburrow (Tuk)",
    "swap|Carrot Hat|Woodburrow (Tuk)", "swap|Chef Hat|Woodburrow (Tuk)", "swap|Clockwork Hat|Woodburrow (Tuk)",
    "swap|Combat Hat|Woodburrow (Tuk)", "swap|Coonskin Cap|Woodburrow (Tuk)", "swap|Cossack Hat|Woodburrow (Tuk)",
    "swap|Cowboy Hat|Woodburrow (Tuk)", "swap|Creepy Helm|Sheep Wreck Islands (Undead/Fire zone)",
    "swap|Crown of Flames|Woodburrow (Tuk)", "swap|Crown of Frost|Winter Keep (Speed zone)", "swap|Crown of Light|Woodburrow (Tuk)",
    "swap|Crystal Hat|Woodburrow (Tuk)", "swap|Dancer Hat|Woodburrow (Tuk)", "swap|Dangling Carrot Hat|Woodburrow (Tuk)",
    "swap|Deely Boppers|Woodburrow (Tuk)", "swap|Elephant Hat|Woodburrow (Tuk)", "swap|Elf Hat|Woodburrow (Tuk)",
    "swap|Eye Hat|Woodburrow (Tuk)", "swap|Eyefro|Woodburrow (Tuk)", "swap|Fancy Hat|Woodburrow (Tuk)",
    "swap|Fancy Ribbon|Woodburrow (Tuk)", "swap|Paper Fast Food Hat|Woodburrow (Tuk)", "swap|Fast Food Hat|Woodburrow (Tuk)",
    "swap|Fez|Woodburrow (Tuk)", "swap|Firefighter Helmet|Woodburrow (Tuk)", "swap|Fishbone Hat|Boney Islands (Magic zone)",
    "swap|Fishing Hat|Woodburrow (Tuk)", "swap|Flower Fairy Hat|Woodburrow (Tuk)", "swap|Flower Garland|Fantasm Forest (Tech zone)",
    "swap|Flower Hat|Woodburrow (Tuk)", "swap|Four Winds Hat|Frostfest Mountains (Dig zone)", "swap|Funnel Hat|Woodburrow (Tuk)",
    "swap|Future Hat|Woodburrow (Tuk)", "swap|Gaucho Hat|Iron Jaw Gulch (Air/Tech zone)", "swap|General's Hat|Woodburrow (Tuk)",
    "swap|Glittering Tiara|Cascade Glade (Undead zone)", "swap|Gloop Hat|Woodburrow (Tuk)", "swap|Gold Top Hat|Woodburrow (Tuk)",
    "swap|Graduation Hat|Woodburrow (Tuk)", "swap|Great Helm|Woodburrow (Tuk)", "swap|Greeble Hat|Mount Cloudbreak (Rocket zone)",
    "swap|Happy Birthday!|Woodburrow (Tuk)", "swap|Jester Hat|Woodburrow (Tuk)", "swap|Jolly Hat|Jolly Bumble Blast", "swap|Kickoff Hat|Kickoff Countdown",
    "swap|Knight Helm|Woodburrow (Tuk)", "swap|Kufi Hat|Woodburrow (Tuk)", "swap|Lampshade Hat|Woodburrow (Tuk)",
    "swap|Leprechaun Hat|Tower of Time (Tech zone)", "swap|Life Preserver Hat|Mount Cloudbreak (Dig zone)",
    "swap|Lil Devil|Woodburrow (Tuk)", "swap|Lilypad Hat|Woodburrow (Tuk)", "swap|Mariachi Hat|Woodburrow (Tuk)",
    "swap|Miner Hat|Woodburrow (Tuk)", "swap|Moose Hat|Woodburrow (Tuk)", "swap|Napoleon Hat|Woodburrow (Tuk)",
    "swap|Nefertiti Hat|Woodburrow (Tuk)", "swap|Obsidian Helm|Woodburrow (Tuk)", "swap|Officer Cap|Woodburrow (Tuk)",
    "swap|The Outsider|Cascade Glade (Bounce zone)", "swap|Pan Hat|Woodburrow (Tuk)", "swap|Pants Hat|Woodburrow (Tuk)",
    "swap|Peacock Hat|Twisty Tunnels (Water zone)", "swap|Pilgrim Hat|Woodburrow (Tuk)", "swap|Pirate Doo Rag|Woodburrow (Tuk)",
    "swap|Pirate Hat|Woodburrow (Tuk)", "swap|Plunger Head|Woodburrow (Tuk)", "swap|Police Siren Hat|Woodburrow (Tuk)",
    "swap|Princess Hat|Woodburrow (Tuk)", "swap|Propeller Cap|Woodburrow (Tuk)", "swap|Puma Hat|Woodburrow (Gate)",
    "swap|Pumpkin Hat|Woodburrow (Tuk)", "swap|Purple Fedora|Woodburrow (Tuk)", "swap|Rain Hat|Cascade Glade (Sneak zone)",
    "swap|Rasta Hat|Woodburrow (Tuk)", "swap|Rocker Hair|Woodburrow (Tuk)", "swap|Rocket Hat|Woodburrow (Tuk)",
    "swap|Roundlet|Motleyville (Fire zone)", "swap|Royal Crown|Woodburrow (Tuk)", "swap|Runic Headband|Woodburrow (Tuk)",
    "swap|Safari Hat|Woodburrow (Tuk)", "swap|Sailor Hat|Woodburrow (Tuk)", "swap|Santa Hat|Woodburrow (Tuk)",
    "swap|Sawblade Hat|Rampant Ruins (Bounce zone)", "swap|Scrumshanks Hat|Woodburrow (Tuk)", "swap|Shark Hat|Woodburrow (Tuk)",
    "swap|Showtime Hat|Woodburrow (Tuk)", "swap|Silver Top Hat|Woodburrow (Tuk)", "swap|Ski Cap|Winter Keep (Air/Life zone)",
    "swap|Skullhelm|Woodburrow (Tuk)", "swap|Sombrero|Woodburrow (Tuk)", "swap|Space Helmet|Woodburrow (Tuk)",
    "swap|Spiked Hat|Woodburrow (Tuk)", "swap|Springtime Hat|Springtime Trigger Happy", "swap|Spy Gear|Woodburrow (Tuk)",
    "swap|Stone Hat|Mudwater Hollow (Spin zone)", "swap|Stovepipe Hat|Mount Cloudbreak (Life zone)", "swap|Straw Hat|Woodburrow (Tuk)",
    "swap|Teeth Top Hat|Woodburrow (Tuk)", "swap|Tiger Skin Cap|Woodburrow (Tuk)", "swap|Tiki Hat|Woodburrow (Tuk)",
    "swap|Top Hat|Woodburrow (Tuk)", "swap|Toy Soldier Hat|Woodburrow (Tuk)", "swap|Traffic Cone Hat|Woodburrow (Tuk)",
    "swap|Tree Branch|Sheep Wreck Islands (Undead zone)", "swap|Tricorn Hat|Twisty Tunnels (Bounce zone)", "swap|Trojan Helmet|Woodburrow (Tuk)",
    "swap|Tropical Turban|Woodburrow (Tuk)", "swap|Trucker Hat|Woodburrow (Tuk)", "swap|Turban|Woodburrow (Tuk)",
    "swap|Turkey Hat|Woodburrow (Pool zone)", "swap|UFO Hat|Preorder card", "swap|Umbrella Hat|Woodburrow (Tuk)",
    "swap|Unicorn Hat|Woodburrow (Tuk)", "swap|Viking Helmet|Woodburrow (Tuk)", "swap|Volcano Hat|Nightmare Mode story completion",
    "swap|Wabbit Ears|Woodburrow (Tuk)", "swap|Whirlwind Diadem|Woodburrow (Tuk)", "swap|Winged Hat|Woodburrow (Tuk)",
    "swap|Wizard Hat|Woodburrow (Tuk)", "swap|Zombeanie|Iron Jaw Gulch (Teleport zone)",
    // Trap Team new hats are found in the listed chapters, arenas, or rewards.
    "trap|Storm Hat|Auric, Chapter 2", "trap|Turtle Hat|Chapter 1 (Water gate)", "trap|Melon Hat|Chapter 1 (Life gate)",
    "trap|Bucket Hat|Chapter 1 (Tech gate)", "trap|Weather Vane Hat|Auric, Chapter 13", "trap|Sleuth Hat|Chapter 2 (Earth gate)",
    "trap|Hedgehog Hat|Chapter 2 (Life gate)", "trap|Skipper Hat|Chapter 2 (Dark gate)", "trap|Paperboy Hat|Chapter 3 (Bruiser Cruiser)",
    "trap|Horns Be With You Hat|Chapter 3 (Magic gate)", "trap|Hunting Hat|Chapter 3 (Undead gate)", "trap|Eggshell Hat|Phoenix Nest arena",
    "trap|Parrot Nest|Chapter 4 (Buzzer Beak)", "trap|Ceiling Fan Hat|Chapter 4 (Air gate)", "trap|Daisy Crown|Chapter 4 (Water gate)",
    "trap|Juicer Hat|Chapter 5 (Light gate)", "trap|Colander Hat|Chapter 5 (Fire gate)", "trap|Scooter Hat|Chapter 5 (Air gate)",
    "trap|Steampunk Hat|Chapter 6 (Brawlrus)", "trap|Imperial Hat|Chapter 6 (Earth gate)", "trap|Metal Fin Hat|Chapter 6 (Undead gate)",
    "trap|Shadow Ghost Hat|Chapter 7 (Dark gate)", "trap|Night Cap|Dreamquake arena", "trap|Clown Classic Hat|Chapter 7 (Fisticuffs)",
    "trap|Dragon Skull|Chapter 7 (Undead gate)", "trap|Synchronized Swimming Cap|Chapter 8 (Water gate)", "trap|Old-Time Movie Hat|Chapter 8 (Tech gate)",
    "trap|Rugby Hat|Chapter 8 (Magic gate)", "trap|Garrison Hat|Chapter 9 (Bomb Shell)", "trap|Mountie Hat|Chapter 9 (Life gate)",
    "trap|Volcano Island Hat|Chapter 9 (Fire gate)", "trap|Rubber Glove Hat|Chapter 10 (Pain-Yatta)", "trap|Candle Hat|Drain of Sorrows arena",
    "trap|Trash Lid|Chapter 10 (Fire gate)", "trap|Shower Cap|Chapter 10 (Water gate)", "trap|Clown Bowler Hat|Chapter 11 (Undead gate)",
    "trap|Lil' Elf Hat|Chapter 11 (Magic gate)", "trap|Bobby|Chapter 12 (Dr. Krankcase)", "trap|Alarm Clock Hat|Chapter 12 (Earth gate)",
    "trap|Kokoshnik|Chapter 13 (Light gate)", "trap|Extreme Viking Hat|Chapter 13 (Fire gate)", "trap|Tin Foil Hat|Chapter 13 (Wolfgang)",
    "trap|Kepi Hat|Chapter 14 (Krankenstein)", "trap|Nurse Hat|Chapter 14 (Bone Chompy)", "trap|Cubano Hat|Chapter 14 (Tech gate)",
    "trap|Planet Hat|Exhaust Junction arena", "trap|Monday Hat|Chapter 14 (Earth gate)", "trap|William Tell Hat|Chapter 15 (Life gate)",
    "trap|Radar Hat|Chapter 15 (Water gate)", "trap|Pyramid Hat|Quicksand Coliseum arena", "trap|Desert Crown|Chapter 16 (Earth gate)",
    "trap|Batter Up Hat|Chapter 16 (Air gate)", "trap|Beetle Hat|Chapter 17 (Bad Juju)", "trap|Classic Pot Hat|Chapter 17 (Air gate)",
    "trap|Crazy Light Bulb Hat|Chapter 17 (Magic gate)", "trap|Brain Hat|Chapter 18 (Dark gate)", "trap|Brainiac Hat|Chapter 18 (Tech gate)",
    "trap|Wizard Hat|Brock's Rumble Clubhouse arena", "trap|Candy Cane Hat|Kaos Doom Challenge", "trap|Bronze Arkeyan Helm|Final boss, Easy",
    "trap|Silver Arkeyan Helm|Final boss, Medium", "trap|Gold Arkeyan Helm|Final boss, Hard", "trap|Rainbow Hat|Final boss, Nightmare",
    "trap|Bellhop Hat|Auric, Chapter 2", "trap|Flight Attendant Hat|Auric, Chapter 2", "trap|Miniature Skylands Hat|Auric, Chapter 7",
    "trap|Pork Pie Hat|Auric, Chapter 7", "trap|Rude Boy Hat|Auric, Chapter 7", "trap|Palm Hat|Auric, Chapter 7",
    "trap|Croissant Hat|Auric, Chapter 13", "trap|Tribal Hat|Auric, Chapter 13", "trap|Sherpa Hat|Auric, Chapter 13",
    "trap|Toucan Hat|Auric, Chapter 13", "trap|Molekin Mountain Hat|Auric, Chapter 15", "trap|Wooden Hat|Portal Master Rank 5",
    "trap|Raver Hat|Portal Master Rank 10", "trap|Shire Hat|Portal Master Rank 14", "trap|Core of Light Hat|Portal Master Rank 18",
    "trap|Medieval Bard Hat|Portal Master Rank 22", "trap|Mongol Hat|Portal Master Rank 25", "trap|Model Home Hat|Portal Master Rank 30",
    "trap|Octavius Cloptimus Hat|Portal Master Rank 34", "trap|Sheepwrecked Hat|Portal Master Rank 37", "trap|Ice Cream Hat|Portal Master Rank 40",
    "trap|Cornucopia Hat|Chapter 22 (Life gate)", "trap|Carnival Hat|Chapter 22", "trap|Gondolier Hat|Chapter 22 (Water gate)",
    "trap|Cycling Hat|Chapter 21 (Trolling Thunder)", "trap|Coconut Hat|Chapter 21 (Lob Goblin)", "trap|Medic Hat|Chapter 21 (Magic gate)",
    "trap|Outback Hat|Chapter 21 (Tech gate)", "trap|Dark Helm|Chapter 20 (Dark gate)", "trap|Lighthouse Beacon Hat|Chapter 20 (Luminous)",
    "trap|Light Bulb Hat|Chapter 20 (Earth gate)", "trap|Firefly Jar|Chapter 19 (Light gate)", "trap|Bat Hat|Chapter 19 (Nightshade)",
    "trap|Eye of Kaos Hat|Chapter 19 (Magic gate)",
  ].map((row) => {
    const [gameId, name, location] = row.split("|");
    return [`${gameId}|${name}`, location];
  }),
);

export const Route = createFileRoute("/hats/$gameId/$hatSlug")({
  validateSearch: (search: Record<string, unknown>) => {
    const rawUsage = search.elementalUsage;
    const usage = typeof rawUsage === "number" ? rawUsage : typeof rawUsage === "string" ? Number(rawUsage) : Number.NaN;
    const scoreGameId = typeof search.scoreGameId === "string" && GAMES.some((game) => game.id === search.scoreGameId)
      ? search.scoreGameId
      : undefined;
    const difficulty = ["default", "easy", "medium", "hard", "nightmare"].includes(String(search.difficulty))
      ? search.difficulty as HatDifficulty
      : undefined;
    return {
      scoreGameId,
      difficulty,
      elementalUsage: Number.isFinite(usage) ? usage : undefined,
      returnToHome: search.returnToHome === true,
    };
  },
  head: ({ params }) => {
    const game = GAMES.find((entry) => entry.id === params.gameId);
    const hat = game?.hats.find((entry) => hatSlug(entry.name) === params.hatSlug);
    return {
      meta: [
        { title: hat && game ? `${hat.name} (${game.title}) | Skylanders Stats & Hats` : "Hat details | Skylanders Stats & Hats" },
        { name: "description", content: hat && game ? `${hat.name} bonuses in ${game.title}.` : "Skylanders hat details." },
      ],
    };
  },
  component: HatDetail,
});

function HatDetail() {
  const { gameId, hatSlug: selectedHatSlug } = Route.useParams();
  const { scoreGameId, difficulty, elementalUsage, returnToHome } = Route.useSearch();
  const game = GAMES.find((entry) => entry.id === gameId);
  const hat = game?.hats.find((entry) => hatSlug(entry.name) === selectedHatSlug);
  useEffect(() => {
    if (game && hat) recordHatView(game.id, hat.name);
  }, [game, hat]);

  if (!game || !hat) {
    return (
      <div className="sky-bg flex min-h-screen items-center justify-center px-4">
        <div className="skystone-card stats-card flex flex-col items-center gap-4 p-8 text-center">
          <p className="ui-text text-2xl">That hat page could not be found.</p>
          <Link to="/" className="site-button ui-text inline-flex items-center justify-center rounded-lg px-5 text-lg"><span>Back</span></Link>
        </div>
      </div>
    );
  }

  const selectedHatAliases = hatNameAliases(hat.name);
  const hatVersions = GAMES.flatMap((versionGame) => {
    const versionHat = versionGame.id === game.id
      ? hat
      : versionGame.hats.find((entry) => [...hatNameAliases(entry.name)].some((alias) => selectedHatAliases.has(alias)));
    return versionHat ? [{ game: versionGame, hat: versionHat }] : [];
  });
  const bonusGroups = hatVersions.reduce<Array<{ games: string[]; stats: Partial<Record<Stat, number>> }>>((groups, version) => {
    const signature = Object.entries(version.hat.stats).sort(([a], [b]) => a.localeCompare(b)).map(([stat, value]) => `${stat}:${value}`).join("|");
    const existingGroup = groups.find((group) => {
      const groupSignature = Object.entries(group.stats).sort(([a], [b]) => a.localeCompare(b)).map(([stat, value]) => `${stat}:${value}`).join("|");
      return groupSignature === signature;
    });
    if (existingGroup) existingGroup.games.push(version.game.title);
    else groups.push({ games: [version.game.title], stats: version.hat.stats });
    return groups;
  }, []);
  const bonusesChange = bonusGroups.length > 1;
  const originalGame = hat.origin === "new" ? game : hatVersions[0]?.game ?? game;
  const hatLocations = hatVersions.flatMap(({ game: versionGame, hat: versionHat }) => {
    const location = versionHat.location ?? HAT_LOCATIONS[`${versionGame.id}|${versionHat.name}`]
      ?? (versionGame.id === "trap" && versionHat.origin === "returning"
        ? "Import on the Traptanium Portal; Hatterson sells some legacy hats"
        : undefined);
    return location ? [{ game: versionGame.title, location }] : [];
  });

  return (
    <div className="sky-bg min-h-screen pb-16">
      <div className="mx-auto max-w-5xl px-4 pt-4">
        <main className="detail-page-content mt-5 space-y-5">
          <article className="skystone-card stats-card items-start hat-detail-card">
            <span className="slot-icon">
              {hat.image ? (
                <img src={assetUrl(hat.image)} alt={hat.name} className="h-20 w-20 object-contain" />
              ) : (
                <span aria-label={`${hat.name} image unavailable`} className="ui-text skystone-art-missing flex h-20 w-20 items-center justify-center text-3xl">?</span>
              )}
            </span>
            <div className="hat-detail-content">
              <header className="hat-detail-heading">
                <p className="ui-text text-sm">{originalGame.title}</p>
                <h1 className="ui-text text-3xl">{capitalizeLongWords(hat.name)}</h1>
              </header>

              <div className="hat-detail-grid">
                <section className="hat-detail-section" aria-labelledby="hat-locations-heading">
                  <h2 id="hat-locations-heading" className="ui-text text-xl">Where to Find it</h2>
                  {hatLocations.length > 0 ? (
                    <ul className="hat-location-list ui-text">
                      {hatLocations.map(({ game: locationGame, location }) => (
                        <li key={`${locationGame}|${location}`}><span className="text-gold">{locationGame}:</span> {location}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="ui-text mt-2 text-base">The exact map location is not recorded yet.</p>
                  )}
                </section>

                <section className="hat-detail-section" aria-labelledby="hat-bonuses-heading">
                  <h2 id="hat-bonuses-heading" className="ui-text text-xl">Bonuses by Game</h2>
                  <div className="hat-bonus-groups">
                    {bonusGroups.map(({ games: versionGameTitles, stats }) => {
                      const statEntries = Object.entries(stats) as [Stat, number][];
                      return (
                        <div key={versionGameTitles.join("-")} className="hat-bonus-group ui-text">
                          <p className="hat-bonus-games">{versionGameTitles.join(", ")}</p>
                          {statEntries.length === 0 ? (
                            <p className="ui-text text-sm">No stat bonus recorded.</p>
                          ) : (
                            <ul className="hat-bonus-stats">
                              {statEntries.map(([stat, value]) => (
                                <li key={stat} className="flex items-center gap-2">
                                  <span className="stat-chip"><StatIcon stat={stat} className="h-5 w-5" /></span>
                                  <span><span className="text-gold">+{value}</span> {STAT_LABEL[stat]}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            </div>
          </article>

          <HatScorePanel key={normalizeHatName(hat.name)} hatName={hat.name} initialGameId={scoreGameId} initialDifficulty={difficulty} initialElementalUsage={elementalUsage} />

          <div className="flex justify-center">
            {returnToHome
              ? <Link to="/" className="site-button ui-text inline-flex items-center justify-center rounded-lg px-5 text-lg"><span>Back</span></Link>
              : <Link to="/guide" search={{ game: game.id }} className="site-button ui-text inline-flex items-center justify-center rounded-lg px-5 text-lg"><span>Back</span></Link>}
          </div>
        </main>
      </div>
    </div>
  );
}
