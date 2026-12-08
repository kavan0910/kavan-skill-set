// ─────────────────────────────────────────────────────────────
// Hire-Me Motion Reel: the ONLY file you normally edit.
// Swap brand, copy, media and music here; the timeline re-flows
// from bpm + musicStart automatically.
// ─────────────────────────────────────────────────────────────

export const reel = {
  brand: {
    /** Company you are pitching (appears in the hook caption, search page and outro). */
    name: 'Lumen',
    /** Four brand hues: drive every gradient, glow, ring, tile and icon. */
    colors: ['#4C8DF6', '#F0544F', '#F9C23C', '#2DBE6C'] as [string, string, string, string],
    /** Secondary accent for the "teal" device section. */
    accent: '#1ED6B0',
    /** Optional logo in public/ (svg/png). null → multicolour wordmark + ring mark. */
    logo: null as string | null,
  },

  hook: {
    /** Your selfie clip in public/ (9:16, ~3s, you looking down / at camera). null → placeholder. */
    video: null as string | null,
    /** Two-line serif caption. {brand} is replaced. */
    caption: ['{brand} will you hire me', 'your video editor?'],
    /** Seconds the hook holds before the music drop. */
    seconds: 3.07,
  },

  /** Name used in assistant greetings ("Hi Jordan"). */
  user: 'Jordan',

  /** Product copy shown in the UI moments. Re-skin for the target company's real products. */
  copy: {
    prompt: 'Ask anything',
    imagine: 'Help me imagine a trip to Alaska',
    greeting: "Hi {user}, what's on your mind?",
    create: 'Create',
    assistant: 'Ask {brand}',
    notification: 'Preparing your trip to Alaska',
    crafting: 'Crafting your itinerary…',
    aiChip: '{brand} AI',
    mailApp: 'Mail',
    question: 'What date is my flight to Fairbanks?',
    status: ['Reviewing your request…', 'Scanning your inbox…'],
    answer: 'Your trip is set for March 15 to 22.',
    confirmation: 'Booking confirmation: your flight to Fairbanks',
    chips: ['Generate', 'Templates', 'Entrance', 'Find', 'Tune', 'Animate', 'Remix', 'Share'],
  },

  /** Optional images in public/ for the colour-pop beat (4). null → procedural art. */
  popImages: [null, null, null, null] as (string | null)[],

  music: {
    /** BGM in public/ (null = silent render; hook clip audio still plays). */
    bgm: null as string | null,
    /** Measured tempo of the BGM (librosa). The reference reel is ~112 BPM. */
    bpm: 112,
    /** Seconds into the BGM file where beat 0 (the drop) is. */
    offset: 0,
    volume: 0.9,
  },
};

export const fill = (s: string) => s.replaceAll('{brand}', reel.brand.name).replaceAll('{user}', reel.user);
