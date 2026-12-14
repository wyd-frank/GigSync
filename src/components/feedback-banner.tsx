import { useEffect, useRef } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, radius, spacing } from "@/constants/theme";

export type FeedbackTone = "success" | "error" | "info";

const TONE_META: Record<
  FeedbackTone,
  { border: string; background: string; foreground: string }
> = {
  success: {
    border: "rgba(52, 211, 153, 0.45)",
    background: "rgba(52, 211, 153, 0.08)",
    foreground: "#34D399",
  },
  error: {
    border: "rgba(248, 113, 113, 0.45)",
    background: "rgba(248, 113, 113, 0.08)",
    foreground: "#F87171",
  },
  info: {
    border: colors.primaryMuted,
    background: "rgba(168, 85, 247, 0.10)",
    foreground: "#D8B4FE",
  },
};

type FeedbackBannerProps = {
  message: string;
  tone?: FeedbackTone;
  onDismiss?: () => void;
};

export function FeedbackBanner({
  message,
  tone = "info",
  onDismiss,
}: FeedbackBannerProps) {
  const meta = TONE_META[tone];

  return (
    <View
      accessibilityLiveRegion="polite"
      style={[
        styles.banner,
        { borderColor: meta.border, backgroundColor: meta.background },
      ]}
    >
      <Text style={[styles.bannerText, { color: meta.foreground }]}>
        {message}
      </Text>
      {onDismiss ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Dismiss message"
          hitSlop={8}
          onPress={onDismiss}
          style={({ pressed }) => pressed && styles.pressed}
        >
          <Text style={[styles.dismissText, { color: meta.foreground }]}>×</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

type FeedbackToastProps = {
  message: string | null;
  tone?: FeedbackTone;
  durationMs?: number;
  onDismiss: () => void;
};

export function FeedbackToast({
  message,
  tone = "info",
  durationMs = 3200,
  onDismiss,
}: FeedbackToastProps) {
  const insets = useSafeAreaInsets();
  const meta = TONE_META[tone];
  const dismissRef = useRef(onDismiss);

  useEffect(() => {
    dismissRef.current = onDismiss;
  }, [onDismiss]);

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => dismissRef.current(), durationMs);
    return () => clearTimeout(timer);
  }, [message, durationMs]);

  if (!message) return null;

  return (
    <View
      accessibilityLiveRegion="polite"
      pointerEvents="none"
      style={[
        styles.toast,
        {
          borderColor: meta.border,
          bottom: insets.bottom + spacing.md,
        },
      ]}
    >
      <View style={[styles.toastDot, { backgroundColor: meta.foreground }]} />
      <Text style={styles.toastText}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  bannerText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
  dismissText: {
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 20,
  },
  toast: {
    position: "absolute",
    left: spacing.md,
    right: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    shadowColor: "#000000",
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  toastDot: {
    width: 8,
    height: 8,
    borderRadius: radius.pill,
  },
  toastText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
    color: colors.text,
  },
  pressed: {
    opacity: 0.7,
  },
});
