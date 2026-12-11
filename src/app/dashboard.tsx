import { Stack } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { NavCard } from "@/components/nav-card";
import { colors, maxContentWidth, spacing } from "@/constants/theme";

const navItems = [
  {
    title: "Create Event",
    description: "Draft a new gig and publish the details.",
    href: "/events/create",
  },
  {
    title: "My Events",
    description: "Review and update the events you are promoting.",
    href: "/events",
  },
  {
    title: "Booking Inbox",
    description: "Respond to DJ booking requests.",
    href: "/bookings/inbox",
  },
  {
    title: "Confirmed Bookings",
    description: "See every confirmed DJ and event.",
    href: "/bookings/confirmed",
  },
] as const;

export default function DashboardScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Promoter Dashboard" }} />
      <SafeAreaView style={styles.safeArea} edges={["bottom"]}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.eyebrow}>PROMOTER DASHBOARD</Text>
          <Text style={styles.title}>Run your gigs from one place.</Text>
          <Text style={styles.subtitle}>
            Pick a next step to keep your events and bookings moving.
          </Text>

          <View style={styles.list}>
            {navItems.map((item) => (
              <NavCard key={item.href} {...item} />
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    gap: spacing.md,
    width: "100%",
    maxWidth: maxContentWidth,
    alignSelf: "center",
    padding: spacing.lg,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
    color: colors.primary,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },
  list: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
});
