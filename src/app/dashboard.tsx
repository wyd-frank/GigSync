import { router, Stack } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { formatEventDate } from "@/components/BookingCard";
import { ConfirmDialog } from "@/components/confirm-dialog";
import {
  FeedbackBanner,
  type FeedbackTone,
} from "@/components/feedback-banner";
import { NavCard } from "@/components/nav-card";
import { colors, maxContentWidth, radius, spacing } from "@/constants/theme";
import { useGigSync } from "@/context/gigsync-context";
import { getEventDateParts, getTodayIsoDate } from "@/utils/events";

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

type FeedbackState = { message: string; tone: FeedbackTone };

export default function DashboardScreen() {
  const { events, bookingRequests, resetDemoData } = useGigSync();
  const [resetVisible, setResetVisible] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  const today = getTodayIsoDate();

  const availableCount = events.filter(
    (event) => event.status === "available",
  ).length;
  const pendingRequests = bookingRequests.filter(
    (request) => request.status === "pending",
  );
  const confirmedCount = bookingRequests.filter(
    (request) => request.status === "accepted",
  ).length;

  const upcomingEvents = [...events]
    .filter((event) => event.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);

  const recentPending = pendingRequests.slice(-3).reverse();
  const eventById = new Map(events.map((event) => [event.id, event]));

  const stats = [
    { label: "Available", value: availableCount, accent: colors.primary },
    { label: "Pending", value: pendingRequests.length, accent: "#FBBF24" },
    { label: "Confirmed", value: confirmedCount, accent: "#34D399" },
  ];

  const handleReset = () => {
    resetDemoData();
    setResetVisible(false);
    setFeedback({
      tone: "success",
      message: "Demo data restored to its original state.",
    });
  };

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
            Track your lineup, respond to DJs, and keep every booking moving.
          </Text>

          {feedback ? (
            <FeedbackBanner
              tone={feedback.tone}
              message={feedback.message}
              onDismiss={() => setFeedback(null)}
            />
          ) : null}

          <View style={styles.statsRow}>
            {stats.map((stat) => (
              <View key={stat.label} style={styles.statCard}>
                <Text style={[styles.statValue, { color: stat.accent }]}>
                  {stat.value}
                </Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionLabel}>Next up</Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="View all events"
                hitSlop={8}
                onPress={() => router.push("/events")}
                style={({ pressed }) => pressed && styles.pressed}
              >
                <Text style={styles.sectionLink}>View all</Text>
              </Pressable>
            </View>

            {upcomingEvents.length === 0 ? (
              <View style={styles.emptyRow}>
                <Text style={styles.emptyText}>
                  No upcoming events. Create one to start collecting requests.
                </Text>
              </View>
            ) : (
              upcomingEvents.map((event) => {
                const dateParts = getEventDateParts(event.date);
                const booked = event.status === "booked";

                return (
                  <Pressable
                    key={event.id}
                    accessibilityRole="button"
                    accessibilityLabel={`Open ${event.title} in My Events`}
                    onPress={() => router.push("/events")}
                    style={({ pressed }) => [
                      styles.row,
                      pressed && styles.rowPressed,
                    ]}
                  >
                    <View style={styles.dateBadge}>
                      <Text style={styles.dateDay}>{dateParts.day}</Text>
                      <Text style={styles.dateMonth}>{dateParts.month}</Text>
                    </View>
                    <View style={styles.rowBody}>
                      <Text style={styles.rowTitle} numberOfLines={1}>
                        {event.title}
                      </Text>
                      <Text style={styles.rowMeta} numberOfLines={1}>
                        {formatEventDate(event.date)} · {event.location}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.statusPill,
                        booked ? styles.statusPillBooked : styles.statusPillOpen,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          booked ? styles.statusTextBooked : styles.statusTextOpen,
                        ]}
                      >
                        {booked ? "Booked" : "Available"}
                      </Text>
                    </View>
                  </Pressable>
                );
              })
            )}
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionLabel}>Pending requests</Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Open booking inbox"
                hitSlop={8}
                onPress={() => router.push("/bookings/inbox")}
                style={({ pressed }) => pressed && styles.pressed}
              >
                <Text style={styles.sectionLink}>Review</Text>
              </Pressable>
            </View>

            {recentPending.length === 0 ? (
              <View style={styles.emptyRow}>
                <Text style={styles.emptyText}>
                  No pending requests right now. New DJ requests will appear
                  here.
                </Text>
              </View>
            ) : (
              recentPending.map((request) => {
                const event = eventById.get(request.eventId);

                return (
                  <Pressable
                    key={request.id}
                    accessibilityRole="button"
                    accessibilityLabel={`Review ${request.djName}'s request`}
                    onPress={() => router.push("/bookings/inbox")}
                    style={({ pressed }) => [
                      styles.row,
                      pressed && styles.rowPressed,
                    ]}
                  >
                    <View style={styles.requestIcon}>
                      <Text style={styles.requestIconText}>♪</Text>
                    </View>
                    <View style={styles.rowBody}>
                      <Text style={styles.rowTitle} numberOfLines={1}>
                        {request.djName}
                      </Text>
                      <Text style={styles.rowMeta} numberOfLines={1}>
                        {request.djGenre || "DJ"} ·{" "}
                        {event?.title ?? "Event unavailable"}
                      </Text>
                    </View>
                    <Text style={styles.chevron}>›</Text>
                  </Pressable>
                );
              })
            )}
          </View>

          <View style={styles.navSection}>
            <Text style={styles.sectionLabel}>Manage your gigs</Text>
            <View style={styles.list}>
              {navItems.map((item) => (
                <NavCard key={item.href} {...item} />
              ))}
            </View>
          </View>

          <View style={styles.demoPanel}>
            <Text style={styles.demoTitle}>Demo controls</Text>
            <Text style={styles.demoSubtitle}>
              Restore the sample events and requests to reset the promoter
              experience for a fresh walkthrough.
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Reset demo data"
              onPress={() => setResetVisible(true)}
              style={({ pressed }) => [
                styles.resetButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.resetText}>Reset Demo Data</Text>
            </Pressable>
          </View>
        </ScrollView>

        <ConfirmDialog
          visible={resetVisible}
          title="Reset demo data"
          message="Restore the original demo events and booking requests? Your current events and decisions will be replaced. This can't be undone."
          confirmLabel="Reset"
          onConfirm={handleReset}
          onCancel={() => setResetVisible(false)}
        />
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
    paddingBottom: spacing.xl,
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
  statsRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    padding: spacing.md,
  },
  statValue: {
    fontSize: 28,
    fontWeight: "800",
  },
  statLabel: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: "600",
    color: colors.textSecondary,
  },
  section: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
    color: colors.textSecondary,
  },
  sectionLink: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  rowPressed: {
    backgroundColor: colors.surfaceMuted,
  },
  dateBadge: {
    width: 44,
    borderRadius: radius.sm,
    backgroundColor: colors.primaryMuted,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.xs,
  },
  dateDay: {
    fontSize: 18,
    fontWeight: "800",
    lineHeight: 22,
    color: colors.text,
  },
  dateMonth: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.5,
    color: "#D8B4FE",
  },
  requestIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: "rgba(168, 85, 247, 0.14)",
    alignItems: "center",
    justifyContent: "center",
  },
  requestIconText: {
    fontSize: 20,
    color: colors.primary,
  },
  rowBody: {
    flex: 1,
    gap: 2,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
  rowMeta: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  statusPill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.pill,
  },
  statusPillBooked: {
    backgroundColor: "rgba(52, 211, 153, 0.14)",
  },
  statusPillOpen: {
    backgroundColor: "rgba(168, 85, 247, 0.16)",
  },
  statusText: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  statusTextBooked: {
    color: "#34D399",
  },
  statusTextOpen: {
    color: "#D8B4FE",
  },
  chevron: {
    fontSize: 22,
    color: colors.primary,
  },
  emptyRow: {
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.border,
  },
  emptyText: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.textSecondary,
  },
  navSection: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  list: {
    gap: spacing.sm,
  },
  demoPanel: {
    marginTop: spacing.sm,
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  demoTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
  demoSubtitle: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.textSecondary,
  },
  resetButton: {
    minHeight: 44,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: "rgba(248, 113, 113, 0.45)",
    backgroundColor: "rgba(248, 113, 113, 0.06)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.md,
  },
  resetText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#F87171",
  },
  pressed: {
    opacity: 0.7,
  },
});
