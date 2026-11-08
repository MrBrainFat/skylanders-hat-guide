export type Stat = "health" | "speed" | "armor" | "crit" | "elemental";
export type Hat = { name: string; image: string | null; stats: Partial<Record<Stat, number>> };
export type Game = { id: string; title: string; year: number; cover: string; hats: Hat[] };

export const STAT_LABEL: Record<Stat, string> = {
  health: "Max Health",
  speed: "Speed",
  armor: "Armor",
  crit: "Critical Hit",
  elemental: "Elemental Power",
};

export const HAT_BOX =
  "https://static.wikia.nocookie.net/skylanders/images/4/40/Hat_Box.png/revision/latest/scale-to-width-down/120?cb=20240910060701";

// Hat names, console stat bonuses and images sourced from the Skylanders fan wiki.
export const GAMES: Game[] = [
 {
  "id": "ssa",
  "title": "Spyro's Adventure",
  "year": 2011,
  "cover": "https://static.wikia.nocookie.net/skylanders/images/b/b5/Skylanders_SA_Art.png/revision/latest/scale-to-width-down/300?cb=20160125022836",
  "hats": [
   {
    "name": "Anvil Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/d/d6/Anvil_Hat.jpeg/revision/latest/scale-to-width-down/120?cb=20231103162808",
    "stats": {
     "armor": 5
    }
   },
   {
    "name": "Balloon Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/8/88/Balloon_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023101",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Beret",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/43/Beret.png/revision/latest/scale-to-width-down/120?cb=20250330225603",
    "stats": {
     "crit": 15
    }
   },
   {
    "name": "Birthday Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/46/Birthday-Hat.jpeg/revision/latest/scale-to-width-down/120?cb=20231105182157",
    "stats": {
     "speed": 1,
     "crit": 2
    }
   },
   {
    "name": "Bone Head",
    "image": "https://static.wikia.nocookie.net/skylanders/images/b/b6/Bone_Head.png/revision/latest/scale-to-width-down/120?cb=20250403220900",
    "stats": {
     "speed": 3,
     "elemental": 7
    }
   },
   {
    "name": "Bowler Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/8/83/Bowler_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023133",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Chef Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/6/69/ChefHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260914215837",
    "stats": {
     "crit": 10,
     "elemental": 10
    }
   },
   {
    "name": "Combat Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/d/d7/Combat_Hat.png/revision/latest/scale-to-width-down/120?cb=20241117235400",
    "stats": {
     "elemental": 15
    }
   },
   {
    "name": "Coonskin Cap",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/4a/Coonskin_Cap.png/revision/latest/scale-to-width-down/120?cb=20240709181210",
    "stats": {
     "crit": 10
    }
   },
   {
    "name": "Cossack Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/d/d2/CossackHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260915010537",
    "stats": {
     "elemental": 10
    }
   },
   {
    "name": "Cowboy Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/9/99/Cowboy_Hat.png/revision/latest/scale-to-width-down/120?cb=20231105182553",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Crown of Light",
    "image": "https://static.wikia.nocookie.net/skylanders/images/d/d6/Crown_of_Light.png/revision/latest/scale-to-width-down/120?cb=20250403220801",
    "stats": {
     "armor": 15
    }
   },
   {
    "name": "Eye Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/a/a4/Eye_Hat.png/revision/latest/scale-to-width-down/120?cb=20240124220006",
    "stats": {
     "crit": 5,
     "elemental": 5
    }
   },
   {
    "name": "Fancy Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/2/28/Fancy_Hat.png/revision/latest/scale-to-width-down/120?cb=20231105202522",
    "stats": {
     "speed": 1,
     "armor": 2
    }
   },
   {
    "name": "Fez",
    "image": "https://static.wikia.nocookie.net/skylanders/images/f/fc/Fez.png/revision/latest/scale-to-width-down/120?cb=20231105202142",
    "stats": {
     "elemental": 5
    }
   },
   {
    "name": "Flower Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/7/73/Flower_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023332",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "General's Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/41/General%27s_Hat.png/revision/latest/scale-to-width-down/120?cb=20240906202706",
    "stats": {
     "crit": 7,
     "elemental": 7
    }
   },
   {
    "name": "Happy Birthday!",
    "image": "https://static.wikia.nocookie.net/skylanders/images/2/29/Happy_Birthday%21_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023339",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Jester Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/9/9b/Jester_Hat.png/revision/latest/scale-to-width-down/120?cb=20231105200429",
    "stats": {
     "speed": 1,
     "elemental": 2
    }
   },
   {
    "name": "Lil Devil",
    "image": "https://static.wikia.nocookie.net/skylanders/images/d/de/Lil_Devil.png/revision/latest/scale-to-width-down/120?cb=20250423073734",
    "stats": {
     "speed": 9
    }
   },
   {
    "name": "Miner Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/1/1f/Miner_Hat.png/revision/latest/scale-to-width-down/120?cb=20250409071524",
    "stats": {
     "armor": 7,
     "elemental": 7
    }
   },
   {
    "name": "Moose Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/6/68/Moose_Hat.png/revision/latest/scale-to-width-down/120?cb=20240622212313",
    "stats": {
     "speed": 2,
     "armor": 5
    }
   },
   {
    "name": "Napoleon Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/43/Napoleon_Hat.png/revision/latest/scale-to-width-down/120?cb=20231224063142",
    "stats": {
     "armor": 5,
     "elemental": 5
    }
   },
   {
    "name": "Pan Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/4c/Pan_Hat.jpeg/revision/latest/scale-to-width-down/120?cb=20231103160416",
    "stats": {
     "armor": 2,
     "elemental": 2
    }
   },
   {
    "name": "Pirate Doo Rag",
    "image": "https://static.wikia.nocookie.net/skylanders/images/7/7d/PirateDooRagSSA.png/revision/latest/scale-to-width-down/120?cb=20260915011022",
    "stats": {
     "speed": 4
    }
   },
   {
    "name": "Pirate Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/c/c2/PirateHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260915010932",
    "stats": {
     "crit": 20
    }
   },
   {
    "name": "Plunger Head",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/44/Plunger_Head.png/revision/latest/scale-to-width-down/120?cb=20231116084057",
    "stats": {
     "crit": 2,
     "elemental": 2
    }
   },
   {
    "name": "Propeller Cap",
    "image": "https://static.wikia.nocookie.net/skylanders/images/8/83/Propeller_Cap.png/revision/latest/scale-to-width-down/120?cb=20231105200144",
    "stats": {
     "speed": 3
    }
   },
   {
    "name": "Pumpkin Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/a/af/PumpkinHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260914220027",
    "stats": {
     "armor": 10
    }
   },
   {
    "name": "Rocker Hair",
    "image": "https://static.wikia.nocookie.net/skylanders/images/3/3c/Rocker_Hair.png/revision/latest/scale-to-width-down/120?cb=20250406152347",
    "stats": {
     "crit": 7,
     "elemental": 3
    }
   },
   {
    "name": "Rocket Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/5/56/Rocket_Hat_%28Hat%29.png/revision/latest/scale-to-width-down/120?cb=20240821164556",
    "stats": {
     "speed": 6
    }
   },
   {
    "name": "Royal Crown",
    "image": "https://static.wikia.nocookie.net/skylanders/images/c/c8/RoyalCrownSSA.png/revision/latest/scale-to-width-down/120?cb=20260914214307",
    "stats": {
     "crit": 10
    }
   },
   {
    "name": "Santa Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/9/94/SantaHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260915010824",
    "stats": {
     "armor": 20
    }
   },
   {
    "name": "Spiked Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/b/b3/Spiked_Hat.png/revision/latest/scale-to-width-down/120?cb=20240906202733",
    "stats": {
     "armor": 7,
     "crit": 7
    }
   },
   {
    "name": "Spy Gear",
    "image": "https://static.wikia.nocookie.net/skylanders/images/c/c3/Spy_Gear.png/revision/latest/scale-to-width-down/120?cb=20240821164511",
    "stats": {
     "speed": 2,
     "crit": 5
    }
   },
   {
    "name": "Straw Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/d/d5/Straw_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023509",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Tiki Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/2/2a/Tiki_Hat.png/revision/latest/scale-to-width-down/120?cb=20231124055126",
    "stats": {
     "elemental": 10
    }
   },
   {
    "name": "Top Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/8/8d/Top_Hat.png/revision/latest/scale-to-width-down/120?cb=20240517221238",
    "stats": {
     "armor": 5,
     "crit": 5
    }
   },
   {
    "name": "Trojan Helmet",
    "image": "https://static.wikia.nocookie.net/skylanders/images/8/8d/Trojan_Helmet.png/revision/latest/scale-to-width-down/120?cb=20240124230405",
    "stats": {
     "armor": 10
    }
   },
   {
    "name": "Tropical Turban",
    "image": "https://static.wikia.nocookie.net/skylanders/images/f/fd/Tropical_Turban.png/revision/latest/scale-to-width-down/120?cb=20231124055619",
    "stats": {
     "speed": 2,
     "elemental": 5
    }
   },
   {
    "name": "Unicorn Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/7/7b/UnicornHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260914233832",
    "stats": {
     "armor": 12,
     "crit": 12
    }
   },
   {
    "name": "Viking Helmet",
    "image": "https://static.wikia.nocookie.net/skylanders/images/8/88/Viking_Helmet.jpeg/revision/latest/scale-to-width-down/120?cb=20231103153727",
    "stats": {
     "crit": 5
    }
   },
   {
    "name": "Wabbit Ears",
    "image": "https://static.wikia.nocookie.net/skylanders/images/7/71/WabbitEarsSSA.png/revision/latest/scale-to-width-down/120?cb=20260914234028",
    "stats": {
     "speed": 5,
     "armor": 12
    }
   },
   {
    "name": "Winged Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/f/fa/WingedHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260914214103",
    "stats": {
     "speed": 12
    }
   },
   {
    "name": "Wizard Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/e/e3/WizardHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260914213650",
    "stats": {
     "elemental": 25
    }
   }
  ]
 },
 {
  "id": "giants",
  "title": "Giants",
  "year": 2012,
  "cover": "https://static.wikia.nocookie.net/skylanders/images/3/38/Skylanders_G_Art.jpg/revision/latest/scale-to-width-down/300?cb=20160125022902",
  "hats": [
   {
    "name": "Anvil Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/d/d6/Anvil_Hat.jpeg/revision/latest/scale-to-width-down/120?cb=20231103162808",
    "stats": {
     "armor": 5
    }
   },
   {
    "name": "Archer Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/b/ba/Archer_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023054",
    "stats": {
     "crit": 10
    }
   },
   {
    "name": "Atom Hat",
    "image": null,
    "stats": {
     "crit": 25
    }
   },
   {
    "name": "Balloon Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/8/88/Balloon_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023101",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Battle Helmet",
    "image": null,
    "stats": {
     "armor": 7,
     "crit": 7
    }
   },
   {
    "name": "Beret",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/43/Beret.png/revision/latest/scale-to-width-down/120?cb=20250330225603",
    "stats": {
     "crit": 15
    }
   },
   {
    "name": "Birthday Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/46/Birthday-Hat.jpeg/revision/latest/scale-to-width-down/120?cb=20231105182157",
    "stats": {
     "speed": 1,
     "crit": 2
    }
   },
   {
    "name": "Biter Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/a/a5/Biter_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023127",
    "stats": {
     "crit": 5
    }
   },
   {
    "name": "Bone Head",
    "image": "https://static.wikia.nocookie.net/skylanders/images/b/b6/Bone_Head.png/revision/latest/scale-to-width-down/120?cb=20250403220900",
    "stats": {
     "speed": 3,
     "elemental": 7
    }
   },
   {
    "name": "Bottle Cap Hat",
    "image": null,
    "stats": {
     "armor": 15
    }
   },
   {
    "name": "Bowler Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/8/83/Bowler_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023133",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Bowling Pin Hat",
    "image": null,
    "stats": {
     "armor": 10,
     "crit": 10
    }
   },
   {
    "name": "Bronze Top Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/c/ce/Glob_Goblin_with_a_top_hat.jpg/revision/latest/scale-to-width-down/120?cb=20240815070200",
    "stats": {
     "speed": 2,
     "armor": 5,
     "crit": 5
    }
   },
   {
    "name": "Caesar Hat",
    "image": null,
    "stats": {
     "elemental": 20
    }
   },
   {
    "name": "Carrot Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/41/Carrot_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023140",
    "stats": {
     "armor": 15
    }
   },
   {
    "name": "Chef Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/6/69/ChefHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260914215837",
    "stats": {
     "crit": 10,
     "elemental": 10
    }
   },
   {
    "name": "Combat Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/d/d7/Combat_Hat.png/revision/latest/scale-to-width-down/120?cb=20241117235400",
    "stats": {
     "elemental": 15
    }
   },
   {
    "name": "Coonskin Cap",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/4a/Coonskin_Cap.png/revision/latest/scale-to-width-down/120?cb=20240709181210",
    "stats": {
     "crit": 10
    }
   },
   {
    "name": "Cossack Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/d/d2/CossackHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260915010537",
    "stats": {
     "elemental": 10
    }
   },
   {
    "name": "Cowboy Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/9/99/Cowboy_Hat.png/revision/latest/scale-to-width-down/120?cb=20231105182553",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Crown of Light",
    "image": "https://static.wikia.nocookie.net/skylanders/images/d/d6/Crown_of_Light.png/revision/latest/scale-to-width-down/120?cb=20250403220801",
    "stats": {
     "armor": 15
    }
   },
   {
    "name": "Dancer Hat",
    "image": null,
    "stats": {
     "speed": 6
    }
   },
   {
    "name": "Dangling Carrot Hat",
    "image": null,
    "stats": {
     "speed": 4,
     "elemental": 10
    }
   },
   {
    "name": "Elf Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/9/9a/Elf_Hat_%28Giants%29.png/revision/latest?cb=20210927023154",
    "stats": {
     "speed": 2,
     "elemental": 5
    }
   },
   {
    "name": "Eye Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/a/a4/Eye_Hat.png/revision/latest/scale-to-width-down/120?cb=20240124220006",
    "stats": {
     "crit": 5,
     "elemental": 5
    }
   },
   {
    "name": "Fancy Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/2/28/Fancy_Hat.png/revision/latest/scale-to-width-down/120?cb=20231105202522",
    "stats": {
     "speed": 1,
     "armor": 2
    }
   },
   {
    "name": "Fez",
    "image": "https://static.wikia.nocookie.net/skylanders/images/f/fc/Fez.png/revision/latest/scale-to-width-down/120?cb=20231105202142",
    "stats": {
     "elemental": 5
    }
   },
   {
    "name": "Firefighter Helmet",
    "image": "https://static.wikia.nocookie.net/skylanders/images/6/6a/Firefighter_Helmet_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023319",
    "stats": {
     "crit": 20
    }
   },
   {
    "name": "Fishing Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/4f/Fishing_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023325",
    "stats": {
     "armor": 5,
     "elemental": 5
    }
   },
   {
    "name": "Flower Fairy Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/3/39/Flower_Fairy_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210926200454",
    "stats": {
     "speed": 2
    }
   },
   {
    "name": "Flower Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/7/73/Flower_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023332",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Funnel Hat",
    "image": null,
    "stats": {
     "armor": 7,
     "elemental": 7
    }
   },
   {
    "name": "Future Hat",
    "image": null,
    "stats": {
     "speed": 10
    }
   },
   {
    "name": "General's Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/41/General%27s_Hat.png/revision/latest/scale-to-width-down/120?cb=20240906202706",
    "stats": {
     "crit": 7,
     "elemental": 7
    }
   },
   {
    "name": "Gold Top Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/c/ce/Glob_Goblin_with_a_top_hat.jpg/revision/latest/scale-to-width-down/120?cb=20240815070200",
    "stats": {
     "speed": 4,
     "armor": 10,
     "crit": 10
    }
   },
   {
    "name": "Graduation Hat",
    "image": null,
    "stats": {
     "elemental": 15
    }
   },
   {
    "name": "Happy Birthday!",
    "image": "https://static.wikia.nocookie.net/skylanders/images/2/29/Happy_Birthday%21_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023339",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Jester Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/9/9b/Jester_Hat.png/revision/latest/scale-to-width-down/120?cb=20231105200429",
    "stats": {
     "speed": 1,
     "elemental": 2
    }
   },
   {
    "name": "Knight Helm",
    "image": null,
    "stats": {
     "speed": 6,
     "armor": 15,
     "crit": 15,
     "elemental": 15
    }
   },
   {
    "name": "Kufi Hat",
    "image": null,
    "stats": {
     "crit": 2,
     "elemental": 2
    }
   },
   {
    "name": "Lampshade Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/b/b6/Lampshade_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210926200502",
    "stats": {
     "elemental": 5
    }
   },
   {
    "name": "Lil Devil",
    "image": "https://static.wikia.nocookie.net/skylanders/images/d/de/Lil_Devil.png/revision/latest/scale-to-width-down/120?cb=20250423073734",
    "stats": {
     "speed": 9
    }
   },
   {
    "name": "Miner Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/1/1f/Miner_Hat.png/revision/latest/scale-to-width-down/120?cb=20250409071524",
    "stats": {
     "armor": 7,
     "elemental": 7
    }
   },
   {
    "name": "Moose Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/6/68/Moose_Hat.png/revision/latest/scale-to-width-down/120?cb=20240622212313",
    "stats": {
     "speed": 2,
     "armor": 5
    }
   },
   {
    "name": "Napoleon Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/43/Napoleon_Hat.png/revision/latest/scale-to-width-down/120?cb=20231224063142",
    "stats": {
     "armor": 5,
     "elemental": 5
    }
   },
   {
    "name": "Nefertiti Hat",
    "image": null,
    "stats": {
     "crit": 10,
     "elemental": 10
    }
   },
   {
    "name": "Officer Cap",
    "image": null,
    "stats": {
     "speed": 3,
     "armor": 7
    }
   },
   {
    "name": "Pan Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/4c/Pan_Hat.jpeg/revision/latest/scale-to-width-down/120?cb=20231103160416",
    "stats": {
     "armor": 2,
     "elemental": 2
    }
   },
   {
    "name": "Pants Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/9/90/Pants_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023427",
    "stats": {
     "speed": 6,
     "crit": 15
    }
   },
   {
    "name": "Paper Fast Food Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/a/a6/Paper_Fast_Food_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210926200511",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Pilgrim Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/e/ea/Pilgrim_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023435",
    "stats": {
     "armor": 2
    }
   },
   {
    "name": "Pirate Doo Rag",
    "image": "https://static.wikia.nocookie.net/skylanders/images/7/7d/PirateDooRagSSA.png/revision/latest/scale-to-width-down/120?cb=20260915011022",
    "stats": {
     "speed": 4
    }
   },
   {
    "name": "Pirate Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/c/c2/PirateHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260915010932",
    "stats": {
     "crit": 20
    }
   },
   {
    "name": "Plunger Head",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/44/Plunger_Head.png/revision/latest/scale-to-width-down/120?cb=20231116084057",
    "stats": {
     "crit": 2,
     "elemental": 2
    }
   },
   {
    "name": "Police Siren Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/1/1d/Police_Siren_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023441",
    "stats": {
     "speed": 4
    }
   },
   {
    "name": "Princess Hat",
    "image": null,
    "stats": {
     "speed": 3,
     "elemental": 7
    }
   },
   {
    "name": "Propeller Cap",
    "image": "https://static.wikia.nocookie.net/skylanders/images/8/83/Propeller_Cap.png/revision/latest/scale-to-width-down/120?cb=20231105200144",
    "stats": {
     "speed": 3
    }
   },
   {
    "name": "Pumpkin Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/a/af/PumpkinHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260914220027",
    "stats": {
     "armor": 10
    }
   },
   {
    "name": "Purple Fedora",
    "image": null,
    "stats": {
     "speed": 1,
     "armor": 2
    }
   },
   {
    "name": "Rasta Hat",
    "image": null,
    "stats": {
     "crit": 7,
     "elemental": 7
    }
   },
   {
    "name": "Rocker Hair",
    "image": "https://static.wikia.nocookie.net/skylanders/images/3/3c/Rocker_Hair.png/revision/latest/scale-to-width-down/120?cb=20250406152347",
    "stats": {
     "crit": 7,
     "elemental": 3
    }
   },
   {
    "name": "Rocket Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/5/56/Rocket_Hat_%28Hat%29.png/revision/latest/scale-to-width-down/120?cb=20240821164556",
    "stats": {
     "speed": 6
    }
   },
   {
    "name": "Royal Crown",
    "image": "https://static.wikia.nocookie.net/skylanders/images/c/c8/RoyalCrownSSA.png/revision/latest/scale-to-width-down/120?cb=20260914214307",
    "stats": {
     "crit": 10
    }
   },
   {
    "name": "Safari Hat",
    "image": null,
    "stats": {
     "speed": 2,
     "armor": 5
    }
   },
   {
    "name": "Sailor Hat",
    "image": null,
    "stats": {
     "speed": 4,
     "armor": 10
    }
   },
   {
    "name": "Santa Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/9/94/SantaHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260915010824",
    "stats": {
     "armor": 20
    }
   },
   {
    "name": "Scrumshanks Hat",
    "image": null,
    "stats": {
     "speed": 4,
     "crit": 10
    }
   },
   {
    "name": "Showtime Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/b/b8/Showtime_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023455",
    "stats": {
     "elemental": 25
    }
   },
   {
    "name": "Silver Top Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/c/ce/Glob_Goblin_with_a_top_hat.jpg/revision/latest/scale-to-width-down/120?cb=20240815070200",
    "stats": {
     "speed": 3,
     "armor": 7,
     "crit": 7
    }
   },
   {
    "name": "Sombrero",
    "image": null,
    "stats": {
     "armor": 5,
     "crit": 5
    }
   },
   {
    "name": "Spiked Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/b/b3/Spiked_Hat.png/revision/latest/scale-to-width-down/120?cb=20240906202733",
    "stats": {
     "armor": 7,
     "crit": 7
    }
   },
   {
    "name": "Spy Gear",
    "image": "https://static.wikia.nocookie.net/skylanders/images/c/c3/Spy_Gear.png/revision/latest/scale-to-width-down/120?cb=20240821164511",
    "stats": {
     "speed": 2,
     "crit": 5
    }
   },
   {
    "name": "Straw Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/d/d5/Straw_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023509",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Tiki Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/2/2a/Tiki_Hat.png/revision/latest/scale-to-width-down/120?cb=20231124055126",
    "stats": {
     "elemental": 10
    }
   },
   {
    "name": "Top Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/8/8d/Top_Hat.png/revision/latest/scale-to-width-down/120?cb=20240517221238",
    "stats": {
     "armor": 5,
     "crit": 5
    }
   },
   {
    "name": "Toy Soldier Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/5/50/Toy_Soldier_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023531",
    "stats": {
     "speed": 2,
     "crit": 5
    }
   },
   {
    "name": "Traffic Cone Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/b/b6/Traffic_Cone_Card.png/revision/latest/scale-to-width-down/120?cb=20210824004515",
    "stats": {
     "crit": 15
    }
   },
   {
    "name": "Trojan Helmet",
    "image": "https://static.wikia.nocookie.net/skylanders/images/8/8d/Trojan_Helmet.png/revision/latest/scale-to-width-down/120?cb=20240124230405",
    "stats": {
     "armor": 10
    }
   },
   {
    "name": "Tropical Turban",
    "image": "https://static.wikia.nocookie.net/skylanders/images/f/fd/Tropical_Turban.png/revision/latest/scale-to-width-down/120?cb=20231124055619",
    "stats": {
     "speed": 2,
     "elemental": 5
    }
   },
   {
    "name": "Trucker Hat",
    "image": null,
    "stats": {
     "armor": 25
    }
   },
   {
    "name": "Turban",
    "image": "https://static.wikia.nocookie.net/skylanders/images/a/a2/Turban_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210926201038",
    "stats": {
     "armor": 5
    }
   },
   {
    "name": "Umbrella Hat",
    "image": null,
    "stats": {
     "armor": 20
    }
   },
   {
    "name": "Unicorn Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/7/7b/UnicornHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260914233832",
    "stats": {
     "armor": 12,
     "crit": 12
    }
   },
   {
    "name": "Viking Helmet",
    "image": "https://static.wikia.nocookie.net/skylanders/images/8/88/Viking_Helmet.jpeg/revision/latest/scale-to-width-down/120?cb=20231103153727",
    "stats": {
     "crit": 5
    }
   },
   {
    "name": "Vintage Baseball Cap",
    "image": "https://static.wikia.nocookie.net/skylanders/images/1/18/Vintage_Baseball_Cap_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023556",
    "stats": {
     "speed": 8
    }
   },
   {
    "name": "Wabbit Ears",
    "image": "https://static.wikia.nocookie.net/skylanders/images/7/71/WabbitEarsSSA.png/revision/latest/scale-to-width-down/120?cb=20260914234028",
    "stats": {
     "speed": 5,
     "armor": 12
    }
   },
   {
    "name": "Winged Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/f/fa/WingedHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260914214103",
    "stats": {
     "speed": 12
    }
   },
   {
    "name": "Wizard Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/e/e3/WizardHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260914213650",
    "stats": {
     "elemental": 25
    }
   }
  ]
 },
 {
  "id": "swap",
  "title": "Swap Force",
  "year": 2013,
  "cover": "https://static.wikia.nocookie.net/skylanders/images/f/f9/Skylanders_SF_Art.jpg/revision/latest/scale-to-width-down/300?cb=20160125022923",
  "hats": [
   {
    "name": "Anvil Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/d/d6/Anvil_Hat.jpeg/revision/latest/scale-to-width-down/120?cb=20231103162808",
    "stats": {
     "armor": 5
    }
   },
   {
    "name": "Asteroid Hat",
    "image": null,
    "stats": {
     "health": 60
    }
   },
   {
    "name": "Aviator's Cap",
    "image": "https://static.wikia.nocookie.net/skylanders/images/0/0a/Aviator_Cap_SF.png/revision/latest/scale-to-width-down/120?cb=20260914231238",
    "stats": {
     "elemental": 30
    }
   },
   {
    "name": "Awesome Hat",
    "image": null,
    "stats": {
     "speed": 12,
     "armor": 10
    }
   },
   {
    "name": "Bacon Bandana",
    "image": null,
    "stats": {
     "health": 10,
     "speed": 9
    }
   },
   {
    "name": "Balloon Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/8/88/Balloon_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023101",
    "stats": {
     "armor": 2
    }
   },
   {
    "name": "Baseball Cap",
    "image": "https://static.wikia.nocookie.net/skylanders/images/1/18/Vintage_Baseball_Cap_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023556",
    "stats": {
     "speed": 8
    }
   },
   {
    "name": "Battle Helmet",
    "image": null,
    "stats": {
     "armor": 7,
     "crit": 7
    }
   },
   {
    "name": "Beacon Hat",
    "image": null,
    "stats": {
     "health": 30,
     "elemental": 15
    }
   },
   {
    "name": "Beanie Cap",
    "image": "https://static.wikia.nocookie.net/skylanders/images/b/b7/BeanieSF.png/revision/latest/scale-to-width-down/120?cb=20260915010441",
    "stats": {
     "speed": 5,
     "elemental": 20
    }
   },
   {
    "name": "Bearskin Cap",
    "image": null,
    "stats": {
     "health": 10,
     "crit": 5,
     "elemental": 10
    }
   },
   {
    "name": "Birthday Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/46/Birthday-Hat.jpeg/revision/latest/scale-to-width-down/120?cb=20231105182157",
    "stats": {
     "speed": 1
    }
   },
   {
    "name": "Biter Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/a/a5/Biter_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023127",
    "stats": {
     "crit": 5
    }
   },
   {
    "name": "Boater Hat",
    "image": null,
    "stats": {
     "health": 20,
     "speed": 3
    }
   },
   {
    "name": "Bone Head",
    "image": "https://static.wikia.nocookie.net/skylanders/images/b/b6/Bone_Head.png/revision/latest/scale-to-width-down/120?cb=20250403220900",
    "stats": {
     "speed": 3,
     "elemental": 7
    }
   },
   {
    "name": "Boonie Hat",
    "image": null,
    "stats": {
     "health": 10,
     "elemental": 10
    }
   },
   {
    "name": "Bottle Cap Hat",
    "image": null,
    "stats": {
     "armor": 15
    }
   },
   {
    "name": "Bowler Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/8/83/Bowler_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023133",
    "stats": {
     "armor": 2
    }
   },
   {
    "name": "Bowling Pin Hat",
    "image": null,
    "stats": {
     "armor": 10,
     "crit": 10
    }
   },
   {
    "name": "Bronze Top Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/c/ce/Glob_Goblin_with_a_top_hat.jpg/revision/latest/scale-to-width-down/120?cb=20240815070200",
    "stats": {
     "speed": 2,
     "armor": 5
    }
   },
   {
    "name": "Cactus Hat",
    "image": null,
    "stats": {
     "speed": 9,
     "armor": 25
    }
   },
   {
    "name": "Caesar Hat",
    "image": null,
    "stats": {
     "elemental": 25
    }
   },
   {
    "name": "Capuchon",
    "image": null,
    "stats": {
     "health": 10,
     "armor": 20
    }
   },
   {
    "name": "Card Shark Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/3/30/UFO_Hat_Card_Retail_Cards.jpg/revision/latest/scale-to-width-down/120?cb=20250320132652",
    "stats": {
     "armor": 25
    }
   },
   {
    "name": "Carrot Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/41/Carrot_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023140",
    "stats": {
     "elemental": 10
    }
   },
   {
    "name": "Chef Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/6/69/ChefHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260914215837",
    "stats": {
     "elemental": 10
    }
   },
   {
    "name": "Clockwork Hat",
    "image": null,
    "stats": {
     "speed": 9,
     "elemental": 25
    }
   },
   {
    "name": "Combat Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/d/d7/Combat_Hat.png/revision/latest/scale-to-width-down/120?cb=20241117235400",
    "stats": {
     "elemental": 15
    }
   },
   {
    "name": "Cossack Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/d/d2/CossackHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260915010537",
    "stats": {
     "elemental": 10
    }
   },
   {
    "name": "Cowboy Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/9/99/Cowboy_Hat.png/revision/latest/scale-to-width-down/120?cb=20231105182553",
    "stats": {
     "armor": 2
    }
   },
   {
    "name": "Creepy Helm",
    "image": "https://static.wikia.nocookie.net/skylanders/images/2/24/Creepy_Helm_SF.png/revision/latest/scale-to-width-down/120?cb=20260914231711",
    "stats": {
     "armor": 15
    }
   },
   {
    "name": "Crown of Flames",
    "image": null,
    "stats": {
     "health": 30,
     "speed": 9,
     "elemental": 10
    }
   },
   {
    "name": "Crown of Frost",
    "image": null,
    "stats": {
     "armor": 30
    }
   },
   {
    "name": "Crown of Light",
    "image": "https://static.wikia.nocookie.net/skylanders/images/d/d6/Crown_of_Light.png/revision/latest/scale-to-width-down/120?cb=20250403220801",
    "stats": {
     "armor": 15
    }
   },
   {
    "name": "Crystal Hat",
    "image": null,
    "stats": {
     "speed": 6,
     "elemental": 25
    }
   },
   {
    "name": "Dancer Hat",
    "image": null,
    "stats": {
     "speed": 6
    }
   },
   {
    "name": "Dangling Carrot",
    "image": null,
    "stats": {
     "speed": 4,
     "elemental": 10
    }
   },
   {
    "name": "Deely Boppers",
    "image": null,
    "stats": {
     "health": 10
    }
   },
   {
    "name": "Elephant Hat",
    "image": null,
    "stats": {
     "armor": 10,
     "elemental": 25
    }
   },
   {
    "name": "Elf Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/9/9a/Elf_Hat_%28Giants%29.png/revision/latest?cb=20210927023154",
    "stats": {
     "speed": 2,
     "elemental": 5
    }
   },
   {
    "name": "Eye Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/a/a4/Eye_Hat.png/revision/latest/scale-to-width-down/120?cb=20240124220006",
    "stats": {
     "elemental": 5
    }
   },
   {
    "name": "Eyefro",
    "image": null,
    "stats": {
     "health": 30,
     "armor": 20
    }
   },
   {
    "name": "Fancy Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/2/28/Fancy_Hat.png/revision/latest/scale-to-width-down/120?cb=20231105202522",
    "stats": {
     "speed": 1,
     "armor": 2
    }
   },
   {
    "name": "Fancy Ribbon",
    "image": null,
    "stats": {
     "health": 20
    }
   },
   {
    "name": "Fast Food Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/a/a6/Paper_Fast_Food_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210926200511",
    "stats": {
     "armor": 2
    }
   },
   {
    "name": "Fez",
    "image": "https://static.wikia.nocookie.net/skylanders/images/f/fc/Fez.png/revision/latest/scale-to-width-down/120?cb=20231105202142",
    "stats": {
     "elemental": 5
    }
   },
   {
    "name": "Fishbone Hat",
    "image": null,
    "stats": {
     "speed": 9
    }
   },
   {
    "name": "Fishing Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/4f/Fishing_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023325",
    "stats": {
     "armor": 5,
     "elemental": 5
    }
   },
   {
    "name": "Flower Fairy Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/3/39/Flower_Fairy_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210926200454",
    "stats": {
     "speed": 2
    }
   },
   {
    "name": "Flower Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/7/73/Flower_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023332",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Four Winds Hat",
    "image": null,
    "stats": {
     "speed": 15
    }
   },
   {
    "name": "Funnel Hat",
    "image": null,
    "stats": {
     "armor": 7,
     "elemental": 7
    }
   },
   {
    "name": "Future Hat",
    "image": null,
    "stats": {
     "speed": 10
    }
   },
   {
    "name": "Gaucho Hat",
    "image": null,
    "stats": {
     "health": 10,
     "armor": 10,
     "elemental": 10
    }
   },
   {
    "name": "General's Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/41/General%27s_Hat.png/revision/latest/scale-to-width-down/120?cb=20240906202706",
    "stats": {
     "elemental": 7
    }
   },
   {
    "name": "Glittering Tiara",
    "image": null,
    "stats": {
     "health": 10,
     "speed": 6
    }
   },
   {
    "name": "Gloop Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/e/e3/Zap_Gloop_hat.JPG/revision/latest/scale-to-width-down/120?cb=20141123172044",
    "stats": {
     "health": 30,
     "speed": 9
    }
   },
   {
    "name": "Gold Top Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/c/ce/Glob_Goblin_with_a_top_hat.jpg/revision/latest/scale-to-width-down/120?cb=20240815070200",
    "stats": {
     "speed": 4,
     "armor": 10
    }
   },
   {
    "name": "Graduation Hat",
    "image": null,
    "stats": {
     "elemental": 15
    }
   },
   {
    "name": "Great Helm",
    "image": null,
    "stats": {
     "speed": 15,
     "armor": 20
    }
   },
   {
    "name": "Greeble Hat",
    "image": null,
    "stats": {
     "health": 20
    }
   },
   {
    "name": "Happy Birthday!",
    "image": "https://static.wikia.nocookie.net/skylanders/images/2/29/Happy_Birthday%21_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023339",
    "stats": {
     "armor": 2
    }
   },
   {
    "name": "Jester Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/9/9b/Jester_Hat.png/revision/latest/scale-to-width-down/120?cb=20231105200429",
    "stats": {
     "speed": 1,
     "elemental": 2
    }
   },
   {
    "name": "Jolly Hat",
    "image": null,
    "stats": {
     "health": 40,
     "speed": 12,
     "armor": 15
    }
   },
   {
    "name": "Kickoff Hat",
    "image": null,
    "stats": {
     "health": 40,
     "speed": 12
    }
   },
   {
    "name": "Knight Helm",
    "image": null,
    "stats": {
     "speed": 6,
     "armor": 15,
     "elemental": 15
    }
   },
   {
    "name": "Kufi Hat",
    "image": null,
    "stats": {
     "crit": 2,
     "elemental": 2
    }
   },
   {
    "name": "Lampshade Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/b/b6/Lampshade_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210926200502",
    "stats": {
     "elemental": 5
    }
   },
   {
    "name": "Leprechaun Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/c/cd/LeprechaunHatSF.png/revision/latest/scale-to-width-down/120?cb=20260915010718",
    "stats": {
     "health": 10,
     "armor": 5
    }
   },
   {
    "name": "Life Preserver Hat",
    "image": null,
    "stats": {
     "health": 15,
     "armor": 5
    }
   },
   {
    "name": "Lil Devil",
    "image": "https://static.wikia.nocookie.net/skylanders/images/d/de/Lil_Devil.png/revision/latest/scale-to-width-down/120?cb=20250423073734",
    "stats": {
     "speed": 9
    }
   },
   {
    "name": "Lilypad Hat",
    "image": null,
    "stats": {
     "speed": 9,
     "elemental": 10
    }
   },
   {
    "name": "Mariachi Hat",
    "image": null,
    "stats": {
     "armor": 10
    }
   },
   {
    "name": "Miner Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/1/1f/Miner_Hat.png/revision/latest/scale-to-width-down/120?cb=20250409071524",
    "stats": {
     "armor": 7,
     "elemental": 7
    }
   },
   {
    "name": "Moose Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/6/68/Moose_Hat.png/revision/latest/scale-to-width-down/120?cb=20240622212313",
    "stats": {
     "speed": 2,
     "armor": 5
    }
   },
   {
    "name": "Napoleon Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/43/Napoleon_Hat.png/revision/latest/scale-to-width-down/120?cb=20231224063142",
    "stats": {
     "armor": 5,
     "elemental": 5
    }
   },
   {
    "name": "Nefertiti Hat",
    "image": null,
    "stats": {
     "elemental": 10
    }
   },
   {
    "name": "Obsidian Helm",
    "image": null,
    "stats": {
     "speed": 9,
     "armor": 10
    }
   },
   {
    "name": "Officer Cap",
    "image": null,
    "stats": {
     "speed": 3,
     "armor": 7
    }
   },
   {
    "name": "Pan Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/4c/Pan_Hat.jpeg/revision/latest/scale-to-width-down/120?cb=20231103160416",
    "stats": {
     "armor": 2,
     "elemental": 2
    }
   },
   {
    "name": "Pants Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/9/90/Pants_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023427",
    "stats": {
     "speed": 6
    }
   },
   {
    "name": "Peacock Hat",
    "image": null,
    "stats": {
     "health": 10,
     "armor": 10,
     "elemental": 10
    }
   },
   {
    "name": "Pilgrim Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/e/ea/Pilgrim_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023435",
    "stats": {
     "speed": 1,
     "armor": 2
    }
   },
   {
    "name": "Pirate Doo Rag",
    "image": "https://static.wikia.nocookie.net/skylanders/images/7/7d/PirateDooRagSSA.png/revision/latest/scale-to-width-down/120?cb=20260915011022",
    "stats": {
     "speed": 4
    }
   },
   {
    "name": "Plunger Head",
    "image": "https://static.wikia.nocookie.net/skylanders/images/4/44/Plunger_Head.png/revision/latest/scale-to-width-down/120?cb=20231116084057",
    "stats": {
     "elemental": 2
    }
   },
   {
    "name": "Police Siren Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/1/1d/Police_Siren_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023441",
    "stats": {
     "armor": 4
    }
   },
   {
    "name": "Princess Hat",
    "image": null,
    "stats": {
     "speed": 3,
     "elemental": 7
    }
   },
   {
    "name": "Propeller Cap",
    "image": "https://static.wikia.nocookie.net/skylanders/images/8/83/Propeller_Cap.png/revision/latest/scale-to-width-down/120?cb=20231105200144",
    "stats": {
     "speed": 3
    }
   },
   {
    "name": "Puma Hat",
    "image": null,
    "stats": {
     "armor": 10,
     "elemental": 10
    }
   },
   {
    "name": "Pumpkin Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/a/af/PumpkinHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260914220027",
    "stats": {
     "armor": 10
    }
   },
   {
    "name": "Purple Fedora",
    "image": null,
    "stats": {
     "speed": 1,
     "armor": 2
    }
   },
   {
    "name": "Rain Hat",
    "image": null,
    "stats": {
     "armor": 7,
     "crit": 2
    }
   },
   {
    "name": "Rasta Hat",
    "image": null,
    "stats": {
     "elemental": 7
    }
   },
   {
    "name": "Rocker Hair",
    "image": "https://static.wikia.nocookie.net/skylanders/images/3/3c/Rocker_Hair.png/revision/latest/scale-to-width-down/120?cb=20250406152347",
    "stats": {
     "elemental": 3
    }
   },
   {
    "name": "Rocket Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/5/56/Rocket_Hat_%28Hat%29.png/revision/latest/scale-to-width-down/120?cb=20240821164556",
    "stats": {
     "speed": 6
    }
   },
   {
    "name": "Roundlet",
    "image": null,
    "stats": {
     "health": 5,
     "armor": 5,
     "elemental": 5
    }
   },
   {
    "name": "Runic Headband",
    "image": null,
    "stats": {
     "health": 50,
     "speed": 9
    }
   },
   {
    "name": "Safari Hat",
    "image": null,
    "stats": {
     "speed": 2,
     "armor": 5
    }
   },
   {
    "name": "Sailor Hat",
    "image": null,
    "stats": {
     "speed": 4,
     "armor": 10
    }
   },
   {
    "name": "Santa Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/9/94/SantaHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260915010824",
    "stats": {
     "armor": 20
    }
   },
   {
    "name": "Sawblade Hat",
    "image": null,
    "stats": {
     "elemental": 5
    }
   },
   {
    "name": "Scrumshanks Hat",
    "image": null,
    "stats": {
     "speed": 4
    }
   },
   {
    "name": "Shark Hat",
    "image": null,
    "stats": {
     "health": 3,
     "armor": 5
    }
   },
   {
    "name": "Showtime Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/b/b8/Showtime_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023455",
    "stats": {
     "elemental": 25
    }
   },
   {
    "name": "Silver Top Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/c/ce/Glob_Goblin_with_a_top_hat.jpg/revision/latest/scale-to-width-down/120?cb=20240815070200",
    "stats": {
     "health": 3,
     "armor": 7
    }
   },
   {
    "name": "Ski Cap",
    "image": null,
    "stats": {
     "health": 30,
     "speed": 6
    }
   },
   {
    "name": "Skullhelm",
    "image": null,
    "stats": {
     "speed": 9,
     "crit": 10
    }
   },
   {
    "name": "Sombrero",
    "image": null,
    "stats": {
     "armor": 5,
     "crit": 3
    }
   },
   {
    "name": "Space Helmet",
    "image": null,
    "stats": {
     "health": 30,
     "armor": 15
    }
   },
   {
    "name": "Spiked Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/b/b3/Spiked_Hat.png/revision/latest/scale-to-width-down/120?cb=20240906202733",
    "stats": {
     "armor": 7
    }
   },
   {
    "name": "Springtime Hat",
    "image": null,
    "stats": {
     "health": 40,
     "speed": 12,
     "elemental": 25
    }
   },
   {
    "name": "Spy Gear",
    "image": "https://static.wikia.nocookie.net/skylanders/images/c/c3/Spy_Gear.png/revision/latest/scale-to-width-down/120?cb=20240821164511",
    "stats": {
     "speed": 2
    }
   },
   {
    "name": "Stone Hat",
    "image": null,
    "stats": {
     "armor": 5
    }
   },
   {
    "name": "Stovepipe Hat",
    "image": null,
    "stats": {
     "armor": 5,
     "elemental": 5
    }
   },
   {
    "name": "Straw Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/d/d5/Straw_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023509",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Teeth Top Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/c/ce/Glob_Goblin_with_a_top_hat.jpg/revision/latest/scale-to-width-down/120?cb=20240815070200",
    "stats": {
     "armor": 25,
     "elemental": 20
    }
   },
   {
    "name": "The Outsider",
    "image": null,
    "stats": {
     "health": 8,
     "elemental": 7
    }
   },
   {
    "name": "Tiger Skin Cap",
    "image": null,
    "stats": {
     "speed": 6,
     "armor": 10,
     "elemental": 15
    }
   },
   {
    "name": "Tiki Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/2/2a/Tiki_Hat.png/revision/latest/scale-to-width-down/120?cb=20231124055126",
    "stats": {
     "elemental": 10
    }
   },
   {
    "name": "Top Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/8/8d/Top_Hat.png/revision/latest/scale-to-width-down/120?cb=20240517221238",
    "stats": {
     "armor": 5
    }
   },
   {
    "name": "Toy Soldier Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/5/50/Toy_Soldier_Hat_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210927023531",
    "stats": {
     "speed": 2
    }
   },
   {
    "name": "Tree Branch",
    "image": "https://static.wikia.nocookie.net/skylanders/images/7/70/Tree_Branch_Hat_SF.png/revision/latest/scale-to-width-down/120?cb=20260914231342",
    "stats": {
     "health": 30
    }
   },
   {
    "name": "Tricorn Hat",
    "image": null,
    "stats": {
     "armor": 15
    }
   },
   {
    "name": "Trojan Helmet",
    "image": "https://static.wikia.nocookie.net/skylanders/images/8/8d/Trojan_Helmet.png/revision/latest/scale-to-width-down/120?cb=20240124230405",
    "stats": {
     "armor": 10
    }
   },
   {
    "name": "Tropical Turban",
    "image": "https://static.wikia.nocookie.net/skylanders/images/f/fd/Tropical_Turban.png/revision/latest/scale-to-width-down/120?cb=20231124055619",
    "stats": {
     "speed": 2,
     "elemental": 5
    }
   },
   {
    "name": "Trucker Hat",
    "image": null,
    "stats": {
     "armor": 25
    }
   },
   {
    "name": "Turban",
    "image": "https://static.wikia.nocookie.net/skylanders/images/a/a2/Turban_%28Giants%29.png/revision/latest/scale-to-width-down/120?cb=20210926201038",
    "stats": {
     "armor": 5
    }
   },
   {
    "name": "Turkey Hat",
    "image": null,
    "stats": {
     "health": 50
    }
   },
   {
    "name": "UFO Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/c/c0/RFID_Card_-_Englisch.jpg/revision/latest/scale-to-width-down/105?cb=20140727013844",
    "stats": {
     "health": 40,
     "speed": 9,
     "elemental": 15
    }
   },
   {
    "name": "Umbrella Hat",
    "image": null,
    "stats": {
     "armor": 20
    }
   },
   {
    "name": "Unicorn Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/7/7b/UnicornHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260914233832",
    "stats": {
     "armor": 12
    }
   },
   {
    "name": "Volcano Hat",
    "image": null,
    "stats": {
     "health": 50,
     "speed": 15,
     "armor": 25
    }
   },
   {
    "name": "Wabbit Ears",
    "image": "https://static.wikia.nocookie.net/skylanders/images/7/71/WabbitEarsSSA.png/revision/latest/scale-to-width-down/120?cb=20260914234028",
    "stats": {
     "speed": 5,
     "armor": 12
    }
   },
   {
    "name": "Whirlwind Diadem",
    "image": null,
    "stats": {
     "health": 30,
     "speed": 9,
     "armor": 10
    }
   },
   {
    "name": "Winged Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/f/fa/WingedHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260914214103",
    "stats": {
     "speed": 12
    }
   },
   {
    "name": "Wizard Hat",
    "image": "https://static.wikia.nocookie.net/skylanders/images/e/e3/WizardHatSSA.png/revision/latest/scale-to-width-down/120?cb=20260914213650",
    "stats": {
     "elemental": 25
    }
   },
   {
    "name": "Zombeanie",
    "image": null,
    "stats": {
     "health": 40
    }
   }
  ]
 }
];
