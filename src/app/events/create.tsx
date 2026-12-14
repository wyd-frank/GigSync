import { router, Stack } from "expo-router";
import { useRef } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { EventForm } from "@/components/event-form";
import { colors } from "@/constants/theme";
import { useGigSync } from "@/context/gigsync-context";
import type { EventFormValues } from "@/utils/events";

let noticeNonce = 0;

function nextNoticeAt() {
  noticeNonce += 1;
  return String(noticeNonce);
}

export default function CreateEventScreen() {
  const { addEvent } = useGigSync();
  const submittedRef = useRef(false);

  const handleSubmit = (values: EventFormValues) => {
    if (submittedRef.current) return;
    submittedRef.current = true;

    addEvent(values);
    router.dismissTo({
      pathname: "/events",
      params: { notice: "created", noticeAt: nextNoticeAt() },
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
      <Stack.Screen options={{ title: "Create Event" }} />
      <EventForm
        submitLabel="Publish Event"
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
