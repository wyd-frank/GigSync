import { ScrollView, StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import { formatEventDate } from "@/components/BookingCard";
import {
  colors,
  maxContentWidth,
  radius,
  spacing,
  typography,
} from "@/constants/theme";
import { useGigSync } from "@/context/gigsync-context";

// ---------------------------------------------------------------------------
// Confirmed bookings (route: /bookings/confirmed).
// Reads every accepted booking request from the shared GigSync context and
// shows the DJ's details, full event information (date, time, location), and
// contact numbers for both the DJ and the event coordinator.
// ---------------------------------------------------------------------------

function EmptyState({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View style={styles.emptyState}>
      <View style={styles.emptyIcon}>
        <Text style={styles.emptyIconText}>✓</Text>
      </View>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptySubtitle}>{subtitle}</Text>
    </View>
  );
}

export default function ConfirmedBookingsScreen() {
  const { bookingRequests, events } = useGigSync();

  const eventById = new Map(events.map((event) => [event.id, event]));
  const confirmed = bookingRequests.filter(
    (request) => request.status === "accepted",
  );

  return (
    <SafeAreaView style={styles.screen} edges={["bottom"]}>
      <Stack.Screen options={{ title: "Confirmed Bookings" }} />
      <StatusBar style="light" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.content}>
          <Text style={styles.listLabel}>
            {`Confirmed · ${confirmed.length}`}
          </Text>

          {confirmed.length === 0 ? (
            <EmptyState
              title="No confirmed bookings yet"
              subtitle="When you accept a booking request from your inbox, the confirmed gig and the DJ's contact details will show up here."
            />
          ) : (
            confirmed.map((request) => {
              const event = eventById.get(request.eventId);

              return (
                <View key={request.id} style={styles.card}>
                  <View style={styles.headerRow}>
                    <View style={styles.identity}>
                      <Text style={styles.djName}>{request.djName}</Text>
                      <Text style={styles.djGenre}>{request.djGenre}</Text>
                    </View>
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>Confirmed</Text>
                    </View>
                  </View>

                  <View style={styles.divider} />

                  <Text style={styles.sectionLabel}>Event</Text>
                  <View style={styles.eventBox}>
                    <Text style={styles.eventTitle}>
                      {event ? event.title : "Event unavailable"}
                    </Text>
                    {event && (
                      <>
                        <Text style={styles.eventMeta}>
                          {`${formatEventDate(event.date)} · ${event.startTime} – ${event.endTime}`}
                        </Text>
                        <Text style={styles.eventLocation}>
                          {event.location}
                        </Text>
                      </>
                    )}
                  </View>

                  <Text style={styles.sectionLabel}>DJ Contact</Text>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailKey}>Email</Text>
                    <Text style={styles.detailValue}>{request.djEmail}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailKey}>Phone</Text>
                    <Text style={styles.detailValue}>{request.djPhone}</Text>
                  </View>

                  <Text style={styles.sectionLabel}>Event Contact</Text>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailKey}>Name</Text>
                    <Text style={styles.detailValue}>
                      {event?.coordinatorName ?? "—"}
                    </Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailKey}>Email</Text>
                    <Text style={styles.detailValue}>
                      {event?.coordinatorEmail ?? "—"}
                    </Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailKey}>Phone</Text>
                    <Text style={styles.detailValue}>
                      {event?.coordinatorPhone ?? "—"}
                    </Text>
                  </View>
                </View>
              );
            })
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  content: {
    width: "100%",
    maxWidth: maxContentWidth,
    alignSelf: "center",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  listLabel: {
    ...typography.label,
    marginBottom: spacing.sm,
    color: colors.textSecondary,
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  identity: {
    flex: 1,
  },
  djName: {
    ...typography.cardTitle,
    color: colors.text,
  },
  djGenre: {
    marginTop: spacing.xs,
    fontSize: 13,
    color: "#D8B4FE",
  },
  badge: {
    backgroundColor: colors.successSoft,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
    color: colors.success,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginTop: spacing.md,
  },
  sectionLabel: {
    ...typography.label,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
    color: colors.textDisabled,
  },
  eventBox: {
    backgroundColor: colors.surfaceMuted,
    borderColor: colors.primaryMuted,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  eventTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
  },
  eventMeta: {
    marginTop: spacing.xs,
    fontSize: 13,
    color: "#D8B4FE",
  },
  eventLocation: {
    marginTop: spacing.xs,
    fontSize: 13,
    color: colors.textSecondary,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: spacing.xs,
  },
  detailKey: {
    width: 56,
    fontSize: 13,
    color: colors.textSecondary,
  },
  detailValue: {
    flex: 1,
    fontSize: 13,
    color: colors.text,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.border,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: radius.pill,
    backgroundColor: colors.successSoft,
    borderWidth: 1,
    borderColor: "rgba(52, 211, 153, 0.35)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  emptyIconText: {
    fontSize: 28,
    color: colors.success,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.text,
    textAlign: "center",
  },
  emptySubtitle: {
    marginTop: spacing.sm,
    maxWidth: 340,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
    textAlign: "center",
  },
});
