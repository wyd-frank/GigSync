import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import { sampleBookingRequests, sampleEvents } from "@/data/sample-data";
import type {
  AddBookingRequestInput,
  AddEventInput,
  BookingRequest,
  GigEvent,
  GigSyncContextValue,
  GigSyncState,
  MutationResult,
  UpdateEventInput,
} from "@/types/gigsync";

const GigSyncContext = createContext<GigSyncContextValue | null>(null);

let idCounter = 0;

function createId(prefix: string) {
  idCounter += 1;
  return `${prefix}-${Date.now()}-${idCounter}`;
}

type GigSyncProviderProps = {
  children: ReactNode;
};

export function GigSyncProvider({ children }: GigSyncProviderProps) {
  const [state, setState] = useState<GigSyncState>({
    events: sampleEvents,
    bookingRequests: sampleBookingRequests,
  });

  const addEvent = (input: AddEventInput): GigEvent => {
    const event: GigEvent = {
      ...input,
      id: createId("event"),
      status: "available",
    };

    setState((prev) => ({
      ...prev,
      events: [...prev.events, event],
    }));

    return event;
  };

  const updateEvent = (
    id: string,
    updates: UpdateEventInput,
  ): MutationResult => {
    if (!state.events.some((event) => event.id === id)) {
      return { ok: false, reason: "Event not found." };
    }

    setState((prev) => ({
      ...prev,
      events: prev.events.map((event) =>
        event.id === id ? { ...event, ...updates } : event,
      ),
    }));

    return { ok: true };
  };

  const deleteEvent = (id: string): MutationResult => {
    if (!state.events.some((event) => event.id === id)) {
      return { ok: false, reason: "Event not found." };
    }

    setState((prev) => ({
      events: prev.events.filter((event) => event.id !== id),
      bookingRequests: prev.bookingRequests.filter(
        (request) => request.eventId !== id,
      ),
    }));

    return { ok: true };
  };

  const addBookingRequest = (
    input: AddBookingRequestInput,
  ): MutationResult => {
    const event = state.events.find((item) => item.id === input.eventId);

    if (!event) {
      return { ok: false, reason: "Event not found." };
    }

    if (event.status === "booked") {
      return { ok: false, reason: "This event already has a confirmed DJ." };
    }

    const hasApplied = state.bookingRequests.some(
      (request) =>
        request.eventId === input.eventId && request.djId === input.djId,
    );

    if (hasApplied) {
      return {
        ok: false,
        reason: "This DJ has already applied for this event.",
      };
    }

    const request: BookingRequest = {
      ...input,
      id: createId("request"),
      status: "pending",
    };

    setState((prev) => ({
      ...prev,
      bookingRequests: [...prev.bookingRequests, request],
    }));

    return { ok: true };
  };

  const acceptBookingRequest = (id: string): MutationResult => {
    const request = state.bookingRequests.find((item) => item.id === id);

    if (!request) {
      return { ok: false, reason: "Booking request not found." };
    }

    if (request.status !== "pending") {
      return { ok: false, reason: "Only pending requests can be accepted." };
    }

    const event = state.events.find((item) => item.id === request.eventId);

    if (!event) {
      return { ok: false, reason: "Associated event not found." };
    }

    if (event.status === "booked") {
      return { ok: false, reason: "This event already has a confirmed DJ." };
    }

    setState((prev) => ({
      events: prev.events.map((item) =>
        item.id === event.id ? { ...item, status: "booked" as const } : item,
      ),
      bookingRequests: prev.bookingRequests.map((item) => {
        if (item.eventId !== event.id) {
          return item;
        }

        if (item.id === request.id) {
          return { ...item, status: "accepted" as const };
        }

        if (item.status === "pending") {
          return { ...item, status: "declined" as const };
        }

        return item;
      }),
    }));

    return { ok: true };
  };

  const declineBookingRequest = (id: string): MutationResult => {
    const request = state.bookingRequests.find((item) => item.id === id);

    if (!request) {
      return { ok: false, reason: "Booking request not found." };
    }

    if (request.status !== "pending") {
      return { ok: false, reason: "Only pending requests can be declined." };
    }

    setState((prev) => ({
      ...prev,
      bookingRequests: prev.bookingRequests.map((item) =>
        item.id === id ? { ...item, status: "declined" as const } : item,
      ),
    }));

    return { ok: true };
  };

  return (
    <GigSyncContext.Provider
      value={{
        events: state.events,
        bookingRequests: state.bookingRequests,
        addEvent,
        updateEvent,
        deleteEvent,
        addBookingRequest,
        acceptBookingRequest,
        declineBookingRequest,
      }}
    >
      {children}
    </GigSyncContext.Provider>
  );
}

export function useGigSync() {
  const context = useContext(GigSyncContext);

  if (!context) {
    throw new Error("useGigSync must be used within a GigSyncProvider.");
  }

  return context;
}
