import type { TextStyle, ViewStyle } from "react-native";

export const colors = {
  background: "#0B0B0F",
  surface: "#16121F",
  surfaceMuted: "#1E1830",
  surfaceRaised: "#1B1529",
  border: "#2E2544",
  borderStrong: "#40335C",
  primary: "#A855F7",
  primaryPressed: "#9333EA",
  primaryMuted: "#3B1D63",
  primarySoft: "rgba(168, 85, 247, 0.12)",
  primaryGlow: "rgba(168, 85, 247, 0.30)",
  text: "#F5F3FF",
  textSecondary: "#A8A3B8",
  textDisabled: "#6B6580",
  onPrimary: "#FFFFFF",
  success: "#34D399",
  successSoft: "rgba(52, 211, 153, 0.14)",
  warning: "#FBBF24",
  warningSoft: "rgba(251, 191, 36, 0.14)",
  danger: "#F87171",
  dangerSoft: "rgba(248, 113, 113, 0.10)",
  overlay: "rgba(4, 3, 8, 0.74)",
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 20,
  pill: 999,
} as const;

// Shared type ramp so headings, labels, and body copy stay consistent across
// the promoter screens. Kept as plain style objects so they can be spread into
// StyleSheet entries or used inline.
export const typography = {
  display: {
    fontSize: 52,
    lineHeight: 56,
    fontWeight: "800",
    letterSpacing: -1.6,
  },
  title: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "800",
    letterSpacing: -0.7,
  },
  cardTitle: {
    fontSize: 19,
    lineHeight: 24,
    fontWeight: "700",
    letterSpacing: -0.2,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: "400",
  },
  bodySmall: {
    fontSize: 13,
    lineHeight: 19,
    fontWeight: "400",
  },
  statValue: {
    fontSize: 30,
    lineHeight: 34,
    fontWeight: "800",
    letterSpacing: -0.8,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.6,
    textTransform: "uppercase",
  },
  label: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.9,
    textTransform: "uppercase",
  },
} as const satisfies Record<string, TextStyle>;

export const shadows = {
  card: {
    shadowColor: "#000000",
    shadowOpacity: 0.28,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  glow: {
    shadowColor: colors.primary,
    shadowOpacity: 0.28,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
} as const satisfies Record<string, ViewStyle>;

export const maxContentWidth = 720;

export const theme = {
  colors,
  spacing,
  radius,
  typography,
  shadows,
  maxContentWidth,
} as const;
