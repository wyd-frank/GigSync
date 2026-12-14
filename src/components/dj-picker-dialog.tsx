import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { FeedbackBanner } from "@/components/feedback-banner";
import {
  colors,
  radius,
  shadows,
  spacing,
  typography,
} from "@/constants/theme";
import { mockDjs } from "@/data/mockBookings";
import type { DjProfile } from "@/types/booking";
import type { GigEvent } from "@/types/gigsync";

type DjPickerDialogProps = {
  visible: boolean;
  event: GigEvent | null;
  appliedDjIds: string[];
  error?: string | null;
  onSelect: (dj: DjProfile) => void;
  onCancel: () => void;
};

export function DjPickerDialog({
  visible,
  event,
  appliedDjIds,
  error,
  onSelect,
  onCancel,
}: DjPickerDialogProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Dismiss DJ picker"
          onPress={onCancel}
          style={StyleSheet.absoluteFill}
        />
        <View style={[styles.dialog, shadows.card]} accessibilityViewIsModal>
          <Text style={styles.title}>Simulate DJ Request</Text>
          <Text style={styles.subtitle}>
            {event
              ? `Choose a fictional DJ to apply for "${event.title}".`
              : "Choose a fictional DJ to apply for this event."}
          </Text>

          <FeedbackBanner
            tone="info"
            message="Demo mode: no real DJs are contacted. These profiles come from the sample roster."
          />

          {error ? <FeedbackBanner tone="error" message={error} /> : null}

          <ScrollView
            style={styles.list}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          >
            {mockDjs.map((dj) => {
              const applied = appliedDjIds.includes(dj.id);

              return (
                <Pressable
                  key={dj.id}
                  accessibilityRole="button"
                  accessibilityLabel={
                    applied
                      ? `${dj.name} has already applied`
                      : `Simulate request from ${dj.name}`
                  }
                  accessibilityState={{ disabled: applied }}
                  disabled={applied}
                  onPress={() => onSelect(dj)}
                  style={({ pressed }) => [
                    styles.option,
                    applied && styles.optionDisabled,
                    pressed && !applied && styles.optionPressed,
                  ]}
                >
                  <View style={styles.optionHeader}>
                    <Text
                      style={[
                        styles.optionName,
                        applied && styles.optionTextDisabled,
                      ]}
                    >
                      {dj.name}
                    </Text>
                    <View
                      style={[
                        styles.optionBadge,
                        applied && styles.optionBadgeApplied,
                      ]}
                    >
                      <Text
                        style={[
                          styles.optionBadgeText,
                          applied && styles.optionBadgeTextApplied,
                        ]}
                      >
                        {applied ? "Applied" : "Apply"}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.optionGenres}>
                    {dj.genres.join(" · ")}
                  </Text>
                  <Text style={styles.optionBio}>{dj.bio}</Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Cancel DJ selection"
            onPress={onCancel}
            style={({ pressed }) => [
              styles.cancelButton,
              pressed && styles.cancelPressed,
            ]}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.lg,
    backgroundColor: colors.overlay,
  },
  dialog: {
    width: "100%",
    maxWidth: 460,
    maxHeight: "85%",
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  title: {
    ...typography.cardTitle,
    fontSize: 20,
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },
  list: {
    flexGrow: 0,
    marginTop: spacing.xs,
  },
  listContent: {
    gap: spacing.sm,
    paddingBottom: spacing.xs,
  },
  option: {
    gap: 4,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceMuted,
  },
  optionPressed: {
    opacity: 0.75,
  },
  optionDisabled: {
    opacity: 0.5,
  },
  optionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  optionName: {
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
  optionTextDisabled: {
    color: colors.textDisabled,
  },
  optionBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
  },
  optionBadgeApplied: {
    backgroundColor: colors.surfaceMuted,
  },
  optionBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
    color: "#D8B4FE",
  },
  optionBadgeTextApplied: {
    color: colors.textDisabled,
  },
  optionGenres: {
    fontSize: 12,
    fontWeight: "600",
    color: "#D8B4FE",
  },
  optionBio: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
  },
  cancelButton: {
    minHeight: 48,
    marginTop: spacing.xs,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelPressed: {
    opacity: 0.7,
  },
  cancelText: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
});
