import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type KeyboardTypeOptions,
} from "react-native";

import { AppButton } from "@/components/app-button";
import { FeedbackBanner } from "@/components/feedback-banner";
import {
  colors,
  maxContentWidth,
  radius,
  spacing,
  typography,
} from "@/constants/theme";
import {
  hasErrors,
  trimEventFormValues,
  validateEventForm,
  type EventFormErrors,
  type EventFormField,
  type EventFormValues,
} from "@/utils/events";

const EMPTY_VALUES: EventFormValues = {
  title: "",
  description: "",
  date: "",
  startTime: "",
  endTime: "",
  location: "",
  genre: "",
  coordinatorName: "",
  coordinatorEmail: "",
  coordinatorPhone: "",
};

type EventFormProps = {
  initialValues?: EventFormValues;
  submitLabel: string;
  submitError?: string | null;
  onSubmit: (values: EventFormValues) => void;
  onCancel: () => void;
};

type FormFieldProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  helper?: string;
  multiline?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  autoCorrect?: boolean;
};

function SectionHeading({ title, hint }: { title: string; hint: string }) {
  return (
    <View style={styles.sectionHeading}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionHint}>{hint}</Text>
    </View>
  );
}

function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  helper,
  multiline = false,
  keyboardType,
  autoCapitalize = "sentences",
  autoCorrect = false,
}: FormFieldProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textDisabled}
        selectionColor={colors.primary}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={autoCorrect}
        multiline={multiline}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[
          styles.input,
          multiline && styles.inputMultiline,
          focused && styles.inputFocused,
          !!error && styles.inputError,
        ]}
      />
      {error ? (
        <Text accessibilityLiveRegion="polite" style={styles.errorText}>
          {error}
        </Text>
      ) : helper ? (
        <Text style={styles.helperText}>{helper}</Text>
      ) : null}
    </View>
  );
}

export function EventForm({
  initialValues,
  submitLabel,
  submitError,
  onSubmit,
  onCancel,
}: EventFormProps) {
  const [values, setValues] = useState<EventFormValues>(
    initialValues ?? EMPTY_VALUES,
  );
  const [errors, setErrors] = useState<EventFormErrors>({});

  const updateField =
    (field: EventFormField) =>
    (text: string) => {
      setValues((prev) => ({ ...prev, [field]: text }));
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
    };

  const handleSubmit = () => {
    const nextErrors = validateEventForm(values);

    if (hasErrors(nextErrors)) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onSubmit(trimEventFormValues(values));
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {submitError ? (
            <FeedbackBanner tone="error" message={submitError} />
          ) : null}

          <Text style={styles.requiredNote}>
            All fields are required. Times use the 24-hour clock.
          </Text>

          <View style={styles.section}>
            <SectionHeading
              title="Event details"
              hint="What guests will see on the flyer"
            />

            <FormField
              label="Event title"
              value={values.title}
              onChangeText={updateField("title")}
              placeholder="Aurora Rooftop Sessions"
              error={errors.title}
              autoCapitalize="words"
            />

            <FormField
              label="Description"
              value={values.description}
              onChangeText={updateField("description")}
              placeholder="Describe the vibe, lineup, and what makes the night special."
              error={errors.description}
              multiline
              autoCorrect
            />
          </View>

          <View style={styles.section}>
            <SectionHeading
              title="Schedule & venue"
              hint="Local time · overnight sets supported"
            />

            <FormField
              label="Date"
              value={values.date}
              onChangeText={updateField("date")}
              placeholder="2027-01-16"
              error={errors.date}
              helper="YYYY-MM-DD"
              autoCapitalize="none"
            />

            <View style={styles.row}>
              <View style={styles.rowItem}>
                <FormField
                  label="Start time"
                  value={values.startTime}
                  onChangeText={updateField("startTime")}
                  placeholder="20:00"
                  error={errors.startTime}
                  helper="HH:MM"
                  autoCapitalize="none"
                />
              </View>
              <View style={styles.rowItem}>
                <FormField
                  label="End time"
                  value={values.endTime}
                  onChangeText={updateField("endTime")}
                  placeholder="01:00"
                  error={errors.endTime}
                  helper="HH:MM"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <FormField
              label="Location"
              value={values.location}
              onChangeText={updateField("location")}
              placeholder="Skyline Rooftop, Austin, TX"
              error={errors.location}
              autoCapitalize="words"
            />

            <FormField
              label="Genre"
              value={values.genre}
              onChangeText={updateField("genre")}
              placeholder="House"
              error={errors.genre}
              autoCapitalize="words"
            />

            <Text style={styles.note}>
              If the end time is earlier than the start time, the event is
              treated as an overnight gig.
            </Text>
          </View>

          <View style={styles.section}>
            <SectionHeading
              title="Coordinator"
              hint="Primary contact for this event"
            />

            <FormField
              label="Coordinator name"
              value={values.coordinatorName}
              onChangeText={updateField("coordinatorName")}
              placeholder="Maya Chen"
              error={errors.coordinatorName}
              autoCapitalize="words"
            />

            <FormField
              label="Coordinator email"
              value={values.coordinatorEmail}
              onChangeText={updateField("coordinatorEmail")}
              placeholder="maya@gigsync.demo"
              error={errors.coordinatorEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <FormField
              label="Coordinator phone"
              value={values.coordinatorPhone}
              onChangeText={updateField("coordinatorPhone")}
              placeholder="512-555-0142"
              error={errors.coordinatorPhone}
              keyboardType="phone-pad"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.actions}>
            <AppButton label={submitLabel} onPress={handleSubmit} />
            <AppButton
              label="Cancel"
              variant="secondary"
              onPress={onCancel}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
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
    gap: spacing.lg,
  },
  requiredNote: {
    ...typography.bodySmall,
    color: colors.textDisabled,
  },
  section: {
    gap: spacing.md,
  },
  sectionHeading: {
    gap: 2,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sectionTitle: {
    ...typography.label,
    fontSize: 12,
    letterSpacing: 1.1,
    color: "#D8B4FE",
  },
  sectionHint: {
    fontSize: 12,
    color: colors.textDisabled,
  },
  field: {
    gap: spacing.xs,
  },
  label: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
    color: colors.textSecondary,
  },
  input: {
    minHeight: 50,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    fontSize: 15,
    color: colors.text,
  },
  inputMultiline: {
    minHeight: 120,
    paddingTop: spacing.sm,
    textAlignVertical: "top",
  },
  inputFocused: {
    borderColor: colors.primary,
    backgroundColor: colors.surfaceRaised,
  },
  inputError: {
    borderColor: colors.danger,
  },
  errorText: {
    fontSize: 12,
    color: colors.danger,
  },
  helperText: {
    fontSize: 12,
    color: colors.textDisabled,
  },
  row: {
    flexDirection: "row",
    gap: spacing.md,
  },
  rowItem: {
    flex: 1,
  },
  note: {
    fontSize: 12,
    lineHeight: 18,
    color: colors.textSecondary,
  },
  actions: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
});
