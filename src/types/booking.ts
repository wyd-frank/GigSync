// Booking types used by the promoter booking request management feature.

// A booking request can be in one of three states.
export type BookingStatus = "pending" | "accepted" | "declined";

// The music genres a DJ is allowed to play.
export type MusicGenre =
  | "Afrobeats"
  | "Amapiano"
  | "House"
  | "EDM"
  | "Hip Hop"
  | "R&B"
  | "Reggae"
  | "Dancehall";

// A DJ profile: who can be booked for events.
export interface DjProfile {
  /** Unique identifier, e.g. "dj-001". */
  id: string;
  name: string;
  email: string;
  phone: string;
  genres: MusicGenre[];
  /** Short blurb shown to the promoter. */
  bio: string;
}

// A booking request sent by a DJ to a promoter for a specific event.
export interface BookingRequest {
  /** Unique identifier, e.g. "bk-001". */
  id: string;
  /** The DJ who applied. Matches a DjProfile id. */
  djId: string;
  /** Display name of the DJ (copied here so lists can render without a lookup). */
  djName: string;
  /** The event being applied to, e.g. "evt-001". */
  eventId: string;
  /** Title of the event, e.g. "Lagos Beach Rave". */
  eventTitle: string;
  /** Event date in ISO format, e.g. "2026-12-18". */
  eventDate: string;
  genres: MusicGenre[];
  /** Current state of the request. */
  status: BookingStatus;
  /** When the DJ submitted the request, in ISO format. */
  submittedAt: string;
  /** Optional message the DJ wrote to the promoter. */
  message: string;
}
