import { Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { colors, spacing } from "@/constants/theme";

export default function ConfirmedBookingsScreen() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Confirmed Bookings" }} />
      <Text style={styles.title}>Confirmed Bookings</Text>
      <Text style={styles.body}>
        Confirmed bookings are being built by your teammate. This route is a
        placeholder for now.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    padding: spacing.lg,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    color: colors.text,
  },
  body: {
    maxWidth: 360,
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
    color: colors.textSecondary,
  },
});
