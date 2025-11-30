import { palette } from "./palette";

export const theme = {
  palette,

  // Typography - keeping modern professional feel but with different pairing
  typography: {
    fontHeading: '"Merriweather", Georgia, serif',
    fontBody: '"Inter", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif',
  },

  // Spacing
  spacing: {
    section: "5rem",
    sectionMobile: "3rem",
  },

  // Border Radius - slightly more rounded than before
  borderRadius: {
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    xl: "1.5rem",
    "2xl": "2rem",
    full: "9999px",
  },

  // Shadows - softer, warmer shadows
  shadows: {
    sm: "0 2px 8px rgba(11, 36, 71, 0.08)",
    md: "0 4px 16px rgba(11, 36, 71, 0.12)",
    lg: "0 8px 32px rgba(11, 36, 71, 0.16)",
    xl: "0 16px 48px rgba(11, 36, 71, 0.2)",
  },

  // Transitions
  transitions: {
    fast: "150ms ease-in-out",
    normal: "250ms ease-in-out",
    slow: "350ms ease-in-out",
  },
};

export type Theme = typeof theme;
