import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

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

// Storage key for the persisted app state. Bump the suffix if the shape of
// GigSyncState changes so stale payloads are ignored instead of crashing.
const STORAGE_KEY = "gigsync-state-v1";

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
  const [hydrated, setHydrated] = useState(false);

  // Mutations read from a ref instead of the render closure so back-to-back
  // actions (for example two rapid accepts) always build on the latest state.
  const stateRef = useRef(state);

  const commitState = (next: GigSyncState) => {
    stateRef.current = next;
    setState(next);
  };

  // Restore the last saved state once on mount so booking decisions (and
  // event changes) survive a refresh. Unreadable or missing storage simply
  // keeps the sample data.
  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (cancelled || raw === null) return;

        const parsed = JSON.parse(raw) as Partial<GigSyncState>;
        if (Array.isArray(parsed.events) && Array.isArray(parsed.bookingRequests)) {
          const restored: GigSyncState = {
            events: parsed.events,
            bookingRequests: parsed.bookingRequests,
          };

          stateRef.current = restored;
          setState(restored);
        }
      } catch {
        // Fall back to sample data when storage is empty or corrupt.
      } finally {
        if (!cancelled) setHydrated(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // Save every state change after hydration. Skipping writes until the
  // initial read finishes prevents sample data from clobbering saved state.
  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {
      // Persistence is best-effort; ignore quota or serialization failures.
    });
  }, [hydrated, state]);

  const addEvent = (input: AddEventInput): GigEvent => {
    const event: GigEvent = {
      ...input,
      id: createId("event"),
      status: "available",
    };

    const current = stateRef.current;
    commitState({
      ...current,
      events: [...current.events, event],
    });

    return event;
  };

  const updateEvent = (
    id: string,
    updates: UpdateEventInput,
  ): MutationResult => {
    const current = stateRef.current;

    if (!current.events.some((event) => event.id === id)) {
      return { ok: false, reason: "Event not found." };
    }

    commitState({
      ...current,
      events: current.events.map((event) =>
        event.id === id ? { ...event, ...updates } : event,
      ),
    });

    return { ok: true };
  };

  const deleteEvent = (id: string): MutationResult => {
    const current = stateRef.current;

    if (!current.events.some((event) => event.id === id)) {
      return { ok: false, reason: "Event not found." };
    }

    commitState({
      events: current.events.filter((event) => event.id !== id),
      bookingRequests: current.bookingRequests.filter(
        (request) => request.eventId !== id,
      ),
    });

    return { ok: true };
  };

  const addBookingRequest = (
    input: AddBookingRequestInput,
  ): MutationResult => {
    const current = stateRef.current;
    const event = current.events.find((item) => item.id === input.eventId);

    if (!event) {
      return { ok: false, reason: "Event not found." };
    }

    if (event.status === "booked") {
      return { ok: false, reason: "This event already has a confirmed DJ." };
    }

    const hasApplied = current.bookingRequests.some(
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

    commitState({
      ...current,
      bookingRequests: [...current.bookingRequests, request],
    });

    return { ok: true };
  };

  const acceptBookingRequest = (id: string): MutationResult => {
    const current = stateRef.current;
    const request = current.bookingRequests.find((item) => item.id === id);

    if (!request) {
      return { ok: false, reason: "Booking request not found." };
    }

    if (request.status !== "pending") {
      return { ok: false, reason: "Only pending requests can be accepted." };
    }

    const event = current.events.find((item) => item.id === request.eventId);

    if (!event) {
      return { ok: false, reason: "Associated event not found." };
    }

    if (event.status === "booked") {
      return { ok: false, reason: "This event already has a confirmed DJ." };
    }

    commitState({
      events: current.events.map((item) =>
        item.id === event.id ? { ...item, status: "booked" as const } : item,
      ),
      bookingRequests: current.bookingRequests.map((item) => {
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
    });

    return { ok: true };
  };

  const declineBookingRequest = (id: string): MutationResult => {
    const current = stateRef.current;
    const request = current.bookingRequests.find((item) => item.id === id);

    if (!request) {
      return { ok: false, reason: "Booking request not found." };
    }

    if (request.status !== "pending") {
      return { ok: false, reason: "Only pending requests can be declined." };
    }

    commitState({
      ...current,
      bookingRequests: current.bookingRequests.map((item) =>
        item.id === id ? { ...item, status: "declined" as const } : item,
      ),
    });

    return { ok: true };
  };

  // Restore the original demo state. The persistence effect above writes the
  // fresh sample data back to storage on the next render.
  const resetDemoData = () => {
    commitState({
      events: sampleEvents.map((event) => ({ ...event })),
      bookingRequests: sampleBookingRequests.map((request) => ({ ...request })),
    });
  };

  return (
    <GigSyncContext.Provider
      value={{
        events: state.events,
        bookingRequests: state.bookingRequests,
        isHydrated: hydrated,
        resetDemoData,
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
