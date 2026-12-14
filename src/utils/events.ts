import type { AddEventInput, GigEvent } from "@/types/gigsync";

export type EventFormValues = AddEventInput;
export type EventFormField = keyof EventFormValues;
export type EventFormErrors = Partial<Record<EventFormField, string>>;

const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d\s().-]+$/;

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const MONTHS = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
] as const;

export function isValidDate(value: string): boolean {
  const match = DATE_PATTERN.exec(value);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export function isValidTime(value: string): boolean {
  return TIME_PATTERN.test(value);
}

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value);
}

export function isValidPhone(value: string): boolean {
  return PHONE_PATTERN.test(value) && value.replace(/\D/g, "").length >= 7;
}

export function isOvernight(startTime: string, endTime: string): boolean {
  if (!isValidTime(startTime) || !isValidTime(endTime)) return false;
  return endTime < startTime;
}

export function formatEventTimeRange(
  startTime: string,
  endTime: string,
): string {
  if (!startTime && !endTime) return "";
  if (!startTime) return endTime;
  if (!endTime) return startTime;
  return isOvernight(startTime, endTime)
    ? `${startTime} – ${endTime} (next day)`
    : `${startTime} – ${endTime}`;
}

export function getTodayIsoDate(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getEventDateParts(isoDate: string): {
  weekday: string;
  day: string;
  month: string;
} {
  const match = DATE_PATTERN.exec(isoDate);
  if (!match) {
    return { weekday: "", day: isoDate, month: "" };
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const weekday = WEEKDAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];

  return {
    weekday: weekday ?? "",
    day: match[3],
    month: MONTHS[month - 1] ?? "",
  };
}

export function validateEventForm(values: EventFormValues): EventFormErrors {
  const errors: EventFormErrors = {};

  if (!values.title.trim()) {
    errors.title = "Enter an event title.";
  }

  if (!values.description.trim()) {
    errors.description = "Enter an event description.";
  }

  if (!values.location.trim()) {
    errors.location = "Enter the event location.";
  }

  if (!values.genre.trim()) {
    errors.genre = "Enter a genre.";
  }

  if (!values.coordinatorName.trim()) {
    errors.coordinatorName = "Enter the coordinator's name.";
  }

  if (!values.date.trim()) {
    errors.date = "Enter the event date.";
  } else if (!isValidDate(values.date.trim())) {
    errors.date = "Use a real date in YYYY-MM-DD format.";
  }

  if (!values.startTime.trim()) {
    errors.startTime = "Enter a start time.";
  } else if (!isValidTime(values.startTime.trim())) {
    errors.startTime = "Use 24-hour HH:MM format.";
  }

  if (!values.endTime.trim()) {
    errors.endTime = "Enter an end time.";
  } else if (!isValidTime(values.endTime.trim())) {
    errors.endTime = "Use 24-hour HH:MM format.";
  } else if (
    isValidTime(values.startTime.trim()) &&
    values.startTime.trim() === values.endTime.trim()
  ) {
    errors.endTime = "End time must differ from the start time.";
  }

  const email = values.coordinatorEmail.trim();
  if (!email) {
    errors.coordinatorEmail = "Enter the coordinator's email.";
  } else if (!isValidEmail(email)) {
    errors.coordinatorEmail = "Enter a valid email address.";
  }

  const phone = values.coordinatorPhone.trim();
  if (!phone) {
    errors.coordinatorPhone = "Enter the coordinator's phone number.";
  } else if (!isValidPhone(phone)) {
    errors.coordinatorPhone = "Enter a valid phone number.";
  }

  return errors;
}

export function hasErrors(errors: EventFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function trimEventFormValues(
  values: EventFormValues,
): EventFormValues {
  return {
    title: values.title.trim(),
    description: values.description.trim(),
    date: values.date.trim(),
    startTime: values.startTime.trim(),
    endTime: values.endTime.trim(),
    location: values.location.trim(),
    genre: values.genre.trim(),
    coordinatorName: values.coordinatorName.trim(),
    coordinatorEmail: values.coordinatorEmail.trim(),
    coordinatorPhone: values.coordinatorPhone.trim(),
  };
}

export function toEventFormValues(event: GigEvent): EventFormValues {
  return {
    title: event.title,
    description: event.description,
    date: event.date,
    startTime: event.startTime,
    endTime: event.endTime,
    location: event.location,
    genre: event.genre,
    coordinatorName: event.coordinatorName,
    coordinatorEmail: event.coordinatorEmail,
    coordinatorPhone: event.coordinatorPhone,
  };
}
