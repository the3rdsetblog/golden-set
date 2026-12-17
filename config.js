// Golden Set settings. Change values here and every page picks them up.
// Nothing secret goes in this file: the site is public. Answers live only in the private database.
window.GS_CONFIG = {
  name: "Golden Set",
  tagline: "Find the answer nobody else thinks of.",
  promptsPerDay: 7,
  retriesAllowed: true, // players can keep guessing until the clock runs out
  secondsPerPrompt: 25,

  // Database address and PUBLIC key. Safe to publish: it can only call the game functions, never read answers.
  supabaseUrl: "https://degjeiukjrcqppiewzho.supabase.co",
  supabaseKey: "sb_publishable_oKmCGEWMPCdf9OkYLhe4bw_b9N6GMAt",

  // Your rating for the day's total score (out of 700), best first. Rename anything here.
  ratings: [
    { min: 450, name: "Golden Set",  line: "Untouchable. Frame this one." },
    { min: 300, name: "Tour pro",    line: "Deep cuts. Seriously impressive." },
    { min: 200, name: "Varsity",     line: "You know your tennis." },
    { min: 100, name: "Club player", line: "Solid rally. Room to climb." },
    { min: 0,   name: "Ball kid",    line: "Everyone starts somewhere. New set tomorrow." }
  ],

  // Follow card on the score screen.
  instagram: { handle: "the3rdsetblog", url: "https://www.instagram.com/the3rdsetblog/" },

  // Rarity tiers, rarest first. "under" = share of correct answers (in %) must be below this.
  // The last tier catches everything else.
  tiers: [
    { name: "Golden set", under: 0.5, points: 100 },
    { name: "Tweener",    under: 2,   points: 85 },
    { name: "Drop shot",  under: 4,   points: 60 },
    { name: "Sharp angle", under: 7,  points: 45 },
    { name: "Slice",      under: 10,  points: 30 },
    { name: "Kick serve", under: 20,  points: 15 },
    { name: "Baseline",   under: Infinity, points: 10 }
  ]
};
