// Import centralized theme configuration
import { theme, palette } from "@/config";

export const tokens = {
  colors: {
    background: palette.surface,
    foreground: palette.textMain,
    primary: palette.primary,
    primaryFg: palette.textOnPrimary,
    accent: palette.accent,
    accentFg: palette.textOnAccent,
    muted: palette.muted,
    border: palette.border,
  },
  typography: theme.typography,
};

