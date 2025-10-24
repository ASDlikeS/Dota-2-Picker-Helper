import type { Hero } from "./interfaces/heroes";

export const heroes: Hero[] = [
  {
    id: 1,
    name: "Alchemist",
    counters: [
      "medusa",
      "wraith_king",
      "elder_titan",
      "templar_assassin",
      "enigma",
    ],
    counteredBy: ["timbersaw", "doom", "slark", "batrider", "anti-mage"],
  },
  {
    id: 2,
    name: "Axe",
    counters: [
      "phantom_lancer",
      "anti-mage",
      "broodmother",
      "terrorblade",
      "troll_warlord",
    ],
    counteredBy: ["abaddon", "timbersaw", "tiny", "batrider", "pudge"],
  },
  {
    id: 3,
    name: "Bristleback",
    counters: ["lycan", "brewmaster", "visage", "arc_warden", "elder_titan"],
    counteredBy: [
      "slark",
      "viper",
      "anti-mage",
      "juggernaut",
      "legion_commander",
    ],
  },
  {
    id: 4,
    name: "Centaur Warrunner",
    counters: [
      "bloodseeker",
      "medusa",
      "wraith_king",
      "sand_king",
      "phantom_lancer",
    ],
    counteredBy: [
      "ember_spirit",
      "undying",
      "bristleback",
      "witch_doctor",
      "templar_assassin",
    ],
  },
  {
    id: 5,
    name: "Chaos Knight",
    counters: [
      "bloodseeker",
      "slardar",
      "lifestealer",
      "wraith_king",
      "faceless_void",
    ],
    counteredBy: [
      "sand_king",
      "naga_siren",
      "phantom_lancer",
      "dark_seer",
      "underlord",
    ],
  },
  {
    id: 6,
    name: "Clockwerk",
    counters: ["slark", "razor", "spirit_breaker", "elder_titan", "medusa"],
    counteredBy: [
      "meepo",
      "huskar",
      "phantom_lancer",
      "storm_spirit",
      "queen_of_pain",
    ],
  },
  {
    id: 7,
    name: "Dawnbreaker",
    counters: [
      "bloodseeker",
      "legion_commander",
      "naga_siren",
      "wraith_king",
      "chaos_knight",
    ],
    counteredBy: [
      "silencer",
      "bristleback",
      "nyx_assassin",
      "morphling",
      "phoenix",
    ],
  },
  {
    id: 8,
    name: "Doom",
    counters: [
      "elder_titan",
      "brewmaster",
      "keeper_of_the_light",
      "bane",
      "lycan",
    ],
    counteredBy: ["medusa", "luna", "anti-mage", "rubick", "nature_prophet"],
  },
  {
    id: 9,
    name: "Dragon Knight",
    counters: ["bloodseeker", "wraith_king", "sven", "slardar", "puck"],
    counteredBy: ["chen", "viper", "dark_seer", "terrorblade", "muerta"],
  },
  {
    id: 10,
    name: "Earth Spirit",
    counters: ["drow_ranger", "sniper", "dark_seer", "razor", "nature_prophet"],
    counteredBy: ["huskar", "kez", "tidehunter", "abaddon", "bane"],
  },
  {
    id: 11,
    name: "Earthshaker",
    counters: [
      "broodmother",
      "meepo",
      "phantom_lancer",
      "naga_siren",
      "anti-mage",
    ],
    counteredBy: ["templar_assassin", "huskar", "viper", "tiny", "gyrocopter"],
  },
  {
    id: 12,
    name: "Elder Titan",
    counters: ["meepo", "beastmaster", "undying", "abaddon", "io"],
    counteredBy: ["chen", "dark_seer", "lycan", "naga_siren", "omniknight"],
  },
  {
    id: 13,
    name: "Huskar",
    counters: [
      "anti-mage",
      "ember_spirit",
      "queen_of_pain",
      "pangolier",
      "lone_druid",
    ],
    counteredBy: [
      "ancient_apparation",
      "viper",
      "naga_siren",
      "chen",
      "phantom_assassin",
    ],
  },
  {
    id: 14,
    name: "Kunkka",
    counters: [
      "meepo",
      "phantom_lancer",
      "beastmaster",
      "chaos_knight",
      "medusa",
    ],
    counteredBy: [
      "lifestealer",
      "juggernaut",
      "venomancer",
      "undying",
      "huskar",
    ],
  },
  {
    id: 15,
    name: "Legion Commander",
    counters: [
      "anti-mage",
      "bloodseeker",
      "meepo",
      "queen_of_pain",
      "ember_spirit",
    ],
    counteredBy: [
      "winter_wyvern",
      "monkey_king",
      "chaos_knight",
      "dawnbreaker",
      "tusk",
    ],
  },
  {
    id: 16,
    name: "Lifestealer",
    counters: ["bloodseeker", "sand_king", "kunkka", "techies", "wraith_king"],
    counteredBy: ["chen", "chaos_knight", "morphling", "naga_siren", "razor"],
  },
  {
    id: 17,
    name: "Lycan",
    counters: [
      "elder_titan",
      "arc_warden",
      "keeper_of_the_light",
      "bane",
      "brewmaster",
    ],
    counteredBy: [
      "chen",
      "naga_siren",
      "dark_seer",
      "bristleback",
      "tidehunter",
    ],
  },
  {
    id: 18,
    name: "Marc",
    counters: [
      "slark",
      "drow_ranger",
      "sniper",
      "spirit_breaker",
      "windranger",
    ],
    counteredBy: [
      "lifestealer",
      "queen_of_pain",
      "phantom_lancer",
      "anti-mage",
      "kez",
    ],
  },
  {
    id: 20,
    name: "Night Stalker",
    counters: [
      "puck",
      "slark",
      "skywrath_mage",
      "ember_spirit",
      "storm_spirit",
    ],
    counteredBy: [
      "beastmaster",
      "terrorblade",
      "broodmother",
      "bloodseeker",
      "naga_siren",
    ],
  },
  {
    id: 21,
    name: "Ogre Magi",
    counters: [],
    counteredBy: [],
  },
  {
    id: 22,
    name: "Omniknight",
    counters: [],
    counteredBy: [],
  },
  {
    id: 23,
    name: "Phoenix",
    counters: [],
    counteredBy: [],
  },
  {
    id: 24,
    name: "Primal Beast",
    counters: [],
    counteredBy: [],
  },
  {
    id: 25,
    name: "Pudge",
    counters: [],
    counteredBy: [],
  },
  {
    id: 26,
    name: "Slardar",
    counters: [],
    counteredBy: [],
  },
  {
    id: 27,
    name: "Spirit Breaker",
    counters: [],
    counteredBy: []
  },
  {
    id: 28,
    name: "Sven",
    counters: [],
    counteredBy: []
  },
  {
    id: 29,
    name: "Tidehunter",
    counters: [],
    counteredBy: []
  },
  {
    id: 30,
    name: "Timbersaw",
    counters: [],
    counteredBy:[]
  },
  {
    id:31,
    name: "Tiny",
    counters: [],
    counteredBy: []
  },
  {
    id: 32,
    name: "Treant Protector",
    counters: [],
    counteredBy: []
  },
  {
    id: 33,
    name: "Tusk",
    counters: [],
    counteredBy: []
  },
  {
    id: 34,
    name: "Underlord",
    counters: [],
    counteredBy: []
  },
  {
    id: 35,
    name: "Undying",
    counters: [],
    counteredBy: []
  },
  {
    id: 36,
    name: "Wraith King",
    counters: [],
    counteredBy: []
  },
  {
    id: 37,
    name: "Anti-Mage",
    counters: [],
    counteredBy: []
  },
  {
    id: 38,
  name: 
  }
];
