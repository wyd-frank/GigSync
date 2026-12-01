import type { BookingRequest, DjProfile } from "@/types/booking";

// ---------------------------------------------------------------------------
// Fictional DJ profiles (reference data)
// ---------------------------------------------------------------------------

export const mockDjs: DjProfile[] = [
  {
    id: "dj-001",
    name: "DJ Neptune Blaze",
    email: "neptune.blaze@example.com",
    phone: "+234 801 555 0101",
    genres: ["Afrobeats", "Amapiano"],
    bio: "High-energy Afrobeats selector known for sunrise beach sets.",
  },
  {
    id: "dj-002",
    name: "DJ Kestrel",
    email: "kestrel@example.com",
    phone: "+234 802 555 0102",
    genres: ["House", "EDM"],
    bio: "Underground house and EDM specialist with a 10 year residency.",
  },
  {
    id: "dj-003",
    name: "Mira Waves",
    email: "mira.waves@example.com",
    phone: "+234 803 555 0103",
    genres: ["R&B", "Hip Hop"],
    bio: "Smooth R&B and hip hop blends for rooftop and lounge crowds.",
  },
];

// ---------------------------------------------------------------------------
// Fictional events (referenced by the booking requests below)
//
//   evt-001 -> Lagos Beach Rave      (2026-12-18)
//   evt-002 -> Campus Groove Night   (2027-01-09)
//   evt-003 -> New Year's Eve Stage  (2026-12-31)
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Five booking requests across the three events above.
//
// Duplicate booking prevention test cases:
//   - evt-001 has TWO different DJs (bk-001 and bk-002)
//   - evt-003 has TWO different DJs (bk-004 and bk-005)
//   - dj-001 and dj-002 each apply to more than one event
// ---------------------------------------------------------------------------

export const mockBookingRequests: BookingRequest[] = [
  {
    id: "bk-001",
    djId: "dj-001",
    djName: "DJ Neptune Blaze",
    eventId: "evt-001",
    eventTitle: "Lagos Beach Rave",
    eventDate: "2026-12-18",
    genres: ["Afrobeats", "Amapiano"],
    status: "pending",
    submittedAt: "2026-11-20T10:15:00Z",
    message: "I would love to play the sunset slot at the beach rave!",
  },
  {
    id: "bk-002",
    djId: "dj-002",
    djName: "DJ Kestrel",
    eventId: "evt-001",
    eventTitle: "Lagos Beach Rave",
    eventDate: "2026-12-18",
    genres: ["House", "EDM"],
    status: "pending",
    submittedAt: "2026-11-21T14:40:00Z",
    message: "Bringing a full house set for the late night crowd.",
  },
  {
    id: "bk-003",
    djId: "dj-003",
    djName: "Mira Waves",
    eventId: "evt-002",
    eventTitle: "Campus Groove Night",
    eventDate: "2027-01-09",
    genres: ["R&B", "Hip Hop"],
    status: "pending",
    submittedAt: "2026-11-23T09:05:00Z",
    message: "Student friendly set, request to close the night.",
  },
  {
    id: "bk-004",
    djId: "dj-001",
    djName: "DJ Neptune Blaze",
    eventId: "evt-003",
    eventTitle: "New Year's Eve Stage",
    eventDate: "2026-12-31",
    genres: ["Afrobeats"],
    status: "accepted",
    submittedAt: "2026-11-18T18:30:00Z",
    message: "Counting down into 2027 with Afrobeats!",
  },
  {
    id: "bk-005",
    djId: "dj-002",
    djName: "DJ Kestrel",
    eventId: "evt-003",
    eventTitle: "New Year's Eve Stage",
    eventDate: "2026-12-31",
    genres: ["EDM", "House"],
    status: "declined",
    submittedAt: "2026-11-19T20:10:00Z",
    message: "Available all night, happy to play any slot.",
  },
];
