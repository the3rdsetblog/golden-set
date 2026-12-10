// Golden Set settings. Change values here and every page picks them up.
// Nothing secret goes in this file: the site is public. Answers live only in the private database.
window.GS_CONFIG = {
  name: "Golden Set",
  tagline: "Find the answer nobody else thinks of.",
  promptsPerDay: 7,
  retriesAllowed: true, // players can keep guessing until the clock runs out
  secondsPerPrompt: 25,

  // Rarity tiers, rarest first. "under" = share of correct answers (in %) must be below this.
  // The last tier catches everything else.
  tiers: [
    { name: "Golden set", under: 0.5, points: 100 },
    { name: "Tweener",    under: 2,   points: 85 },
    { name: "Drop shot",  under: 5,   points: 60 },
    { name: "Slice",      under: 10,  points: 30 },
    { name: "Kick serve", under: 20,  points: 15 },
    { name: "Baseline",   under: Infinity, points: 10 }
  ]
};
