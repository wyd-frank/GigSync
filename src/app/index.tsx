import { router } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppButton } from "@/components/app-button";
import {
  colors,
  maxContentWidth,
  radius,
  spacing,
  typography,
} from "@/constants/theme";

const features = [
  {
    step: "01",
    title: "Publish your events",
    description: "Draft the lineup, venue, and schedule for every gig.",
  },
  {
    step: "02",
    title: "Review DJ requests",
    description: "Triage simulated booking requests from the demo roster.",
  },
  {
    step: "03",
    title: "Confirm the lineup",
    description: "Lock in one DJ per event and track confirmed bookings.",
  },
] as const;

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <View style={styles.eyebrowPill}>
            <View style={styles.eyebrowDot} />
            <Text style={styles.eyebrowText}>Promoter experience</Text>
          </View>

          <Text style={styles.wordmark}>
            Gig<Text style={styles.wordmarkAccent}>Sync</Text>
          </Text>

          <Text style={styles.tagline}>Plan the night. Book the sound.</Text>
          <Text style={styles.subtitle}>
            A promoter-first workspace for publishing events, reviewing DJ
            requests, and locking in confirmed lineups.
          </Text>
        </View>

        <View style={styles.flyer}>
          <View style={styles.flyerHeader}>
            <Text style={styles.flyerLabel}>The promoter hub</Text>
            <View style={styles.demoPill}>
              <Text style={styles.demoPillText}>Local demo</Text>
            </View>
          </View>

          <View style={styles.rule} />

          <View style={styles.featureList}>
            {features.map((feature) => (
              <View key={feature.step} style={styles.featureRow}>
                <View style={styles.featureNumber}>
                  <Text style={styles.featureNumberText}>{feature.step}</Text>
                </View>
                <View style={styles.featureText}>
                  <Text style={styles.featureTitle}>{feature.title}</Text>
                  <Text style={styles.featureDescription}>
                    {feature.description}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.flyerFooter}>
            <Text style={styles.flyerFooterText}>
              No account needed · Data stays on this device
            </Text>
          </View>
        </View>

        <View style={styles.actions}>
          <AppButton label="Promote" onPress={() => router.push("/dashboard")} />
          <AppButton label="Book — Coming Soon" variant="secondary" disabled />
        </View>

        <Text style={styles.footnote}>
          Built for the TECH 3620 hackathon · Promoter tools only
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.lg,
    width: "100%",
    maxWidth: maxContentWidth,
    alignSelf: "center",
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  hero: {
    alignItems: "center",
    gap: spacing.sm,
  },
  eyebrowPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.primaryMuted,
    backgroundColor: colors.primarySoft,
  },
  eyebrowDot: {
    width: 6,
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
  },
  eyebrowText: {
    ...typography.eyebrow,
    color: "#D8B4FE",
  },
  wordmark: {
    ...typography.display,
    marginTop: spacing.xs,
    textAlign: "center",
    color: colors.text,
  },
  wordmarkAccent: {
    color: colors.primary,
  },
  tagline: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "600",
    textAlign: "center",
    color: colors.text,
  },
  subtitle: {
    maxWidth: 440,
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center",
    color: colors.textSecondary,
  },
  flyer: {
    width: "100%",
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  flyerHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  flyerLabel: {
    ...typography.label,
    color: colors.textSecondary,
  },
  demoPill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  demoPillText: {
    ...typography.eyebrow,
    fontSize: 10,
    letterSpacing: 1,
    color: colors.textSecondary,
  },
  rule: {
    height: 2,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    opacity: 0.7,
  },
  featureList: {
    gap: spacing.md,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md,
  },
  featureNumber: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primaryMuted,
  },
  featureNumberText: {
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 0.5,
    color: "#D8B4FE",
  },
  featureText: {
    flex: 1,
    gap: 2,
  },
  featureTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
  featureDescription: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
  },
  flyerFooter: {
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  flyerFooterText: {
    fontSize: 12,
    color: colors.textDisabled,
  },
  actions: {
    width: "100%",
    maxWidth: 420,
    gap: spacing.sm,
  },
  footnote: {
    fontSize: 12,
    textAlign: "center",
    color: colors.textDisabled,
  },
});
