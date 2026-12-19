import {
  AppWindow,
  Focus,
  Move,
  Music,
  Search,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "./site";

/* ------------------------------------------------------------------ */
/* Notch demo records (copied from the prototype)                      */
/* ------------------------------------------------------------------ */

export type DemoRecord = {
  name: string;
  artist: string;
  /** Accent color used for the glow and equalizer bars. */
  accent: string;
  /** CSS gradient used for the artwork. */
  art: string;
};

export const demoRecords: DemoRecord[] = [
  {
    name: "Afterglow Drive",
    artist: "Kaito Rune",
    accent: "#4f7bff",
    art: "linear-gradient(135deg,#1c1670,#4f7bff 60%,#f58a9a)",
  },
  {
    name: "Midnight Loop",
    artist: "Lowtide",
    accent: "#ff5a4d",
    art: "linear-gradient(135deg,#4a0a1c,#ff5a4d 55%,#ffa03c)",
  },
  {
    name: "Static Bloom",
    artist: "Vera Null",
    accent: "#28d9a0",
    art: "linear-gradient(135deg,#033a3a,#28d9a0 60%,#8be836)",
  },
  {
    name: "Glass Hours",
    artist: "Kaito Rune",
    accent: "#c657f0",
    art: "linear-gradient(135deg,#2a0a55,#c657f0 55%,#ff5ab4)",
  },
];

/* ------------------------------------------------------------------ */
/* Features                                                            */
/* `body` is the exact prototype copy. `details` only restates what    */
/* that copy already says, split into points.                          */
/* ------------------------------------------------------------------ */

export type Feature = {
  tag: string;
  title: string;
  body: string;
  details: string[];
  icon: LucideIcon;
};

export const features: Feature[] = [
  {
    tag: "Media",
    title: "Colors that follow your music",
    body: "When a page plays media, the notch turns into a compact player and takes its accent from the artwork. Blue album, blue glow.",
    details: [
      "Turns into a compact player when a page plays media",
      "Takes its accent from the artwork",
      "Blue album, blue glow",
    ],
    icon: Music,
  },
  {
    tag: "Player",
    title: "Real controls, synced lyrics",
    body: "Play, seek, volume, repeat, and previous/next where the site supports them. Lyrics are opt-in and only fetched when you ask.",
    details: [
      "Play, seek, volume, repeat, and previous/next where the site supports them",
      "Lyrics are opt-in and only fetched when you ask",
    ],
    icon: SlidersHorizontal,
  },
  {
    tag: "Tabs",
    title: "Control it from any tab",
    body: "Pause from a different tab, or click the artwork to jump straight back to the one that is playing.",
    details: [
      "Pause from a different tab",
      "Click the artwork to jump straight back to the tab that is playing",
    ],
    icon: AppWindow,
  },
  {
    tag: "Notchland",
    title: "Search and commands",
    body: "Search the web, run commands like /open, /newtab and /block, and open apps without leaving the page.",
    details: [
      "Search the web",
      "Run commands like /open, /newtab and /block",
      "Open apps without leaving the page",
    ],
    icon: Search,
  },
  {
    tag: "Focus",
    title: "Focus Mode",
    body: "List the sites that pull you off track. DSN replaces them with a calm page. Turn on strict mode if you mean it.",
    details: [
      "List the sites that pull you off track",
      "DSN replaces them with a calm page",
      "Turn on strict mode if you mean it",
    ],
    icon: Focus,
  },
  {
    tag: "Yours",
    title: "Put it anywhere",
    body: "Top, bottom, left, right, or drag it anywhere. Switch to true black for OLED screens.",
    details: [
      "Top, bottom, left, right, or drag it anywhere",
      "Switch to true black for OLED screens",
    ],
    icon: Move,
  },
];

/* ------------------------------------------------------------------ */
/* Install                                                             */
/* ------------------------------------------------------------------ */

export const installIntro = {
  heading: "Install in about a minute.",
  lede: "Works in Chrome, Edge, Brave and other Chromium browsers.",
};

export const installSteps = [
  { title: "Download", body: "Get the DSN .zip and unzip it somewhere permanent." },
  { title: "Open extensions", body: "Go to chrome://extensions and turn on Developer mode." },
  { title: "Load unpacked", body: "Pick the unzipped folder that contains manifest.json." },
  { title: "Refresh a tab", body: "Hover the notch at the top. New tabs open Notchland." },
];

/* ------------------------------------------------------------------ */
/* Privacy                                                             */
/* ------------------------------------------------------------------ */

export const privacyIntro = {
  heading: "Private by design.",
  lede: "DSN has no accounts and no analytics. Your settings and library stay in your browser.",
};

export const privacyPoints = [
  "No account needed",
  "No analytics",
  "Stays on your device",
  "Lyrics are opt-in",
];

/* ------------------------------------------------------------------ */
/* Docs                                                                */
/* Every answer restates something the site already says.              */
/* ------------------------------------------------------------------ */

export const commands = ["/open", "/newtab", "/block"];

export const faqs = [
  {
    q: "Which browsers does DSN work in?",
    a: "Chrome, Edge, Brave and other Chromium browsers.",
  },
  {
    q: "How do I install DSN?",
    a: "Get the DSN .zip and unzip it somewhere permanent. Go to chrome://extensions and turn on Developer mode. Choose Load unpacked and pick the unzipped folder that contains manifest.json. Then refresh a tab.",
  },
  {
    q: "Do I need an account?",
    a: "No. DSN has no accounts.",
  },
  {
    q: "Does DSN collect analytics?",
    a: "No. DSN has no analytics.",
  },
  {
    q: "Where are my settings and library stored?",
    a: "Your settings and library stay in your browser.",
  },
  {
    q: "Are lyrics fetched automatically?",
    a: "No. Lyrics are opt-in and only fetched when you ask.",
  },
  {
    q: "What is Focus Mode?",
    a: "You list the sites that pull you off track and DSN replaces them with a calm page. Turn on strict mode if you mean it.",
  },
  {
    q: "Where can I put the notch?",
    a: "Top, bottom, left, right, or drag it anywhere. You can also switch to true black for OLED screens.",
  },
];

/* ------------------------------------------------------------------ */
/* Changelog                                                           */
/* Add real release notes here. Nothing is invented: the only verified */
/* release information is the current version in config/site.ts.       */
/* ------------------------------------------------------------------ */

export type Release = {
  version: string;
  label?: string;
  date?: string;
  notes: string[];
};

export const releases: Release[] = [
  {
    version: siteConfig.version,
    label: `${siteConfig.edition} edition, current version`,
    notes: [],
  },
];
