export type EventStatus = "available" | "booked";

export type BookingStatus = "pending" | "accepted" | "declined";

export interface GigEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  genre: string;
  coordinatorName: string;
  coordinatorEmail: string;
  coordinatorPhone: string;
  status: EventStatus;
}

export interface BookingRequest {
  id: string;
  eventId: string;
  djId: string;
  djName: string;
  djGenre: string;
  djEmail: string;
  djPhone: string;
  status: BookingStatus;
}

export type AddEventInput = Omit<GigEvent, "id" | "status">;

export type UpdateEventInput = Partial<Omit<GigEvent, "id">>;

export type AddBookingRequestInput = Omit<BookingRequest, "id" | "status">;

export interface GigSyncState {
  events: GigEvent[];
  bookingRequests: BookingRequest[];
}

export type MutationResult = { ok: true } | { ok: false; reason: string };

export interface GigSyncContextValue extends GigSyncState {
  isHydrated: boolean;
  resetDemoData: () => void;
  addEvent: (input: AddEventInput) => GigEvent;
  updateEvent: (id: string, updates: UpdateEventInput) => MutationResult;
  deleteEvent: (id: string) => MutationResult;
  addBookingRequest: (input: AddBookingRequestInput) => MutationResult;
  acceptBookingRequest: (id: string) => MutationResult;
  declineBookingRequest: (id: string) => MutationResult;
}
