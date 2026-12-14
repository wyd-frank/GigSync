import { Pressable, StyleSheet, Text, View } from "react-native";

import { formatEventDate } from "@/components/BookingCard";
import { colors, radius, spacing, typography } from "@/constants/theme";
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
    background: colors.primarySoft,
    foreground: "#D8B4FE",
  },
  booked: {
    label: "Booked",
    background: colors.successSoft,
    foreground: colors.success,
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
          <Text style={styles.flyerMeta} numberOfLines={2}>
            {formatEventDate(event.date)} · {event.location}
          </Text>
        </View>
      </View>

      <Text style={styles.description}>{event.description}</Text>

      <View style={styles.metaList}>
        <MetaRow
          label="Time"
          value={formatEventTimeRange(event.startTime, event.endTime)}
        />
        <MetaRow label="Coordinator" value={event.coordinatorName} />
        <MetaRow
          label="Contact"
          value={`${event.coordinatorEmail} · ${event.coordinatorPhone}`}
        />
      </View>

      {event.status === "booked" ? (
        <View style={styles.djPanel}>
          <Text style={styles.djLabel}>Confirmed DJ</Text>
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
          <Text style={styles.simulateHint}>Demo</Text>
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
    fontSize: 27,
    fontWeight: "800",
    lineHeight: 31,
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
    color: "rgba(255, 255, 255, 0.78)",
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
    borderColor: colors.borderStrong,
    backgroundColor: colors.surface,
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
    ...typography.label,
    fontSize: 10,
    letterSpacing: 0.6,
  },
  title: {
    ...typography.cardTitle,
    color: colors.text,
  },
  flyerMeta: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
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
    width: 78,
    fontSize: 11,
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
    backgroundColor: colors.successSoft,
    gap: 2,
  },
  djLabel: {
    ...typography.label,
    fontSize: 10,
    letterSpacing: 1,
    color: colors.success,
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
    minHeight: 48,
    marginTop: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.primaryMuted,
    backgroundColor: colors.primarySoft,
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
    ...typography.label,
    fontSize: 10,
    letterSpacing: 1,
    color: colors.textDisabled,
  },
  actionButton: {
    flex: 1,
    minHeight: 48,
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
    backgroundColor: colors.dangerSoft,
    borderWidth: 1,
    borderColor: "rgba(248, 113, 113, 0.45)",
  },
  deleteText: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.danger,
  },
  buttonPressed: {
    opacity: 0.75,
  },
});
