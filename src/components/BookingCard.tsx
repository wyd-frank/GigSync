import { Pressable, StyleSheet, Text, View } from "react-native";

import type { BookingRequest, BookingStatus, DjProfile } from "@/types/booking";

// ---------------------------------------------------------------------------
// Reusable booking card for the promoter booking inbox.
// Shows one DJ's booking request: identity, contact details, event info,
// message, status, and Accept / Decline actions for pending requests.
// ---------------------------------------------------------------------------

export interface BookingCardProps {
  /** The booking request to display. */
  request: BookingRequest;
  /** The DJ who applied — supplies the email and phone number. */
  dj: DjProfile;
  /** Called when the promoter accepts this pending request. */
  onAccept?: (request: BookingRequest) => void;
  /** Called when the promoter declines this pending request. */
  onDecline?: (request: BookingRequest) => void;
}

// Badge presentation per booking status. "accepted" is shown as "Confirmed"
// because that is how the promoter reads it in the inbox.
const STATUS_META: Record<
  BookingStatus,
  { label: string; badgeBg: string; badgeText: string }
> = {
  pending: {
    label: "Pending",
    badgeBg: "rgba(139, 92, 246, 0.16)",
    badgeText: "#C4B5FD",
  },
  accepted: {
    label: "Confirmed",
    badgeBg: "rgba(52, 211, 153, 0.14)",
    badgeText: "#34D399",
  },
  declined: {
    label: "Declined",
    badgeBg: "rgba(248, 113, 113, 0.14)",
    badgeText: "#F87171",
  },
};

/** Human readable label for a booking status, e.g. "accepted" -> "Confirmed". */
export function bookingStatusLabel(status: BookingStatus): string {
  return STATUS_META[status].label;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

// Formats an ISO date such as "2026-12-18" as "Fri, 18 Dec 2026".
// Hand-rolled instead of toLocaleDateString so output is identical on
// Hermes (native) and browsers (web) without relying on full ICU data.
// Exported so the confirmed bookings screen can reuse the same format.
export function formatEventDate(isoDate: string): string {
  const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!parts) return isoDate;
  const year = Number(parts[1]);
  const month = Number(parts[2]);
  const day = Number(parts[3]);
  const weekday = WEEKDAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
  return `${weekday}, ${day} ${MONTHS[month - 1]} ${year}`;
}

export function BookingCard({ request, dj, onAccept, onDecline }: BookingCardProps) {
  // Fall back to the DJ's profile genres if the request carries none.
  const genres = request.genres.length > 0 ? request.genres : dj.genres;
  const status = STATUS_META[request.status];

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.identity}>
          <Text style={styles.djName}>{request.djName}</Text>
          <Text style={styles.genres}>{genres.join(" · ")}</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: status.badgeBg }]}>
          <Text style={[styles.badgeText, { color: status.badgeText }]}>
            {status.label}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <Text style={styles.sectionLabel}>Contact</Text>
      <View style={styles.detailRow}>
        <Text style={styles.detailKey}>Email</Text>
        <Text style={styles.detailValue}>{dj.email}</Text>
      </View>
      <View style={styles.detailRow}>
        <Text style={styles.detailKey}>Phone</Text>
        <Text style={styles.detailValue}>{dj.phone}</Text>
      </View>

      <Text style={styles.sectionLabel}>Event</Text>
      <View style={styles.eventBox}>
        <Text style={styles.eventTitle}>{request.eventTitle}</Text>
        <Text style={styles.eventDate}>{formatEventDate(request.eventDate)}</Text>
      </View>

      {request.message.length > 0 && (
        <>
          <Text style={styles.sectionLabel}>Message</Text>
          <Text style={styles.message}>{`“${request.message}”`}</Text>
        </>
      )}

      {request.status === "pending" ? (
        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Accept booking request from ${request.djName}`}
            onPress={() => onAccept?.(request)}
            style={({ pressed }) => [
              styles.actionButton,
              styles.acceptButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.acceptText}>Accept</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Decline booking request from ${request.djName}`}
            onPress={() => onDecline?.(request)}
            style={({ pressed }) => [
              styles.actionButton,
              styles.declineButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.declineText}>Decline</Text>
          </Pressable>
        </View>
      ) : (
        <Text style={styles.decisionNote}>
          {request.status === "accepted"
            ? "You confirmed this booking."
            : "You declined this booking."}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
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
  genres: {
    marginTop: 4,
    fontSize: 13,
    color: "#A78BFA",
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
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
  eventDate: {
    marginTop: 4,
    fontSize: 13,
    color: "#A78BFA",
  },
  message: {
    fontSize: 13,
    lineHeight: 19,
    fontStyle: "italic",
    color: "#C5C0DA",
  },
  actions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 16,
  },
  actionButton: {
    flex: 1,
    minHeight: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
  },
  acceptButton: {
    backgroundColor: "#8B5CF6",
  },
  declineButton: {
    backgroundColor: "rgba(248, 113, 113, 0.06)",
    borderColor: "rgba(248, 113, 113, 0.45)",
    borderWidth: 1,
  },
  buttonPressed: {
    opacity: 0.75,
  },
  acceptText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  declineText: {
    color: "#F87171",
    fontSize: 15,
    fontWeight: "700",
  },
  decisionNote: {
    marginTop: 16,
    fontSize: 13,
    color: "#9B95B5",
  },
});
