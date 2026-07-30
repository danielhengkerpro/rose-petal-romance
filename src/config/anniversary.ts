// ─────────────────────────────────────────────────────────────
//  CUSTOMIZE EVERYTHING HERE
// ─────────────────────────────────────────────────────────────
export const config = {
  coupleName1: "Aria",
  coupleName2: "Julian",
  pinCode: "1234",
  pinHint: "Our first date (MMDD)",
  relationshipStartDate: "2024-01-15",
  heroTitle: "Happy Anniversary",
  heroSubtitle: "To the love of my life",
  musicURL: "/music.mp3",

  petalSettings: {
    enabled: true,
    count: 26, // fewer, larger flowers falling from above
    reducedMotion: false, // true = respect prefers-reduced-motion
  },

  timelineEvents: [
    {
      date: "Jan 15, 2024",
      title: "First Date",
      description:
        "Candlelight, a table by the window, and a conversation that refused to end. I knew before dessert.",
    },
    {
      date: "Feb 14, 2024",
      title: "First Valentine's",
      description:
        "A single rose, a handwritten letter, and rain on the windows. Perfectly, quietly ours.",
    },
    {
      date: "Apr 20, 2024",
      title: "First Trip",
      description:
        "Salt air, a borrowed map, and getting joyfully lost in every little coastal town.",
    },
    {
      date: "Jun 10, 2024",
      title: "Six Months",
      description:
        "Half a year of your laugh becoming the sound I look for in every room.",
    },
  ],

  heartPhotos: Array.from(
    { length: 18 },
    (_, i) => `https://picsum.photos/seed/rose-love-${i + 1}/600/600`,
  ),

  messages: [
    "Every moment with you feels like a beautiful dream I never want to wake from.",
    "You are my today, and all of my tomorrows.",
    "Thank you for being my partner in everything — the ordinary and the extraordinary.",
    "With you, I've found my forever home.",
  ],

  finalMessage:
    "However many years we're given, I would choose you in every one of them.",
};

export type TimelineEvent = (typeof config.timelineEvents)[number];
