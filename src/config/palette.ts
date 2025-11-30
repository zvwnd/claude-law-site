// NEW COLOR PALETTE - Distinguishably different from original
// Original used dark blue (#113167) and teal (#02807E)
// New palette uses warm, professional tones

export const palette = {
  // Primary: Deep navy blue (professional, trustworthy)
  primary: "#0B2447",
  primaryLight: "#19508C",
  primarySoft: "#E4ECFF",

  // Secondary: Warm bronze/copper (approachable, sophisticated)
  secondary: "#C48A5A",
  secondaryLight: "#D6A474",
  secondaryDark: "#A0704A",

  // Accent: Soft gold (premium, warm)
  accent: "#E1C16E",
  accentLight: "#F0D898",
  accentDark: "#C9A84D",

  // Neutrals
  background: "#F7F5F1", // Warm off-white
  surface: "#FFFFFF",
  muted: "#EAE6E0", // Warm gray
  border: "#D4CFC7",

  // Text
  textMain: "#111827",
  textMuted: "#6B7280",
  textOnPrimary: "#FFFFFF",
  textOnAccent: "#1F2937",
};

export type PaletteColor = keyof typeof palette;
