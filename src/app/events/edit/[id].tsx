import { router, Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppButton } from "@/components/app-button";
import { EventForm } from "@/components/event-form";
import { colors, maxContentWidth, spacing } from "@/constants/theme";
import { useGigSync } from "@/context/gigsync-context";
import { toEventFormValues, type EventFormValues } from "@/utils/events";

let noticeNonce = 0;

function nextNoticeAt() {
  noticeNonce += 1;
  return String(noticeNonce);
}

export default function EditEventScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { events, updateEvent } = useGigSync();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const event = events.find((item) => item.id === id);

  const handleSubmit = (values: EventFormValues) => {
    if (!event) return;

    const result = updateEvent(event.id, values);

    if (!result.ok) {
      setSubmitError(result.reason);
      return;
    }

    router.dismissTo({
      pathname: "/events",
      params: { notice: "updated", noticeAt: nextNoticeAt() },
    });
  };

  const handleCancel = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace("/events");
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["bottom"]}>
      <Stack.Screen options={{ title: "Edit Event" }} />
      {event ? (
        <EventForm
          key={JSON.stringify(toEventFormValues(event))}
          initialValues={toEventFormValues(event)}
          submitLabel="Save Changes"
          submitError={submitError}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      ) : (
        <View style={styles.missing}>
          <Text style={styles.missingTitle}>Event not found</Text>
          <Text style={styles.missingBody}>
            This event may have been deleted. Return to My Events to manage the
            rest of your lineup.
          </Text>
          <AppButton
            label="Back to My Events"
            onPress={() => router.replace("/events")}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  missing: {
    flex: 1,
    alignSelf: "center",
    width: "100%",
    maxWidth: maxContentWidth,
    justifyContent: "center",
    gap: spacing.sm,
    padding: spacing.lg,
  },
  missingTitle: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    color: colors.text,
  },
  missingBody: {
    marginBottom: spacing.md,
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
    color: colors.textSecondary,
  },
});
