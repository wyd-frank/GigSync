import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Stack } from "expo-router";

import { BookingCard, bookingStatusLabel } from "@/components/BookingCard";
import {
  FeedbackToast,
  type FeedbackTone,
} from "@/components/feedback-banner";
import { useGigSync } from "@/context/gigsync-context";
import type { BookingRequest as SharedBookingRequest } from "@/types/gigsync";
import type {
  BookingRequest,
  BookingStatus,
  DjProfile,
  MusicGenre,
} from "@/types/booking";

// ---------------------------------------------------------------------------
// Promoter booking inbox (route: /bookings/inbox).
// Lists DJ booking requests from the shared GigSync context (the single
// source of truth) with pending/confirmed counts, status filters, an empty
// state, and working Accept / Decline actions. Counts are derived from the
// context on every render, so they update immediately after a decision.
// ---------------------------------------------------------------------------

type BookingFilter = "all" | BookingStatus;

const FILTERS: { value: BookingFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: bookingStatusLabel("pending") },
  { value: "accepted", label: bookingStatusLabel("accepted") },
  { value: "declined", label: bookingStatusLabel("declined") },
];

// The shared context stores a lean booking request (DJ contact details live
// on the request, event details on the related event), while BookingCard
// renders the richer booking shape. Requests are mapped into it at render
// time so the shared types stay untouched.
function toCardData(
  request: SharedBookingRequest,
  event?: { title: string; date: string },
): { request: BookingRequest; dj: DjProfile } {
  const genres = (request.djGenre ? [request.djGenre] : []) as MusicGenre[];

  return {
    request: {
      id: request.id,
      djId: request.djId,
      djName: request.djName,
      eventId: request.eventId,
      eventTitle: event?.title ?? "Event unavailable",
      eventDate: event?.date ?? "",
      genres,
      status: request.status,
      // The shared request carries no free-text message or timestamp yet.
      submittedAt: "",
      message: "",
    },
    dj: {
      id: request.djId,
      name: request.djName,
      email: request.djEmail,
      phone: request.djPhone,
      genres,
      bio: "",
    },
  };
}

function EmptyState({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View style={styles.emptyState}>
      <View style={styles.emptyIcon}>
        <Text style={styles.emptyIconText}>♪</Text>
      </View>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptySubtitle}>{subtitle}</Text>
    </View>
  );
}

export default function BookingInboxScreen() {
  const {
    bookingRequests,
    events,
    acceptBookingRequest,
    declineBookingRequest,
  } = useGigSync();
  const [filter, setFilter] = useState<BookingFilter>("all");
  const [toast, setToast] = useState<{
    message: string;
    tone: FeedbackTone;
  } | null>(null);

  const eventById = new Map(events.map((event) => [event.id, event]));
  const cards = bookingRequests.map((request) =>
    toCardData(request, eventById.get(request.eventId)),
  );

  const visibleCards =
    filter === "all"
      ? cards
      : cards.filter((card) => card.request.status === filter);

  const pendingCount = cards.filter(
    (card) => card.request.status === "pending",
  ).length;
  const confirmedCount = cards.filter(
    (card) => card.request.status === "accepted",
  ).length;

  const activeFilterLabel =
    FILTERS.find((entry) => entry.value === filter)?.label ?? "All";
  const hasAnyRequests = cards.length > 0;

  const handleAccept = (request: BookingRequest) => {
    const result = acceptBookingRequest(request.id);
    setToast(
      result.ok
        ? {
            tone: "success",
            message: `${request.djName} confirmed for ${request.eventTitle}.`,
          }
        : { tone: "error", message: result.reason },
    );
  };
  const handleDecline = (request: BookingRequest) => {
    const result = declineBookingRequest(request.id);
    setToast(
      result.ok
        ? {
            tone: "info",
            message: `Declined ${request.djName} for ${request.eventTitle}.`,
          }
        : { tone: "error", message: result.reason },
    );
  };

  return (
    <View style={styles.screen}>
      <Stack.Screen
        options={{
          title: "Booking Inbox",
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
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={[styles.statValue, styles.statValuePending]}>
                {pendingCount}
              </Text>
              <Text style={styles.statLabel}>Pending</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statValue, styles.statValueConfirmed]}>
                {confirmedCount}
              </Text>
              <Text style={styles.statLabel}>Confirmed</Text>
            </View>
          </View>

          <View style={styles.filterRow}>
            {FILTERS.map((entry) => {
              const isActive = filter === entry.value;
              return (
                <Pressable
                  key={entry.value}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isActive }}
                  onPress={() => setFilter(entry.value)}
                  style={({ pressed }) => [
                    styles.chip,
                    isActive && styles.chipActive,
                    pressed && styles.chipPressed,
                  ]}
                >
                  <Text
                    style={[styles.chipText, isActive && styles.chipTextActive]}
                  >
                    {entry.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.listLabel}>
            {`Requests · ${visibleCards.length}`}
          </Text>

          {visibleCards.length === 0 ? (
            <EmptyState
              title={
                hasAnyRequests
                  ? `No ${activeFilterLabel.toLowerCase()} bookings`
                  : "No booking requests yet"
              }
              subtitle={
                hasAnyRequests
                  ? "Try another filter to see more requests."
                  : "When DJs apply to play your events, their requests will show up here."
              }
            />
          ) : (
            visibleCards.map(({ request, dj }) => (
              <BookingCard
                key={request.id}
                request={request}
                dj={dj}
                onAccept={handleAccept}
                onDecline={handleDecline}
              />
            ))
          )}
        </View>
      </ScrollView>

      <FeedbackToast
        message={toast?.message ?? null}
        tone={toast?.tone}
        onDismiss={() => setToast(null)}
      />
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
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#161322",
    borderColor: "#251F3A",
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
  },
  statValue: {
    fontSize: 28,
    fontWeight: "700",
    color: "#F4F2FF",
  },
  statValuePending: {
    color: "#A78BFA",
  },
  statValueConfirmed: {
    color: "#34D399",
  },
  statLabel: {
    marginTop: 4,
    fontSize: 13,
    color: "#9B95B5",
  },
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 16,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#161322",
    borderColor: "#251F3A",
    borderWidth: 1,
  },
  chipActive: {
    backgroundColor: "rgba(139, 92, 246, 0.18)",
    borderColor: "#8B5CF6",
  },
  chipPressed: {
    opacity: 0.7,
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#9B95B5",
  },
  chipTextActive: {
    color: "#C4B5FD",
  },
  listLabel: {
    marginTop: 20,
    marginBottom: 12,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
    color: "#8B84A8",
    textTransform: "uppercase",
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
    backgroundColor: "rgba(139, 92, 246, 0.14)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  emptyIconText: {
    fontSize: 28,
    color: "#A78BFA",
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#F4F2FF",
    textAlign: "center",
  },
  emptySubtitle: {
    marginTop: 8,
    maxWidth: 320,
    fontSize: 14,
    lineHeight: 20,
    color: "#9B95B5",
    textAlign: "center",
  },
});
