// Design tokens: "midnight-aurora" palette with baseline-34 concentric corner radii.

// Concentric corner radii: inner = outer − inset, so nested curves share a centre.
export const R = { card: 34, pad: 20, inset: 8, cell: 2 };
R.tile = R.card - R.pad; // 14
R.chip = R.tile - R.inset; // 6

// Each SVG carries a transparent gutter, so neighbouring tiles meet with a 2·GUT gap.
export const GUT = 8;
// README widths are fractions of a 900-unit row.
export const SLOT = { full: 900, half: 450, third: 300, quarter: 225 };
export const W = Object.fromEntries(Object.entries(SLOT).map(([k, v]) => [k, v - GUT * 2]));
// One content inset per card width. Every text edge, tile grid and chart inside a card snaps to it.
export const PAD = { hero: 40, full: 32, half: 28, third: 24, quarter: 16 };

// Midnight Aurora palette (Hybrid Emerald + Cobalt + Indigo on Midnight Slate).
export const PAL = {
  ink: "#0B1120",
  paper: "#F4F6FB",
  navy: "#1E3A8A",
  coral: "#34D399",
  teal: "#60A5FA",
  sand: "#818CF8",
  sky: "#93C5FD",
  blush: "#A7F3D0",
  deep: "#0F2933",
};

// Loud cards: one saturated signature colour each, identical in light and dark mode.
export const LOUD = {
  hero: { bg: "#0B1120", fg: "#F4F6FB", sub: "#CBD5E1", accent: "#34D399", alt: "#818CF8", pillBg: "#1E293B", pillStroke: "#334155" },
  stats: { bg: "#2563EB", fg: "#F8FAFC", sub: "#EFF6FF", accent: "#6EE7B7", alt: "#93C5FD" },
  activity: { bg: "#10B981", fg: "#0B1120", sub: "#022C22", accent: "#1E3A8A", alt: "#F4F6FB", ringTrack: "#059669" },
  languages: { bg: "#312E81", fg: "#F8FAFC", sub: "#E0E7FF", accent: "#60A5FA", alt: "#34D399" },
  years: { bg: "#E0E7FF", fg: "#0B1120", sub: "#312E81", accent: "#065F46", alt: "#1E3A8A" },
  oss: { bg: "#F4F6FB", fg: "#0B1120", sub: "#334155", accent: "#4F46E5", alt: "#10B981", ringTrack: "#CBD5E1" },
  lab: { bg: "#0F2933", fg: "#F4F6FB", sub: "#CBD5E1", accent: "#6EE7B7", alt: "#818CF8", tileBg: "#0B1120", tileStroke: "#1E4B5A" },
  footer: { bg: "#0B1120", fg: "#F4F6FB", sub: "#CBD5E1", accent: "#60A5FA", alt: "#34D399", muted: "#94A3B8" },
};

export const THEMES = {
  light: { name: "light", surface: "#F4F6FB", stroke: "#CBD5E1", tile: "#FFFFFF", text: "#0B1120", muted: "#334155", faint: "#475569", track: "#E2E8F0" },
  dark: { name: "dark", surface: "#0F172A", stroke: "#1E293B", tile: "#17223B", text: "#F4F6FB", muted: "#CBD5E1", faint: "#94A3B8", track: "#1E293B" },
};

// Calm-card accents: emerald (#065F46 / #34D399), cobalt (#1D4ED8 / #60A5FA), indigo (#4338CA / #818CF8).
export const GROUP = {
  ai: { shape: "#10B981", light: "#065F46", dark: "#34D399" },
  int: { shape: "#2563EB", light: "#1D4ED8", dark: "#60A5FA" },
  ops: { shape: "#6366F1", light: "#4338CA", dark: "#818CF8" },
  now: { shape: "#6366F1", light: "#4338CA", dark: "#818CF8" },
  projects: { shape: "#6366F1", light: "#4338CA", dark: "#818CF8" },
  shipped: { shape: "#10B981", light: "#065F46", dark: "#34D399" },
  writing: { shape: "#2563EB", light: "#1D4ED8", dark: "#60A5FA" },
  packages: { shape: "#10B981", light: "#065F46", dark: "#34D399" },
  stack: { shape: "#6366F1", light: "#4338CA", dark: "#818CF8" },
  connect: { shape: "#10B981", light: "#065F46", dark: "#34D399" },
  experience: { shape: "#6366F1", light: "#4338CA", dark: "#818CF8" },
  education: { shape: "#10B981", light: "#065F46", dark: "#34D399" },
  stars: { shape: "#2563EB", light: "#1D4ED8", dark: "#60A5FA" },
};
export const accent = (group, t) => GROUP[group][t.name];

// Band colours for per-item tiles; `ink` says whether dark text reads on it.
export const CYCLE = [
  { bg: "#2563EB", ink: false },
  { bg: "#10B981", ink: true },
  { bg: "#312E81", ink: false },
  { bg: "#E0E7FF", ink: true },
  { bg: "#0F2933", ink: false },
  { bg: "#93C5FD", ink: true },
];
