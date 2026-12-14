# GigSync

GigSync is a promoter-focused DJ booking and event management app built for the
TECH 3620 hackathon with Expo, React Native, TypeScript, and Expo Router. It
runs on iOS, Android, and the web.

## Run the app

```bash
npm install
npx expo start
```

Use the QR code or the web target from the Expo output. Type checking is
available with:

```bash
npx tsc --noEmit
```

## Promoter workflow

1. **Home** (`src/app/index.tsx`) opens the promoter dashboard. The Book action
   is intentionally disabled for this build.
2. **Dashboard** (`/dashboard`) summarizes available events, pending requests,
   and confirmed bookings, lists the next upcoming events and latest pending
   requests, and provides a **Reset Demo Data** control.
3. **Create Event** (`/events/create`) publishes a new event with
   `status: "available"`.
4. **My Events** (`/events`) lists every event with edit and delete actions.
   Available events also expose **Simulate DJ Request**, which adds a booking
   request from the fictional demo roster (no real DJ is contacted).
5. **Booking Inbox** (`/bookings/inbox`) lists requests with filters. Accepting
   a request books the event and declines the event's other pending requests;
   declining leaves the event available.
6. **Confirmed Bookings** (`/bookings/confirmed`) shows accepted requests and
   their events.

## Persistence and demo data

- A single `GigSyncProvider` in `src/app/_layout.tsx` owns all event and booking
  state. A loading screen is shown until AsyncStorage hydration finishes, so
  screens never read or edit sample data before saved state is restored.
- The provider loads from and writes to the `gigsync-state-v1` key using
  `@react-native-async-storage/async-storage`. Writes are skipped until the
  initial read completes.
- The seed data lives in `src/data/sample-data.ts`. Demo events are dated in
  January–February 2027 so they stay in the future for the demo.
- **Reset Demo Data** on the dashboard restores the original events and booking
  requests. Persisted data from older builds is not migrated; reset (or clearing
  app storage) is required to see updated seed data.
- Storage is local to the device/browser. There is no backend, account, or
  cross-device sync, and clearing site/app storage removes all changes.

## Usage

```tsx
import { useGigSync } from "@/context/gigsync-context";

function Example() {
  const {
    events,
    bookingRequests,
    isHydrated,
    resetDemoData,
    addEvent,
    acceptBookingRequest,
  } = useGigSync();

  // ...
}
```

### Interfaces (`src/types/gigsync.ts`)

`GigEvent`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `string` | Generated for new events |
| `title` | `string` | |
| `description` | `string` | |
| `date` | `string` | ISO date, e.g. `2027-01-16` |
| `startTime` | `string` | e.g. `20:00` |
| `endTime` | `string` | e.g. `01:00` |
| `location` | `string` | |
| `genre` | `string` | |
| `coordinatorName` | `string` | |
| `coordinatorEmail` | `string` | |
| `coordinatorPhone` | `string` | |
| `status` | `"available" \| "booked"` | |

`BookingRequest`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `string` | Generated for new requests |
| `eventId` | `string` | Links to `GigEvent.id` |
| `djId` | `string` | |
| `djName` | `string` | |
| `djGenre` | `string` | |
| `djEmail` | `string` | |
| `djPhone` | `string` | |
| `status` | `"pending" \| "accepted" \| "declined"` | |

Helper types: `AddEventInput`, `UpdateEventInput`, `AddBookingRequestInput`,
`GigSyncState`, `GigSyncContextValue`, and `MutationResult`
(`{ ok: true } | { ok: false; reason: string }`).

### Context functions

All functions are returned by `useGigSync()`.

| Function | Signature | Behavior |
| --- | --- | --- |
| `isHydrated` | `boolean` | `true` once AsyncStorage loading has finished. |
| `resetDemoData` | `() => void` | Restores the sample events and booking requests. |
| `addEvent` | `(input: AddEventInput) => GigEvent` | Appends a new event with a generated id and `status: "available"`. |
| `updateEvent` | `(id: string, updates: UpdateEventInput) => MutationResult` | Merges updates into an existing event. Fails if the event does not exist. |
| `deleteEvent` | `(id: string) => MutationResult` | Removes the event and every booking request tied to its `eventId`, leaving no orphaned records. |
| `addBookingRequest` | `(input: AddBookingRequestInput) => MutationResult` | Adds a `pending` request. Fails if the event is missing or booked, or if the same DJ already applied for that event. |
| `acceptBookingRequest` | `(id: string) => MutationResult` | Accepts a pending request, marks its event `booked`, and declines all other pending requests for that event. Fails if the request is missing, not pending, or the event is already booked. |
| `declineBookingRequest` | `(id: string) => MutationResult` | Declines a pending request. Fails if the request is missing or not pending. The event stays `available`. |

### Business rules

- An event can have only one confirmed DJ. Accepting a request when the event is
  already `booked` is rejected.
- Accepting a request resolves that event's remaining `pending` requests to
  `declined`.
- A DJ cannot submit a second request for the same event. Because this check
  ignores status, a previously declined request also blocks re-application.
- Booking requests cannot be added to an event that is already `booked`.
- Deleting an event cascades to its booking requests.
- Simulated requests come from the three fictional profiles in
  `src/data/mockBookings.ts`; the picker disables DJs who already applied.
- State persists locally through AsyncStorage and can be restored with
  **Reset Demo Data**.

## Limitations

- No backend, authentication, or role management — everyone shares the same
  local promoter state.
- No real DJ application flow; requests are simulated from the demo roster.
- Data is stored per device/browser and is not synchronized.
- There is no data migration between storage versions; reset the demo data after
  pulling seed-data changes.
