import { ScrollView, StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Stack } from "expo-router";

import { formatEventDate } from "@/components/BookingCard";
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
    <View style={styles.screen}>
      <Stack.Screen
        options={{
          title: "Confirmed Bookings",
          headerStyle: { backgroundColor: "#0C0A13" },
          headerTintColor: "#FFFFFF",
          headerTitleStyle: { color: "#FFFFFF", fontWeight: "600" },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: "#0C0A13" },
        }}
      />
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
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0C0A13",
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  content: {
    width: "100%",
    maxWidth: 680,
    alignSelf: "center",
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  listLabel: {
    marginBottom: 12,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
    color: "#8B84A8",
    textTransform: "uppercase",
  },
  card: {
    backgroundColor: "#161322",
    borderColor: "#251F3A",
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
  },
  identity: {
    flex: 1,
  },
  djName: {
    fontSize: 17,
    fontWeight: "700",
    color: "#F4F2FF",
  },
  djGenre: {
    marginTop: 4,
    fontSize: 13,
    color: "#A78BFA",
  },
  badge: {
    backgroundColor: "rgba(52, 211, 153, 0.14)",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#34D399",
  },
  divider: {
    height: 1,
    backgroundColor: "#221D33",
    marginTop: 14,
  },
  sectionLabel: {
    marginTop: 14,
    marginBottom: 6,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.8,
    color: "#8B84A8",
    textTransform: "uppercase",
  },
  eventBox: {
    backgroundColor: "#100D1A",
    borderColor: "#221D33",
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  eventTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#F4F2FF",
  },
  eventMeta: {
    marginTop: 4,
    fontSize: 13,
    color: "#A78BFA",
  },
  eventLocation: {
    marginTop: 4,
    fontSize: 13,
    color: "#C5C0DA",
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 4,
  },
  detailKey: {
    width: 56,
    fontSize: 13,
    color: "#9B95B5",
  },
  detailValue: {
    flex: 1,
    fontSize: 13,
    color: "#E4E1F2",
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 56,
    paddingHorizontal: 24,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(52, 211, 153, 0.12)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  emptyIconText: {
    fontSize: 28,
    color: "#34D399",
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#F4F2FF",
    textAlign: "center",
  },
  emptySubtitle: {
    marginTop: 8,
    maxWidth: 340,
    fontSize: 14,
    lineHeight: 20,
    color: "#9B95B5",
    textAlign: "center",
  },
});
