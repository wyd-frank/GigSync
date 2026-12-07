export const colors = {
  background: "#0B0B0F",
  surface: "#16121F",
  surfaceMuted: "#1E1830",
  border: "#2E2544",
  primary: "#A855F7",
  primaryPressed: "#9333EA",
  primaryMuted: "#3B1D63",
  text: "#F5F3FF",
  textSecondary: "#A8A3B8",
  textDisabled: "#6B6580",
  onPrimary: "#FFFFFF",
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

export const maxContentWidth = 720;

export const theme = {
  colors,
  spacing,
  radius,
  maxContentWidth,
} as const;
