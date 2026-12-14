import { router, Stack, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppButton } from "@/components/app-button";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { DjPickerDialog } from "@/components/dj-picker-dialog";
import { EventCard } from "@/components/event-card";
import {
  FeedbackBanner,
  FeedbackToast,
  type FeedbackTone,
} from "@/components/feedback-banner";
import {
  colors,
  maxContentWidth,
  radius,
  spacing,
  typography,
} from "@/constants/theme";
import { useGigSync } from "@/context/gigsync-context";
import type { DjProfile } from "@/types/booking";
import type { GigEvent } from "@/types/gigsync";

type ToastState = { message: string; tone: FeedbackTone };

export default function MyEventsScreen() {
  const { notice, noticeAt } = useLocalSearchParams<{
    notice?: string;
    noticeAt?: string;
  }>();
  const { events, bookingRequests, deleteEvent, addBookingRequest } =
    useGigSync();
  const [pendingDelete, setPendingDelete] = useState<GigEvent | null>(null);
  const [pickerEvent, setPickerEvent] = useState<GigEvent | null>(null);
  const [pickerError, setPickerError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    if (notice === "created") {
      setToast({
        message: "Event published. Track requests in your booking inbox.",
        tone: "success",
      });
    } else if (notice === "updated") {
      setToast({ message: "Event updated.", tone: "success" });
    }
  }, [notice, noticeAt]);

  const confirmedDjByEvent = new Map<string, string>();
  for (const request of bookingRequests) {
    if (request.status === "accepted") {
      confirmedDjByEvent.set(request.eventId, request.djName);
    }
  }

  const availableCount = events.filter(
    (event) => event.status === "available",
  ).length;
  const bookedCount = events.length - availableCount;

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

    const deletedTitle = pendingDelete.title;
    const result = deleteEvent(pendingDelete.id);
    setActionError(result.ok ? null : result.reason);
    setPendingDelete(null);

    if (result.ok) {
      if (pickerEvent?.id === pendingDelete.id) {
        setPickerEvent(null);
        setPickerError(null);
      }
      setToast({
        message: `"${deletedTitle}" deleted.`,
        tone: "success",
      });
    }
  };

  const handleOpenPicker = (event: GigEvent) => {
    setActionError(null);
    setPickerError(null);
    setPickerEvent(event);
  };

  const handleSelectDj = (dj: DjProfile) => {
    if (!pickerEvent) return;

    const result = addBookingRequest({
      eventId: pickerEvent.id,
      djId: dj.id,
      djName: dj.name,
      djGenre: dj.genres[0] ?? "",
      djEmail: dj.email,
      djPhone: dj.phone,
    });

    if (!result.ok) {
      setPickerError(result.reason);
      return;
    }

    setToast({
      message: `${dj.name} submitted a demo request for "${pickerEvent.title}".`,
      tone: "success",
    });
    setPickerEvent(null);
    setPickerError(null);
  };

  const appliedDjIds = pickerEvent
    ? bookingRequests
        .filter((request) => request.eventId === pickerEvent.id)
        .map((request) => request.djId)
    : [];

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
              {events.length === 0
                ? "Your lineup is empty."
                : `${events.length} ${
                    events.length === 1 ? "event" : "events"
                  } · ${availableCount} available · ${bookedCount} booked`}
            </Text>
          </View>

          <AppButton label="Create Event" onPress={handleCreate} />

          {actionError ? (
            <FeedbackBanner
              tone="error"
              message={actionError}
              onDismiss={() => setActionError(null)}
            />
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
              <Text style={styles.listLabel}>
                {`Lineup · ${events.length}`}
              </Text>
              {events.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  confirmedDjName={confirmedDjByEvent.get(event.id) ?? null}
                  onEdit={() => handleEdit(event)}
                  onDelete={() => setPendingDelete(event)}
                  onSimulate={() => handleOpenPicker(event)}
                />
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      <DjPickerDialog
        visible={pickerEvent !== null}
        event={pickerEvent}
        appliedDjIds={appliedDjIds}
        error={pickerError}
        onSelect={handleSelectDj}
        onCancel={() => {
          setPickerEvent(null);
          setPickerError(null);
        }}
      />

      <FeedbackToast
        message={toast?.message ?? null}
        tone={toast?.tone}
        onDismiss={() => setToast(null)}
      />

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
    ...typography.eyebrow,
    color: colors.primary,
  },
  title: {
    ...typography.title,
    color: colors.text,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  list: {
    marginTop: spacing.sm,
  },
  listLabel: {
    ...typography.label,
    marginBottom: spacing.sm,
    color: colors.textSecondary,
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
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primaryMuted,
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
