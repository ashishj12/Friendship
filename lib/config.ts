/**
 * ============================================================
 * FRIENDSHIP DAY — CENTRAL CONFIGURATION
 * ============================================================
 * Edit this file to personalize the entire experience.
 * Replace photos in public/images/, music in public/music/.
 */

export const siteConfig = {
  /** Her name — used in captions and credits */
  friendName: "My Best Friend",

  /** Your name — used in credits */
  yourName: "Me",

  /** Opening intro lines */
  intro: {
    line1: "Every beautiful friendship has a story.",
    line2: "This one is ours.",
  },

  /** Hero section quote overlay */
  heroQuote: "Some souls just understand each other without words.",

  /** Loading screen text */
  loadingText: "Loading Memories...",

  /** Memory timeline — one entry per photo (uses images from config) */
  memories: [
    {
      caption:
        "The day everything changed — when we became more than strangers.",
      subtitle: "Chapter One",
    },
    {
      caption:
        "Late night talks, endless laughter, and secrets we'll never tell.",
      subtitle: "Chapter Two",
    },
    {
      caption:
        "Every adventure with you feels like a scene from our own movie.",
      subtitle: "Chapter Three",
    },
    {
      caption: "You turned ordinary moments into extraordinary memories.",
      subtitle: "Chapter Four",
    },
    {
      caption: "Through every storm, you've been my sunshine.",
      subtitle: "Chapter Five",
    },
    {
      caption: "Here's to a thousand more chapters together.",
      subtitle: "Forever",
    },
  ],

  /** Polaroid cards — text revealed on hover */
  polaroids: [
    { text: "That time we couldn't stop laughing 😂" },
    { text: "Our favorite spot — always us" },
    { text: "Midnight cravings & midnight talks" },
    { text: "You make everything better ✨" },
    { text: "Partners in crime since day one" },
    { text: "This smile — my favorite view" },
  ],

  /** Hidden messages revealed when clicking the heart */
  heartMessages: [
    "You are the most genuine soul I've ever known.",
    "Thank you for always believing in me.",
    "Your laugh is my favorite sound in the world.",
    "I'm grateful for every single moment with you.",
    "You make life feel like magic.",
    "Forever grateful you chose me as your friend. ❤️",
  ],

  /** The heartfelt letter — edit freely */
  letter: {
    greeting: "Dear Best Friend,",
    paragraphs: [
      "From the very first conversation, I knew you were someone special. You walked into my life and made everything brighter, funnier, and infinitely more meaningful.",
      "You've been my confidante, my partner in crime, my shoulder to lean on, and the person who makes even the most ordinary days feel extraordinary.",
      "On this Friendship Day, I want you to know that you are cherished beyond words. You are the kind of friend people spend their whole lives searching for — and I'm the lucky one who found you.",
      "Thank you for every laugh, every tear, every late-night talk, and every adventure. Here's to us — today, tomorrow, and always.",
    ],
    closing: "With all my love,",
    signature: "Your Forever Friend ❤️",
  },

  /** Final mosaic message */
  finaleMessage: "Happy Friendship Day",

  /** End credits */
  credits: {
    cast: [
      { role: "The Most Amazing Best Friend", name: "❤️" },
      { role: "The Lucky Friend", name: "Me" },
    ],
    crew: [
      { role: "Directed By", name: "Friendship" },
      { role: "Produced By", name: "Memories" },
      { role: "Written By", name: "Our Hearts" },
      { role: "Starring", name: "Us" },
      { role: "Special Thanks", name: "Every Moment Together" },
    ],
  },

  /** Background music path (place your .mp3 in public/music/) */
  musicPath: "/music/background.mp3",
};

/**
 * Image filenames in public/images/
 * Add your photos here — the app loads them dynamically.
 * Supported: .jpg, .jpeg, .png, .webp, .gif, .svg
 *
 * REPLACE THESE with your actual photo filenames (e.g. photo-1.jpg)
 * Placeholder SVGs are included for preview — swap them with real photos.
 */
export const imageFilenames: string[] = [];

/** Build full public paths from filenames (images removed) */
export function getImagePaths(): string[] {
  return [];
}

/** Get image path by index — returns empty string when images removed */
export function getImage(_index: number): string {
  return "";
}
