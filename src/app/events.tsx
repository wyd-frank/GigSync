import { router, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppButton } from "@/components/app-button";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EventCard } from "@/components/event-card";
import { colors, maxContentWidth, radius, spacing } from "@/constants/theme";
import { useGigSync } from "@/context/gigsync-context";
import type { GigEvent } from "@/types/gigsync";

export default function MyEventsScreen() {
  const { events, bookingRequests, deleteEvent } = useGigSync();
  const [pendingDelete, setPendingDelete] = useState<GigEvent | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const confirmedDjByEvent = new Map<string, string>();
  for (const request of bookingRequests) {
    if (request.status === "accepted") {
      confirmedDjByEvent.set(request.eventId, request.djName);
    }
  }

  const pendingDeleteRequestCount = pendingDelete
    ? bookingRequests.filter(
        (request) => request.eventId === pendingDelete.id,
      ).length
    : 0;

  const handleCreate = () => router.push("/events/create");

  const handleEdit = (event: GigEvent) =>
    router.push({ pathname: "/events/edit/[id]", params: { id: event.id } });

  const handleConfirmDelete = () => {
    if (!pendingDelete) return;

    const result = deleteEvent(pendingDelete.id);
    setActionError(result.ok ? null : result.reason);
    setPendingDelete(null);
  };

  const deleteMessage = pendingDelete
    ? `Delete "${pendingDelete.title}"? This also removes ${pendingDeleteRequestCount} associated booking ${
        pendingDeleteRequestCount === 1 ? "request" : "requests"
      }. This can't be undone.`
    : "";

  return (
    <SafeAreaView style={styles.safeArea} edges={["bottom"]}>
      <Stack.Screen options={{ title: "My Events" }} />
      <StatusBar style="light" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.eyebrow}>PROMOTER</Text>
            <Text style={styles.title}>My Events</Text>
            <Text style={styles.subtitle}>
              {events.length === 1
                ? "1 event in your lineup."
                : `${events.length} events in your lineup.`}
            </Text>
          </View>

          <AppButton label="Create Event" onPress={handleCreate} />

          {actionError ? (
            <View style={styles.banner}>
              <Text style={styles.bannerText}>{actionError}</Text>
            </View>
          ) : null}

          {events.length === 0 ? (
            <View style={styles.emptyState}>
              <View style={styles.emptyIcon}>
                <Text style={styles.emptyIconText}>♪</Text>
              </View>
              <Text style={styles.emptyTitle}>No events yet</Text>
              <Text style={styles.emptySubtitle}>
                Create your first event to start collecting booking requests
                from DJs.
              </Text>
            </View>
          ) : (
            <View style={styles.list}>
              {events.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  confirmedDjName={confirmedDjByEvent.get(event.id) ?? null}
                  onEdit={() => handleEdit(event)}
                  onDelete={() => setPendingDelete(event)}
                />
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      <ConfirmDialog
        visible={pendingDelete !== null}
        title="Delete event"
        message={deleteMessage}
        confirmLabel="Delete"
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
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
    padding: spacing.lg,
    gap: spacing.md,
  },
  header: {
    gap: spacing.xs,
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
  banner: {
    borderWidth: 1,
    borderColor: "rgba(248, 113, 113, 0.45)",
    backgroundColor: "rgba(248, 113, 113, 0.08)",
    borderRadius: radius.md,
    padding: spacing.md,
  },
  bannerText: {
    fontSize: 13,
    lineHeight: 18,
    color: "#F87171",
  },
  list: {
    marginTop: spacing.sm,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: radius.pill,
    backgroundColor: "rgba(168, 85, 247, 0.14)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  emptyIconText: {
    fontSize: 28,
    color: colors.primary,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "700",
    textAlign: "center",
    color: colors.text,
  },
  emptySubtitle: {
    marginTop: spacing.sm,
    maxWidth: 320,
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
    color: colors.textSecondary,
  },
});
