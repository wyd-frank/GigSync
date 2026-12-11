import { router } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppButton } from "@/components/app-button";
import { colors, maxContentWidth, radius, spacing } from "@/constants/theme";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.badge}>
          <Text style={styles.badgeText}>PROMOTER</Text>
        </View>

        <Text style={styles.title}>GigSync</Text>
        <Text style={styles.tagline}>
          Book DJs, manage events, and keep every gig in sync.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Promoter hub</Text>
          <Text style={styles.cardBody}>
            Create events, review booking requests, and track confirmed lineups
            from one dashboard.
          </Text>
        </View>

        <View style={styles.actions}>
          <AppButton label="Promote" onPress={() => router.push("/dashboard")} />
          <AppButton label="Book — Coming Soon" variant="secondary" disabled />
        </View>

        <Text style={styles.footnote}>
          Booking for promoters is coming soon.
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
    gap: spacing.md,
    width: "100%",
    maxWidth: maxContentWidth,
    alignSelf: "center",
    padding: spacing.lg,
  },
  badge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.primaryMuted,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
    color: colors.text,
  },
  title: {
    fontSize: 48,
    fontWeight: "800",
    letterSpacing: -1,
    textAlign: "center",
    color: colors.text,
  },
  tagline: {
    maxWidth: 420,
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
    color: colors.textSecondary,
  },
  card: {
    width: "100%",
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },
  cardBody: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },
  actions: {
    width: "100%",
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  footnote: {
    fontSize: 12,
    textAlign: "center",
    color: colors.textDisabled,
  },
});
