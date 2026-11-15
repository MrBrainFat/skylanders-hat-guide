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

// Hat names and stats are sourced from the Skylanders fan wiki; local transparent hat icons also use darkSpyro sprite art.
export const GAMES: Game[] = [
 {
  "id": "ssa",
  "title": "Spyro's Adventure",
  "year": 2011,
  "cover": "https://static.wikia.nocookie.net/skylanders/images/b/b5/Skylanders_SA_Art.png/revision/latest/scale-to-width-down/300?cb=20160125022836",
  "hats": [
   {
    "name": "Anvil Hat",
    "image": "/images/hats/anvil-hat.png",
    "stats": {
     "armor": 5
    }
   },
   {
    "name": "Balloon Hat",
    "image": "/images/hats/balloon-hat.png",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Beret",
    "image": "/images/hats/beret.png",
    "stats": {
     "crit": 15
    }
   },
   {
    "name": "Birthday Hat",
    "image": "/images/hats/birthday-hat.png",
    "stats": {
     "speed": 1,
     "crit": 2
    }
   },
   {
    "name": "Bone Head",
    "image": "/images/hats/bone-head.png",
    "stats": {
     "speed": 3,
     "elemental": 7
    }
   },
   {
    "name": "Bowler Hat",
    "image": "/images/hats/bowler-hat.png",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Chef Hat",
    "image": "/images/hats/chef-hat.png",
    "stats": {
     "crit": 10,
     "elemental": 10
    }
   },
   {
    "name": "Combat Hat",
    "image": "/images/hats/combat-hat.png",
    "stats": {
     "elemental": 15
    }
   },
   {
    "name": "Coonskin Cap",
    "image": "/images/hats/coonskin-cap.png",
    "stats": {
     "crit": 10
    }
   },
   {
    "name": "Cossack Hat",
    "image": "/images/hats/cossack-hat.png",
    "stats": {
     "elemental": 10
    }
   },
   {
    "name": "Cowboy Hat",
    "image": "/images/hats/cowboy-hat.png",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Crown of Light",
    "image": "/images/hats/crown-of-light.png",
    "stats": {
     "armor": 15
    }
   },
   {
    "name": "Eye Hat",
    "image": "/images/hats/eye-hat.png",
    "stats": {
     "crit": 5,
     "elemental": 5
    }
   },
   {
    "name": "Fancy Hat",
    "image": "/images/hats/fancy-hat.png",
    "stats": {
     "speed": 1,
     "armor": 2
    }
   },
   {
    "name": "Fez",
    "image": "/images/hats/fez.png",
    "stats": {
     "elemental": 5
    }
   },
   {
    "name": "Flower Hat",
    "image": "/images/hats/flower-hat.png",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "General's Hat",
    "image": "/images/hats/general-s-hat.png",
    "stats": {
     "crit": 7,
     "elemental": 7
    }
   },
   {
    "name": "Happy Birthday!",
    "image": "/images/hats/happy-birthday.png",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Jester Hat",
    "image": "/images/hats/jester-hat.png",
    "stats": {
     "speed": 1,
     "elemental": 2
    }
   },
   {
    "name": "Lil Devil",
    "image": "/images/hats/lil-devil.png",
    "stats": {
     "speed": 9
    }
   },
   {
    "name": "Miner Hat",
    "image": "/images/hats/miner-hat.png",
    "stats": {
     "armor": 7,
     "elemental": 7
    }
   },
   {
    "name": "Moose Hat",
    "image": "/images/hats/moose-hat.png",
    "stats": {
     "speed": 2,
     "armor": 5
    }
   },
   {
    "name": "Napoleon Hat",
    "image": "/images/hats/napoleon-hat.png",
    "stats": {
     "armor": 5,
     "elemental": 5
    }
   },
   {
    "name": "Pan Hat",
    "image": "/images/hats/pan-hat.png",
    "stats": {
     "armor": 2,
     "elemental": 2
    }
   },
   {
    "name": "Pirate Doo Rag",
    "image": "/images/hats/pirate-doo-rag.png",
    "stats": {
     "speed": 4
    }
   },
   {
    "name": "Pirate Hat",
    "image": "/images/hats/pirate-hat.png",
    "stats": {
     "crit": 20
    }
   },
   {
    "name": "Plunger Head",
    "image": "/images/hats/plunger-head.png",
    "stats": {
     "crit": 2,
     "elemental": 2
    }
   },
   {
    "name": "Propeller Cap",
    "image": "/images/hats/propeller-cap.png",
    "stats": {
     "speed": 3
    }
   },
   {
    "name": "Pumpkin Hat",
    "image": "/images/hats/pumpkin-hat.png",
    "stats": {
     "armor": 10
    }
   },
   {
    "name": "Rocker Hair",
    "image": "/images/hats/rocker-hair.png",
    "stats": {
     "crit": 7,
     "elemental": 3
    }
   },
   {
    "name": "Rocket Hat",
    "image": "/images/hats/rocket-hat.png",
    "stats": {
     "speed": 6
    }
   },
   {
    "name": "Royal Crown",
    "image": "/images/hats/royal-crown.png",
    "stats": {
     "crit": 10
    }
   },
   {
    "name": "Santa Hat",
    "image": "/images/hats/santa-hat.png",
    "stats": {
     "armor": 20
    }
   },
   {
    "name": "Spiked Hat",
    "image": "/images/hats/spiked-hat.png",
    "stats": {
     "armor": 7,
     "crit": 7
    }
   },
   {
    "name": "Spy Gear",
    "image": "/images/hats/spy-gear.png",
    "stats": {
     "speed": 2,
     "crit": 5
    }
   },
   {
    "name": "Straw Hat",
    "image": "/images/hats/straw-hat.png",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Tiki Hat",
    "image": "/images/hats/tiki-hat.png",
    "stats": {
     "elemental": 10
    }
   },
   {
    "name": "Top Hat",
    "image": "/images/hats/top-hat.png",
    "stats": {
     "armor": 5,
     "crit": 5
    }
   },
   {
    "name": "Trojan Helmet",
    "image": "/images/hats/trojan-helmet.png",
    "stats": {
     "armor": 10
    }
   },
   {
    "name": "Tropical Turban",
    "image": "/images/hats/tropical-turban.png",
    "stats": {
     "speed": 2,
     "elemental": 5
    }
   },
   {
    "name": "Unicorn Hat",
    "image": "/images/hats/unicorn-hat.png",
    "stats": {
     "armor": 12,
     "crit": 12
    }
   },
   {
    "name": "Viking Helmet",
    "image": "/images/hats/viking-helmet.png",
    "stats": {
     "crit": 5
    }
   },
   {
    "name": "Wabbit Ears",
    "image": "/images/hats/wabbit-ears.png",
    "stats": {
     "speed": 5,
     "armor": 12
    }
   },
   {
    "name": "Winged Hat",
    "image": "/images/hats/winged-hat.png",
    "stats": {
     "speed": 12
    }
   },
   {
    "name": "Wizard Hat",
    "image": "/images/hats/wizard-hat.png",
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
    "image": "/images/hats/anvil-hat.png",
    "stats": {
     "armor": 5
    }
   },
   {
    "name": "Archer Hat",
    "image": "/images/hats/archer-hat.png",
    "stats": {
     "crit": 10
    }
   },
   {
    "name": "Atom Hat",
    "image": "/images/hats/atom-hat.png",
    "stats": {
     "crit": 25
    }
   },
   {
    "name": "Balloon Hat",
    "image": "/images/hats/balloon-hat.png",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Battle Helmet",
    "image": "/images/hats/battle-helmet.png",
    "stats": {
     "armor": 7,
     "crit": 7
    }
   },
   {
    "name": "Beret",
    "image": "/images/hats/beret.png",
    "stats": {
     "crit": 15
    }
   },
   {
    "name": "Birthday Hat",
    "image": "/images/hats/birthday-hat.png",
    "stats": {
     "speed": 1,
     "crit": 2
    }
   },
   {
    "name": "Biter Hat",
    "image": "/images/hats/biter-hat.png",
    "stats": {
     "crit": 5
    }
   },
   {
    "name": "Bone Head",
    "image": "/images/hats/bone-head.png",
    "stats": {
     "speed": 3,
     "elemental": 7
    }
   },
   {
    "name": "Bottle Cap Hat",
    "image": "/images/hats/bottle-cap-hat.png",
    "stats": {
     "armor": 15
    }
   },
   {
    "name": "Bowler Hat",
    "image": "/images/hats/bowler-hat.png",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Bowling Pin Hat",
    "image": "/images/hats/bowling-pin-hat.png",
    "stats": {
     "armor": 10,
     "crit": 10
    }
   },
   {
    "name": "Bronze Top Hat",
    "image": "/images/hats/bronze-top-hat.png",
    "stats": {
     "speed": 2,
     "armor": 5,
     "crit": 5
    }
   },
   {
    "name": "Caesar Hat",
    "image": "/images/hats/caesar-hat.png",
    "stats": {
     "elemental": 20
    }
   },
   {
    "name": "Carrot Hat",
    "image": "/images/hats/carrot-hat.png",
    "stats": {
     "armor": 15
    }
   },
   {
    "name": "Chef Hat",
    "image": "/images/hats/chef-hat.png",
    "stats": {
     "crit": 10,
     "elemental": 10
    }
   },
   {
    "name": "Combat Hat",
    "image": "/images/hats/combat-hat.png",
    "stats": {
     "elemental": 15
    }
   },
   {
    "name": "Coonskin Cap",
    "image": "/images/hats/coonskin-cap.png",
    "stats": {
     "crit": 10
    }
   },
   {
    "name": "Cossack Hat",
    "image": "/images/hats/cossack-hat.png",
    "stats": {
     "elemental": 10
    }
   },
   {
    "name": "Cowboy Hat",
    "image": "/images/hats/cowboy-hat.png",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Crown of Light",
    "image": "/images/hats/crown-of-light.png",
    "stats": {
     "armor": 15
    }
   },
   {
    "name": "Dancer Hat",
    "image": "/images/hats/dancer-hat.png",
    "stats": {
     "speed": 6
    }
   },
   {
    "name": "Dangling Carrot Hat",
    "image": "/images/hats/dangling-carrot-hat.png",
    "stats": {
     "speed": 4,
     "elemental": 10
    }
   },
   {
    "name": "Elf Hat",
    "image": "/images/hats/elf-hat.png",
    "stats": {
     "speed": 2,
     "elemental": 5
    }
   },
   {
    "name": "Eye Hat",
    "image": "/images/hats/eye-hat.png",
    "stats": {
     "crit": 5,
     "elemental": 5
    }
   },
   {
    "name": "Fancy Hat",
    "image": "/images/hats/fancy-hat.png",
    "stats": {
     "speed": 1,
     "armor": 2
    }
   },
   {
    "name": "Fez",
    "image": "/images/hats/fez.png",
    "stats": {
     "elemental": 5
    }
   },
   {
    "name": "Firefighter Helmet",
    "image": "/images/hats/firefighter-helmet.png",
    "stats": {
     "crit": 20
    }
   },
   {
    "name": "Fishing Hat",
    "image": "/images/hats/fishing-hat.png",
    "stats": {
     "armor": 5,
     "elemental": 5
    }
   },
   {
    "name": "Flower Fairy Hat",
    "image": "/images/hats/flower-fairy-hat.png",
    "stats": {
     "speed": 2
    }
   },
   {
    "name": "Flower Hat",
    "image": "/images/hats/flower-hat.png",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Funnel Hat",
    "image": "/images/hats/funnel-hat.png",
    "stats": {
     "armor": 7,
     "elemental": 7
    }
   },
   {
    "name": "Future Hat",
    "image": "/images/hats/future-hat.png",
    "stats": {
     "speed": 10
    }
   },
   {
    "name": "General's Hat",
    "image": "/images/hats/general-s-hat.png",
    "stats": {
     "crit": 7,
     "elemental": 7
    }
   },
   {
    "name": "Gold Top Hat",
    "image": "/images/hats/bronze-top-hat.png",
    "stats": {
     "speed": 4,
     "armor": 10,
     "crit": 10
    }
   },
   {
    "name": "Graduation Hat",
    "image": "/images/hats/graduation-hat.png",
    "stats": {
     "elemental": 15
    }
   },
   {
    "name": "Happy Birthday!",
    "image": "/images/hats/happy-birthday.png",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Jester Hat",
    "image": "/images/hats/jester-hat.png",
    "stats": {
     "speed": 1,
     "elemental": 2
    }
   },
   {
    "name": "Knight Helm",
    "image": "/images/hats/knight-helm.png",
    "stats": {
     "speed": 6,
     "armor": 15,
     "crit": 15,
     "elemental": 15
    }
   },
   {
    "name": "Kufi Hat",
    "image": "/images/hats/kufi-hat.png",
    "stats": {
     "crit": 2,
     "elemental": 2
    }
   },
   {
    "name": "Lampshade Hat",
    "image": "/images/hats/lampshade-hat.png",
    "stats": {
     "elemental": 5
    }
   },
   {
    "name": "Lil Devil",
    "image": "/images/hats/lil-devil.png",
    "stats": {
     "speed": 9
    }
   },
   {
    "name": "Miner Hat",
    "image": "/images/hats/miner-hat.png",
    "stats": {
     "armor": 7,
     "elemental": 7
    }
   },
   {
    "name": "Moose Hat",
    "image": "/images/hats/moose-hat.png",
    "stats": {
     "speed": 2,
     "armor": 5
    }
   },
   {
    "name": "Napoleon Hat",
    "image": "/images/hats/napoleon-hat.png",
    "stats": {
     "armor": 5,
     "elemental": 5
    }
   },
   {
    "name": "Nefertiti Hat",
    "image": "/images/hats/nefertiti-hat.png",
    "stats": {
     "crit": 10,
     "elemental": 10
    }
   },
   {
    "name": "Officer Cap",
    "image": "/images/hats/officer-cap.png",
    "stats": {
     "speed": 3,
     "armor": 7
    }
   },
   {
    "name": "Pan Hat",
    "image": "/images/hats/pan-hat.png",
    "stats": {
     "armor": 2,
     "elemental": 2
    }
   },
   {
    "name": "Pants Hat",
    "image": "/images/hats/pants-hat.png",
    "stats": {
     "speed": 6,
     "crit": 15
    }
   },
   {
    "name": "Paper Fast Food Hat",
    "image": "/images/hats/paper-fast-food-hat.png",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Pilgrim Hat",
    "image": "/images/hats/pilgrim-hat.png",
    "stats": {
     "armor": 2
    }
   },
   {
    "name": "Pirate Doo Rag",
    "image": "/images/hats/pirate-doo-rag.png",
    "stats": {
     "speed": 4
    }
   },
   {
    "name": "Pirate Hat",
    "image": "/images/hats/pirate-hat.png",
    "stats": {
     "crit": 20
    }
   },
   {
    "name": "Plunger Head",
    "image": "/images/hats/plunger-head.png",
    "stats": {
     "crit": 2,
     "elemental": 2
    }
   },
   {
    "name": "Police Siren Hat",
    "image": "/images/hats/police-siren-hat.png",
    "stats": {
     "speed": 4
    }
   },
   {
    "name": "Princess Hat",
    "image": "/images/hats/princess-hat.png",
    "stats": {
     "speed": 3,
     "elemental": 7
    }
   },
   {
    "name": "Propeller Cap",
    "image": "/images/hats/propeller-cap.png",
    "stats": {
     "speed": 3
    }
   },
   {
    "name": "Pumpkin Hat",
    "image": "/images/hats/pumpkin-hat.png",
    "stats": {
     "armor": 10
    }
   },
   {
    "name": "Purple Fedora",
    "image": "/images/hats/purple-fedora.png",
    "stats": {
     "speed": 1,
     "armor": 2
    }
   },
   {
    "name": "Rasta Hat",
    "image": "/images/hats/rasta-hat.png",
    "stats": {
     "crit": 7,
     "elemental": 7
    }
   },
   {
    "name": "Rocker Hair",
    "image": "/images/hats/rocker-hair.png",
    "stats": {
     "crit": 7,
     "elemental": 3
    }
   },
   {
    "name": "Rocket Hat",
    "image": "/images/hats/rocket-hat.png",
    "stats": {
     "speed": 6
    }
   },
   {
    "name": "Royal Crown",
    "image": "/images/hats/royal-crown.png",
    "stats": {
     "crit": 10
    }
   },
   {
    "name": "Safari Hat",
    "image": "/images/hats/safari-hat.png",
    "stats": {
     "speed": 2,
     "armor": 5
    }
   },
   {
    "name": "Sailor Hat",
    "image": "/images/hats/sailor-hat.png",
    "stats": {
     "speed": 4,
     "armor": 10
    }
   },
   {
    "name": "Santa Hat",
    "image": "/images/hats/santa-hat.png",
    "stats": {
     "armor": 20
    }
   },
   {
    "name": "Scrumshanks Hat",
    "image": "/images/hats/scrumshanks-hat.png",
    "stats": {
     "speed": 4,
     "crit": 10
    }
   },
   {
    "name": "Showtime Hat",
    "image": "/images/hats/showtime-hat.png",
    "stats": {
     "elemental": 25
    }
   },
   {
    "name": "Silver Top Hat",
    "image": "/images/hats/bronze-top-hat.png",
    "stats": {
     "speed": 3,
     "armor": 7,
     "crit": 7
    }
   },
   {
    "name": "Sombrero",
    "image": "/images/hats/sombrero.png",
    "stats": {
     "armor": 5,
     "crit": 5
    }
   },
   {
    "name": "Spiked Hat",
    "image": "/images/hats/spiked-hat.png",
    "stats": {
     "armor": 7,
     "crit": 7
    }
   },
   {
    "name": "Spy Gear",
    "image": "/images/hats/spy-gear.png",
    "stats": {
     "speed": 2,
     "crit": 5
    }
   },
   {
    "name": "Straw Hat",
    "image": "/images/hats/straw-hat.png",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Tiki Hat",
    "image": "/images/hats/tiki-hat.png",
    "stats": {
     "elemental": 10
    }
   },
   {
    "name": "Top Hat",
    "image": "/images/hats/top-hat.png",
    "stats": {
     "armor": 5,
     "crit": 5
    }
   },
   {
    "name": "Toy Soldier Hat",
    "image": "/images/hats/toy-soldier-hat.png",
    "stats": {
     "speed": 2,
     "crit": 5
    }
   },
   {
    "name": "Traffic Cone Hat",
    "image": "/images/hats/traffic-cone-hat.png",
    "stats": {
     "crit": 15
    }
   },
   {
    "name": "Trojan Helmet",
    "image": "/images/hats/trojan-helmet.png",
    "stats": {
     "armor": 10
    }
   },
   {
    "name": "Tropical Turban",
    "image": "/images/hats/tropical-turban.png",
    "stats": {
     "speed": 2,
     "elemental": 5
    }
   },
   {
    "name": "Trucker Hat",
    "image": "/images/hats/trucker-hat.png",
    "stats": {
     "armor": 25
    }
   },
   {
    "name": "Turban",
    "image": "/images/hats/turban.png",
    "stats": {
     "armor": 5
    }
   },
   {
    "name": "Umbrella Hat",
    "image": "/images/hats/umbrella-hat.png",
    "stats": {
     "armor": 20
    }
   },
   {
    "name": "Unicorn Hat",
    "image": "/images/hats/unicorn-hat.png",
    "stats": {
     "armor": 12,
     "crit": 12
    }
   },
   {
    "name": "Viking Helmet",
    "image": "/images/hats/viking-helmet.png",
    "stats": {
     "crit": 5
    }
   },
   {
    "name": "Vintage Baseball Cap",
    "image": "/images/hats/vintage-baseball-cap.png",
    "stats": {
     "speed": 8
    }
   },
   {
    "name": "Wabbit Ears",
    "image": "/images/hats/wabbit-ears.png",
    "stats": {
     "speed": 5,
     "armor": 12
    }
   },
   {
    "name": "Winged Hat",
    "image": "/images/hats/winged-hat.png",
    "stats": {
     "speed": 12
    }
   },
   {
    "name": "Wizard Hat",
    "image": "/images/hats/wizard-hat.png",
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
    "image": "/images/hats/anvil-hat.png",
    "stats": {
     "armor": 5
    }
   },
   {
    "name": "Asteroid Hat",
    "image": "/images/hats/asteroid-hat.png",
    "stats": {
     "health": 60
    }
   },
   {
    "name": "Aviator's Cap",
    "image": "/images/hats/aviator-s-cap.png",
    "stats": {
     "elemental": 30
    }
   },
   {
    "name": "Awesome Hat",
    "image": "/images/hats/awesome-hat.png",
    "stats": {
     "speed": 12,
     "armor": 10
    }
   },
   {
    "name": "Bacon Bandana",
    "image": "/images/hats/bacon-bandana.png",
    "stats": {
     "health": 10,
     "speed": 9
    }
   },
   {
    "name": "Balloon Hat",
    "image": "/images/hats/balloon-hat.png",
    "stats": {
     "armor": 2
    }
   },
   {
    "name": "Baseball Cap",
    "image": "/images/hats/vintage-baseball-cap.png",
    "stats": {
     "speed": 8
    }
   },
   {
    "name": "Battle Helmet",
    "image": "/images/hats/battle-helmet.png",
    "stats": {
     "armor": 7,
     "crit": 7
    }
   },
   {
    "name": "Beacon Hat",
    "image": "/images/hats/beacon-hat.png",
    "stats": {
     "health": 30,
     "elemental": 15
    }
   },
   {
    "name": "Beanie Cap",
    "image": "/images/hats/beanie-cap.png",
    "stats": {
     "speed": 5,
     "elemental": 20
    }
   },
   {
    "name": "Bearskin Cap",
    "image": "/images/hats/bearskin-cap.png",
    "stats": {
     "health": 10,
     "crit": 5,
     "elemental": 10
    }
   },
   {
    "name": "Birthday Hat",
    "image": "/images/hats/birthday-hat.png",
    "stats": {
     "speed": 1
    }
   },
   {
    "name": "Biter Hat",
    "image": "/images/hats/biter-hat.png",
    "stats": {
     "crit": 5
    }
   },
   {
    "name": "Boater Hat",
    "image": "/images/hats/boater-hat.png",
    "stats": {
     "health": 20,
     "speed": 3
    }
   },
   {
    "name": "Bone Head",
    "image": "/images/hats/bone-head.png",
    "stats": {
     "speed": 3,
     "elemental": 7
    }
   },
   {
    "name": "Boonie Hat",
    "image": "/images/hats/boonie-hat.png",
    "stats": {
     "health": 10,
     "elemental": 10
    }
   },
   {
    "name": "Bottle Cap Hat",
    "image": "/images/hats/bottle-cap-hat.png",
    "stats": {
     "armor": 15
    }
   },
   {
    "name": "Bowler Hat",
    "image": "/images/hats/bowler-hat.png",
    "stats": {
     "armor": 2
    }
   },
   {
    "name": "Bowling Pin Hat",
    "image": "/images/hats/bowling-pin-hat.png",
    "stats": {
     "armor": 10,
     "crit": 10
    }
   },
   {
    "name": "Bronze Top Hat",
    "image": "/images/hats/bronze-top-hat.png",
    "stats": {
     "speed": 2,
     "armor": 5
    }
   },
   {
    "name": "Cactus Hat",
    "image": "/images/hats/cactus-hat.png",
    "stats": {
     "speed": 9,
     "armor": 25
    }
   },
   {
    "name": "Caesar Hat",
    "image": "/images/hats/caesar-hat.png",
    "stats": {
     "elemental": 25
    }
   },
   {
    "name": "Capuchon",
    "image": "/images/hats/capuchon.png",
    "stats": {
     "health": 10,
     "armor": 20
    }
   },
   {
    "name": "Card Shark Hat",
    "image": "/images/hats/card-shark-hat.png",
    "stats": {
     "armor": 25
    }
   },
   {
    "name": "Carrot Hat",
    "image": "/images/hats/carrot-hat.png",
    "stats": {
     "elemental": 10
    }
   },
   {
    "name": "Chef Hat",
    "image": "/images/hats/chef-hat.png",
    "stats": {
     "elemental": 10
    }
   },
   {
    "name": "Clockwork Hat",
    "image": "/images/hats/clockwork-hat.png",
    "stats": {
     "speed": 9,
     "elemental": 25
    }
   },
   {
    "name": "Combat Hat",
    "image": "/images/hats/combat-hat.png",
    "stats": {
     "elemental": 15
    }
   },
   {
    "name": "Cossack Hat",
    "image": "/images/hats/cossack-hat.png",
    "stats": {
     "elemental": 10
    }
   },
   {
    "name": "Cowboy Hat",
    "image": "/images/hats/cowboy-hat.png",
    "stats": {
     "armor": 2
    }
   },
   {
    "name": "Creepy Helm",
    "image": "/images/hats/creepy-helm.png",
    "stats": {
     "armor": 15
    }
   },
   {
    "name": "Crown of Flames",
    "image": "/images/hats/crown-of-flames.png",
    "stats": {
     "health": 30,
     "speed": 9,
     "elemental": 10
    }
   },
   {
    "name": "Crown of Frost",
    "image": "/images/hats/crown-of-frost.png",
    "stats": {
     "armor": 30
    }
   },
   {
    "name": "Crown of Light",
    "image": "/images/hats/crown-of-light.png",
    "stats": {
     "armor": 15
    }
   },
   {
    "name": "Crystal Hat",
    "image": "/images/hats/crystal-hat.png",
    "stats": {
     "speed": 6,
     "elemental": 25
    }
   },
   {
    "name": "Dancer Hat",
    "image": "/images/hats/dancer-hat.png",
    "stats": {
     "speed": 6
    }
   },
   {
    "name": "Dangling Carrot",
    "image": "/images/hats/dangling-carrot.png",
    "stats": {
     "speed": 4,
     "elemental": 10
    }
   },
   {
    "name": "Deely Boppers",
    "image": "/images/hats/deely-boppers.png",
    "stats": {
     "health": 10
    }
   },
   {
    "name": "Elephant Hat",
    "image": "/images/hats/elephant-hat.png",
    "stats": {
     "armor": 10,
     "elemental": 25
    }
   },
   {
    "name": "Elf Hat",
    "image": "/images/hats/elf-hat.png",
    "stats": {
     "speed": 2,
     "elemental": 5
    }
   },
   {
    "name": "Eye Hat",
    "image": "/images/hats/eye-hat.png",
    "stats": {
     "elemental": 5
    }
   },
   {
    "name": "Eyefro",
    "image": "/images/hats/eyefro.png",
    "stats": {
     "health": 30,
     "armor": 20
    }
   },
   {
    "name": "Fancy Hat",
    "image": "/images/hats/fancy-hat.png",
    "stats": {
     "speed": 1,
     "armor": 2
    }
   },
   {
    "name": "Fancy Ribbon",
    "image": "/images/hats/fancy-ribbon.png",
    "stats": {
     "health": 20
    }
   },
   {
    "name": "Fast Food Hat",
    "image": "/images/hats/paper-fast-food-hat.png",
    "stats": {
     "armor": 2
    }
   },
   {
    "name": "Fez",
    "image": "/images/hats/fez.png",
    "stats": {
     "elemental": 5
    }
   },
   {
    "name": "Fishbone Hat",
    "image": "/images/hats/fishbone-hat.png",
    "stats": {
     "speed": 9
    }
   },
   {
    "name": "Fishing Hat",
    "image": "/images/hats/fishing-hat.png",
    "stats": {
     "armor": 5,
     "elemental": 5
    }
   },
   {
    "name": "Flower Fairy Hat",
    "image": "/images/hats/flower-fairy-hat.png",
    "stats": {
     "speed": 2
    }
   },
   {
    "name": "Flower Hat",
    "image": "/images/hats/flower-hat.png",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Four Winds Hat",
    "image": "/images/hats/four-winds-hat.png",
    "stats": {
     "speed": 15
    }
   },
   {
    "name": "Funnel Hat",
    "image": "/images/hats/funnel-hat.png",
    "stats": {
     "armor": 7,
     "elemental": 7
    }
   },
   {
    "name": "Future Hat",
    "image": "/images/hats/future-hat.png",
    "stats": {
     "speed": 10
    }
   },
   {
    "name": "Gaucho Hat",
    "image": "/images/hats/gaucho-hat.png",
    "stats": {
     "health": 10,
     "armor": 10,
     "elemental": 10
    }
   },
   {
    "name": "General's Hat",
    "image": "/images/hats/general-s-hat.png",
    "stats": {
     "elemental": 7
    }
   },
   {
    "name": "Glittering Tiara",
    "image": "/images/hats/glittering-tiara.png",
    "stats": {
     "health": 10,
     "speed": 6
    }
   },
   {
    "name": "Gloop Hat",
    "image": "/images/hats/gloop-hat.png",
    "stats": {
     "health": 30,
     "speed": 9
    }
   },
   {
    "name": "Gold Top Hat",
    "image": "/images/hats/bronze-top-hat.png",
    "stats": {
     "speed": 4,
     "armor": 10
    }
   },
   {
    "name": "Graduation Hat",
    "image": "/images/hats/graduation-hat.png",
    "stats": {
     "elemental": 15
    }
   },
   {
    "name": "Great Helm",
    "image": "/images/hats/great-helm.png",
    "stats": {
     "speed": 15,
     "armor": 20
    }
   },
   {
    "name": "Greeble Hat",
    "image": "/images/hats/greeble-hat.png",
    "stats": {
     "health": 20
    }
   },
   {
    "name": "Happy Birthday!",
    "image": "/images/hats/happy-birthday.png",
    "stats": {
     "armor": 2
    }
   },
   {
    "name": "Jester Hat",
    "image": "/images/hats/jester-hat.png",
    "stats": {
     "speed": 1,
     "elemental": 2
    }
   },
   {
    "name": "Jolly Hat",
    "image": "/images/hats/jolly-hat.png",
    "stats": {
     "health": 40,
     "speed": 12,
     "armor": 15
    }
   },
   {
    "name": "Kickoff Hat",
    "image": "/images/hats/kickoff-hat.png",
    "stats": {
     "health": 40,
     "speed": 12
    }
   },
   {
    "name": "Knight Helm",
    "image": "/images/hats/knight-helm.png",
    "stats": {
     "speed": 6,
     "armor": 15,
     "elemental": 15
    }
   },
   {
    "name": "Kufi Hat",
    "image": "/images/hats/kufi-hat.png",
    "stats": {
     "crit": 2,
     "elemental": 2
    }
   },
   {
    "name": "Lampshade Hat",
    "image": "/images/hats/lampshade-hat.png",
    "stats": {
     "elemental": 5
    }
   },
   {
    "name": "Leprechaun Hat",
    "image": "/images/hats/leprechaun-hat.png",
    "stats": {
     "health": 10,
     "armor": 5
    }
   },
   {
    "name": "Life Preserver Hat",
    "image": "/images/hats/life-preserver-hat.png",
    "stats": {
     "health": 15,
     "armor": 5
    }
   },
   {
    "name": "Lil Devil",
    "image": "/images/hats/lil-devil.png",
    "stats": {
     "speed": 9
    }
   },
   {
    "name": "Lilypad Hat",
    "image": "/images/hats/lilypad-hat.png",
    "stats": {
     "speed": 9,
     "elemental": 10
    }
   },
   {
    "name": "Mariachi Hat",
    "image": "/images/hats/mariachi-hat.png",
    "stats": {
     "armor": 10
    }
   },
   {
    "name": "Miner Hat",
    "image": "/images/hats/miner-hat.png",
    "stats": {
     "armor": 7,
     "elemental": 7
    }
   },
   {
    "name": "Moose Hat",
    "image": "/images/hats/moose-hat.png",
    "stats": {
     "speed": 2,
     "armor": 5
    }
   },
   {
    "name": "Napoleon Hat",
    "image": "/images/hats/napoleon-hat.png",
    "stats": {
     "armor": 5,
     "elemental": 5
    }
   },
   {
    "name": "Nefertiti Hat",
    "image": "/images/hats/nefertiti-hat.png",
    "stats": {
     "elemental": 10
    }
   },
   {
    "name": "Obsidian Helm",
    "image": "/images/hats/obsidian-helm.png",
    "stats": {
     "speed": 9,
     "armor": 10
    }
   },
   {
    "name": "Officer Cap",
    "image": "/images/hats/officer-cap.png",
    "stats": {
     "speed": 3,
     "armor": 7
    }
   },
   {
    "name": "Pan Hat",
    "image": "/images/hats/pan-hat.png",
    "stats": {
     "armor": 2,
     "elemental": 2
    }
   },
   {
    "name": "Pants Hat",
    "image": "/images/hats/pants-hat.png",
    "stats": {
     "speed": 6
    }
   },
   {
    "name": "Peacock Hat",
    "image": "/images/hats/peacock-hat.png",
    "stats": {
     "health": 10,
     "armor": 10,
     "elemental": 10
    }
   },
   {
    "name": "Pilgrim Hat",
    "image": "/images/hats/pilgrim-hat.png",
    "stats": {
     "speed": 1,
     "armor": 2
    }
   },
   {
    "name": "Pirate Doo Rag",
    "image": "/images/hats/pirate-doo-rag.png",
    "stats": {
     "speed": 4
    }
   },
   {
    "name": "Plunger Head",
    "image": "/images/hats/plunger-head.png",
    "stats": {
     "elemental": 2
    }
   },
   {
    "name": "Police Siren Hat",
    "image": "/images/hats/police-siren-hat.png",
    "stats": {
     "armor": 4
    }
   },
   {
    "name": "Princess Hat",
    "image": "/images/hats/princess-hat.png",
    "stats": {
     "speed": 3,
     "elemental": 7
    }
   },
   {
    "name": "Propeller Cap",
    "image": "/images/hats/propeller-cap.png",
    "stats": {
     "speed": 3
    }
   },
   {
    "name": "Puma Hat",
    "image": "/images/hats/puma-hat.png",
    "stats": {
     "armor": 10,
     "elemental": 10
    }
   },
   {
    "name": "Pumpkin Hat",
    "image": "/images/hats/pumpkin-hat.png",
    "stats": {
     "armor": 10
    }
   },
   {
    "name": "Purple Fedora",
    "image": "/images/hats/purple-fedora.png",
    "stats": {
     "speed": 1,
     "armor": 2
    }
   },
   {
    "name": "Rain Hat",
    "image": "/images/hats/rain-hat.png",
    "stats": {
     "armor": 7,
     "crit": 2
    }
   },
   {
    "name": "Rasta Hat",
    "image": "/images/hats/rasta-hat.png",
    "stats": {
     "elemental": 7
    }
   },
   {
    "name": "Rocker Hair",
    "image": "/images/hats/rocker-hair.png",
    "stats": {
     "elemental": 3
    }
   },
   {
    "name": "Rocket Hat",
    "image": "/images/hats/rocket-hat.png",
    "stats": {
     "speed": 6
    }
   },
   {
    "name": "Roundlet",
    "image": "/images/hats/roundlet.png",
    "stats": {
     "health": 5,
     "armor": 5,
     "elemental": 5
    }
   },
   {
    "name": "Runic Headband",
    "image": "/images/hats/runic-headband.png",
    "stats": {
     "health": 50,
     "speed": 9
    }
   },
   {
    "name": "Safari Hat",
    "image": "/images/hats/safari-hat.png",
    "stats": {
     "speed": 2,
     "armor": 5
    }
   },
   {
    "name": "Sailor Hat",
    "image": "/images/hats/sailor-hat.png",
    "stats": {
     "speed": 4,
     "armor": 10
    }
   },
   {
    "name": "Santa Hat",
    "image": "/images/hats/santa-hat.png",
    "stats": {
     "armor": 20
    }
   },
   {
    "name": "Sawblade Hat",
    "image": "/images/hats/sawblade-hat.png",
    "stats": {
     "elemental": 5
    }
   },
   {
    "name": "Scrumshanks Hat",
    "image": "/images/hats/scrumshanks-hat.png",
    "stats": {
     "speed": 4
    }
   },
   {
    "name": "Shark Hat",
    "image": "/images/hats/shark-hat.png",
    "stats": {
     "health": 3,
     "armor": 5
    }
   },
   {
    "name": "Showtime Hat",
    "image": "/images/hats/showtime-hat.png",
    "stats": {
     "elemental": 25
    }
   },
   {
    "name": "Silver Top Hat",
    "image": "/images/hats/bronze-top-hat.png",
    "stats": {
     "health": 3,
     "armor": 7
    }
   },
   {
    "name": "Ski Cap",
    "image": "/images/hats/ski-cap.png",
    "stats": {
     "health": 30,
     "speed": 6
    }
   },
   {
    "name": "Skullhelm",
    "image": "/images/hats/skullhelm.png",
    "stats": {
     "speed": 9,
     "crit": 10
    }
   },
   {
    "name": "Sombrero",
    "image": "/images/hats/sombrero.png",
    "stats": {
     "armor": 5,
     "crit": 3
    }
   },
   {
    "name": "Space Helmet",
    "image": "/images/hats/space-helmet.png",
    "stats": {
     "health": 30,
     "armor": 15
    }
   },
   {
    "name": "Spiked Hat",
    "image": "/images/hats/spiked-hat.png",
    "stats": {
     "armor": 7
    }
   },
   {
    "name": "Springtime Hat",
    "image": "/images/hats/springtime-hat.png",
    "stats": {
     "health": 40,
     "speed": 12,
     "elemental": 25
    }
   },
   {
    "name": "Spy Gear",
    "image": "/images/hats/spy-gear.png",
    "stats": {
     "speed": 2
    }
   },
   {
    "name": "Stone Hat",
    "image": "/images/hats/stone-hat.png",
    "stats": {
     "armor": 5
    }
   },
   {
    "name": "Stovepipe Hat",
    "image": "/images/hats/stovepipe-hat.png",
    "stats": {
     "armor": 5,
     "elemental": 5
    }
   },
   {
    "name": "Straw Hat",
    "image": "/images/hats/straw-hat.png",
    "stats": {
     "armor": 2,
     "crit": 2
    }
   },
   {
    "name": "Teeth Top Hat",
    "image": "/images/hats/bronze-top-hat.png",
    "stats": {
     "armor": 25,
     "elemental": 20
    }
   },
   {
    "name": "The Outsider",
    "image": "/images/hats/the-outsider.png",
    "stats": {
     "health": 8,
     "elemental": 7
    }
   },
   {
    "name": "Tiger Skin Cap",
    "image": "/images/hats/tiger-skin-cap.png",
    "stats": {
     "speed": 6,
     "armor": 10,
     "elemental": 15
    }
   },
   {
    "name": "Tiki Hat",
    "image": "/images/hats/tiki-hat.png",
    "stats": {
     "elemental": 10
    }
   },
   {
    "name": "Top Hat",
    "image": "/images/hats/top-hat.png",
    "stats": {
     "armor": 5
    }
   },
   {
    "name": "Toy Soldier Hat",
    "image": "/images/hats/toy-soldier-hat.png",
    "stats": {
     "speed": 2
    }
   },
   {
    "name": "Tree Branch",
    "image": "/images/hats/tree-branch.png",
    "stats": {
     "health": 30
    }
   },
   {
    "name": "Tricorn Hat",
    "image": "/images/hats/tricorn-hat.png",
    "stats": {
     "armor": 15
    }
   },
   {
    "name": "Trojan Helmet",
    "image": "/images/hats/trojan-helmet.png",
    "stats": {
     "armor": 10
    }
   },
   {
    "name": "Tropical Turban",
    "image": "/images/hats/tropical-turban.png",
    "stats": {
     "speed": 2,
     "elemental": 5
    }
   },
   {
    "name": "Trucker Hat",
    "image": "/images/hats/trucker-hat.png",
    "stats": {
     "armor": 25
    }
   },
   {
    "name": "Turban",
    "image": "/images/hats/turban.png",
    "stats": {
     "armor": 5
    }
   },
   {
    "name": "Turkey Hat",
    "image": "/images/hats/turkey-hat.png",
    "stats": {
     "health": 50
    }
   },
   {
    "name": "UFO Hat",
    "image": "/images/hats/ufo-hat.png",
    "stats": {
     "health": 40,
     "speed": 9,
     "elemental": 15
    }
   },
   {
    "name": "Umbrella Hat",
    "image": "/images/hats/umbrella-hat.png",
    "stats": {
     "armor": 20
    }
   },
   {
    "name": "Unicorn Hat",
    "image": "/images/hats/unicorn-hat.png",
    "stats": {
     "armor": 12
    }
   },
   {
    "name": "Volcano Hat",
    "image": "/images/hats/volcano-hat.png",
    "stats": {
     "health": 50,
     "speed": 15,
     "armor": 25
    }
   },
   {
    "name": "Wabbit Ears",
    "image": "/images/hats/wabbit-ears.png",
    "stats": {
     "speed": 5,
     "armor": 12
    }
   },
   {
    "name": "Whirlwind Diadem",
    "image": "/images/hats/whirlwind-diadem.png",
    "stats": {
     "health": 30,
     "speed": 9,
     "armor": 10
    }
   },
   {
    "name": "Winged Hat",
    "image": "/images/hats/winged-hat.png",
    "stats": {
     "speed": 12
    }
   },
   {
    "name": "Wizard Hat",
    "image": "/images/hats/wizard-hat.png",
    "stats": {
     "elemental": 25
    }
   },
   {
    "name": "Zombeanie",
    "image": "/images/hats/zombeanie.png",
    "stats": {
     "health": 40
    }
   }
  ]
 }
];

// Trap Team's own hats (legacy hats from earlier games are listed in those games' tabs).
const trapTeamHatStats: [string, Partial<Record<Stat, number>>][] = [
  ["Storm Hat", { crit: 5, speed: 8 }], ["Turtle Hat", { armor: 7 }], ["Melon Hat", { elemental: 5 }],
  ["Bucket Hat", { armor: 5 }], ["Weather Vane Hat", { armor: 25 }], ["Sleuth Hat", { crit: 7 }],
  ["Hedgehog Hat", { speed: 2, elemental: 2 }], ["Skipper Hat", { armor: 5 }], ["Paperboy Hat", { speed: 4 }],
  ["Horns Be With You Hat", { elemental: 7 }], ["Hunting Hat", { crit: 2, armor: 2 }], ["Eggshell Hat", { armor: 25 }],
  ["Parrot Nest", { speed: 7 }], ["Ceiling Fan Hat", { crit: 5, armor: 5 }], ["Daisy Crown", { crit: 5, speed: 2 }],
  ["Juicer Hat", { armor: 13, speed: 5 }], ["Colander Hat", { armor: 10 }], ["Scooter Hat", { elemental: 10 }],
  ["Steampunk Hat", { armor: 17 }], ["Imperial Hat", { armor: 2 }], ["Metal Fin Hat", { crit: 12 }],
  ["Shadow Ghost Hat", { crit: 20, armor: 7 }], ["Night Cap", { crit: 25 }], ["Clown Classic Hat", { elemental: 20 }],
  ["Dragon Skull", { crit: 5, armor: 10 }], ["Synchronized Swimming Cap", { crit: 10, armor: 10 }],
  ["Old-Time Movie Hat", { elemental: 15 }], ["Rugby Hat", { crit: 7, speed: 3 }], ["Garrison Hat", { armor: 20 }],
  ["Mountie Hat", { armor: 15 }], ["Volcano Island Hat", { crit: 15 }], ["Rubber Glove Hat", { crit: 12, armor: 12 }],
  ["Candle Hat", { elemental: 25 }], ["Trash Lid", { armor: 10, elemental: 10 }], ["Shower Cap", { speed: 6 }],
  ["Clown Bowler Hat", { crit: 20 }], ["Lil' Elf Hat", { speed: 8 }], ["Bobby", { armor: 20, elemental: 7 }],
  ["Alarm Clock Hat", { armor: 10, speed: 4 }], ["Kokoshnik", { elemental: 30 }],
  ["Extreme Viking Hat", { crit: 15, elemental: 10 }], ["Tin Foil Hat", { armor: 10, elemental: 15 }],
  ["Kepi Hat", { crit: 25 }], ["Nurse Hat", { armor: 30 }], ["Cubano Hat", { speed: 7, elemental: 7 }],
  ["Planet Hat", { speed: 10 }], ["Monday Hat", { crit: 10, elemental: 10 }], ["William Tell Hat", { crit: 25 }],
  ["Radar Hat", { crit: 5, armor: 15 }], ["Pyramid Hat", { crit: 20, armor: 10 }],
  ["Desert Crown", { elemental: 27 }], ["Batter Up Hat", { crit: 15, armor: 12 }], ["Beetle Hat", { armor: 30 }],
  ["Classic Pot Hat", { armor: 30 }], ["Crazy Light Bulb Hat", { speed: 12 }], ["Brain Hat", { elemental: 37 }],
  ["Brainiac Hat", { crit: 15, speed: 6 }], ["Wizard Hat", { crit: 10, speed: 10 }],
  ["Candy Cane Hat", { crit: 20, armor: 20, speed: 10 }],
  ["Bronze Arkeyan Helm", { crit: 20, armor: 15, speed: 4 }],
  ["Silver Arkeyan Helm", { crit: 30, armor: 17, speed: 6 }],
  ["Gold Arkeyan Helm", { crit: 37, armor: 20, speed: 8 }],
  ["Rainbow Hat", { crit: 42, armor: 25, speed: 10 }], ["Bellhop Hat", { elemental: 5 }],
  ["Flight Attendant Hat", { crit: 5 }], ["Miniature Skylands Hat", { speed: 4 }], ["Pork Pie Hat", { crit: 10 }],
  ["Rude Boy Hat", { armor: 10 }], ["Palm Hat", { elemental: 10 }], ["Croissant Hat", { armor: 15 }],
  ["Tribal Hat", { crit: 15 }], ["Sherpa Hat", { elemental: 15 }], ["Toucan Hat", { armor: 10, speed: 4 }],
  ["Molekin Mountain Hat", { elemental: 25 }], ["Wooden Hat", { crit: 17, armor: 5 }],
  ["Raver Hat", { armor: 5, speed: 8 }], ["Shire Hat", { armor: 5, speed: 9 }],
  ["Core of Light Hat", { crit: 12, speed: 8 }], ["Medieval Bard Hat", { armor: 32 }], ["Mongol Hat", { crit: 32 }],
  ["Model Home Hat", { crit: 20, speed: 8 }], ["Octavius Cloptimus Hat", { speed: 15 }],
  ["Sheepwrecked Hat", { crit: 37 }], ["Ice Cream Hat", { speed: 20 }],
  ["Cornucopia Hat", { speed: 2, elemental: 15 }], ["Carnival Hat", { crit: 10, speed: 4 }],
  ["Gondolier Hat", { armor: 5, elemental: 10 }], ["Cycling Hat", { speed: 8, elemental: 7 }],
  ["Coconut Hat", { armor: 21, speed: 3 }], ["Medic Hat", { armor: 23 }], ["Outback Hat", { speed: 6 }],
  ["Dark Helm", { crit: 35 }], ["Lighthouse Beacon Hat", { armor: 23, speed: 4 }],
  ["Light Bulb Hat", { crit: 17, speed: 4 }], ["Firefly Jar", { armor: 30 }], ["Bat Hat", { crit: 22, speed: 4 }],
  ["Eye of Kaos Hat", { elemental: 22 }],
];

const existingHatImages = new Map(GAMES.flatMap((game) => game.hats.map((hat) => [hat.name, hat.image] as const)));
GAMES.push({
  id: "trap",
  title: "Trap Team",
  year: 2014,
  cover: "",
  hats: trapTeamHatStats.map(([name, stats]) => ({ name, image: existingHatImages.get(name) ?? null, stats })),
});
