import { Pressable, StyleSheet, Text, View } from "react-native";

import { formatEventDate } from "@/components/BookingCard";
import { colors, radius, spacing } from "@/constants/theme";
import type { EventStatus, GigEvent } from "@/types/gigsync";
import {
  formatEventTimeRange,
  getEventDateParts,
} from "@/utils/events";

type EventCardProps = {
  event: GigEvent;
  confirmedDjName?: string | null;
  onEdit: () => void;
  onDelete: () => void;
  onSimulate?: () => void;
};

const STATUS_META: Record<
  EventStatus,
  { label: string; background: string; foreground: string }
> = {
  available: {
    label: "Available",
    background: "rgba(168, 85, 247, 0.16)",
    foreground: "#D8B4FE",
  },
  booked: {
    label: "Booked",
    background: "rgba(52, 211, 153, 0.14)",
    foreground: "#34D399",
  },
};

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metaRow}>
      <Text style={styles.metaLabel}>{label}</Text>
      <Text style={styles.metaValue}>{value}</Text>
    </View>
  );
}

export function EventCard({
  event,
  confirmedDjName,
  onEdit,
  onDelete,
  onSimulate,
}: EventCardProps) {
  const dateParts = getEventDateParts(event.date);
  const status = STATUS_META[event.status];

  return (
    <View style={styles.card}>
      <View style={styles.flyer}>
        <View style={styles.dateBadge}>
          <Text style={styles.dateDay}>{dateParts.day}</Text>
          <Text style={styles.dateMonth}>{dateParts.month}</Text>
          <Text style={styles.dateWeekday}>{dateParts.weekday}</Text>
        </View>

        <View style={styles.flyerInfo}>
          <View style={styles.pillRow}>
            <View style={styles.genrePill}>
              <Text style={styles.genreText}>{event.genre}</Text>
            </View>
            <View
              style={[
                styles.statusPill,
                { backgroundColor: status.background },
              ]}
            >
              <Text style={[styles.statusText, { color: status.foreground }]}>
                {status.label}
              </Text>
            </View>
          </View>
          <Text style={styles.title}>{event.title}</Text>
        </View>
      </View>

      <Text style={styles.description}>{event.description}</Text>

      <View style={styles.metaList}>
        <MetaRow label="Date" value={formatEventDate(event.date)} />
        <MetaRow
          label="Time"
          value={formatEventTimeRange(event.startTime, event.endTime)}
        />
        <MetaRow label="Venue" value={event.location} />
        <MetaRow
          label="Contact"
          value={`${event.coordinatorName} · ${event.coordinatorEmail} · ${event.coordinatorPhone}`}
        />
      </View>

      {event.status === "booked" ? (
        <View style={styles.djPanel}>
          <Text style={styles.djLabel}>CONFIRMED DJ</Text>
          <Text style={styles.djName}>
            {confirmedDjName ?? "DJ details unavailable"}
          </Text>
        </View>
      ) : null}

      {event.status === "available" && onSimulate ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Simulate a DJ request for ${event.title}`}
          onPress={onSimulate}
          style={({ pressed }) => [
            styles.simulateButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.simulateText}>Simulate DJ Request</Text>
          <Text style={styles.simulateHint}>DEMO</Text>
        </Pressable>
      ) : null}

      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Edit ${event.title}`}
          onPress={onEdit}
          style={({ pressed }) => [
            styles.actionButton,
            styles.editButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.editText}>Edit</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Delete ${event.title}`}
          onPress={onDelete}
          style={({ pressed }) => [
            styles.actionButton,
            styles.deleteButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.deleteText}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    overflow: "hidden",
  },
  flyer: {
    flexDirection: "row",
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.primaryMuted,
  },
  dateBadge: {
    width: 64,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.sm,
  },
  dateDay: {
    fontSize: 26,
    fontWeight: "800",
    lineHeight: 30,
    color: colors.onPrimary,
  },
  dateMonth: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
    color: colors.onPrimary,
  },
  dateWeekday: {
    marginTop: 2,
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 0.5,
    color: "rgba(255, 255, 255, 0.75)",
  },
  flyerInfo: {
    flex: 1,
    gap: spacing.xs,
    justifyContent: "center",
  },
  pillRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs,
  },
  genrePill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
  },
  genreText: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.textSecondary,
  },
  statusPill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.pill,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: -0.3,
    color: colors.text,
  },
  description: {
    marginTop: spacing.md,
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
  },
  metaList: {
    marginTop: spacing.md,
    gap: spacing.xs,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
  },
  metaLabel: {
    width: 64,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    color: colors.textDisabled,
  },
  metaValue: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
    color: colors.text,
  },
  djPanel: {
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: "rgba(52, 211, 153, 0.35)",
    backgroundColor: "rgba(52, 211, 153, 0.08)",
    gap: 2,
  },
  djLabel: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
    color: "#34D399",
  },
  djName: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
  actions: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  simulateButton: {
    minHeight: 44,
    marginTop: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.primaryMuted,
    backgroundColor: "rgba(168, 85, 247, 0.10)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  simulateText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#D8B4FE",
  },
  simulateHint: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
    color: colors.textDisabled,
  },
  actionButton: {
    flex: 1,
    minHeight: 44,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.md,
  },
  editButton: {
    backgroundColor: colors.primary,
  },
  editText: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.onPrimary,
  },
  deleteButton: {
    backgroundColor: "rgba(248, 113, 113, 0.06)",
    borderWidth: 1,
    borderColor: "rgba(248, 113, 113, 0.45)",
  },
  deleteText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#F87171",
  },
  buttonPressed: {
    opacity: 0.75,
  },
});
