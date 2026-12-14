# GigSync

GigSync is a promoter-first DJ booking and event management app built for the
TECH 3620 hackathon. Promoters can publish events, collect simulated DJ booking
requests, accept or decline applicants, and keep a confirmed lineup — all from a
single dark, nightlife-inspired workspace.

The app runs on iOS, Android, and the web with Expo and React Native. This build
focuses exclusively on the **promoter experience**; the DJ side is simulated with
a fictional roster so the full booking loop can be demonstrated without a
backend.

## The problem

Independent promoters juggle event details, DJ outreach, and booking decisions
across group chats and spreadsheets. GigSync brings those pieces together:

- One place to draft and publish events.
- A booking inbox that makes pending requests easy to triage.
- A confirmed-bookings view with every DJ and coordinator contact detail.
- Local persistence so a demo survives a refresh.

## Features

- **Branded home screen** with a working **Promote** entry point and a disabled
  **Book — Coming Soon** action.
- **Promoter dashboard** with available, pending, and confirmed counts, next
  upcoming events, latest pending requests, quick navigation, and a demo reset.
- **Event management**: create, edit, and delete events with validation for
  dates, 24-hour times, contact details, and overnight schedules.
- **Simulated DJ requests** from a fictional roster, with duplicate-request
  prevention per event.
- **Booking inbox** with All / Pending / Confirmed / Declined filters and working
  Accept / Decline actions.
- **Confirmed bookings** with event schedule, venue, DJ contact, and coordinator
  contact details.
- **Persistence** through AsyncStorage with a hydration gate, plus **Reset Demo
  Data** to restore the seeded state.
- **Cross-platform UI** built on a shared theme, reusable buttons/cards, and
  responsive content widths for web and mobile.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Expo SDK 58 (`expo@~58.1.3`) |
| Runtime | React 19.3, React Native 0.88 |
| Navigation | Expo Router 58 (typed routes) |
| Language | TypeScript ~6.0 |
| Storage | `@react-native-async-storage/async-storage` |
| Styling | React Native `StyleSheet` + shared theme tokens |
| Tooling | React Compiler, Expo CLI, `tsc`, `expo-doctor` |

No backend, authentication, or external APIs are used.

## Getting started

### Prerequisites

- Node.js LTS and npm
- For iPhone testing: the **Expo Go** app from the App Store
- Phone and computer on the same Wi-Fi network (for the default LAN mode)

### Install

```bash
npm install
```

### Run on the web

```bash
npx expo start
```

Press `w` in the terminal, or run the web script directly:

```bash
npm run web
```

### Run on an iPhone with Expo Go

1. Install **Expo Go** from the App Store and open it once.
2. From the project folder, start the dev server:

   ```bash
   npx expo start
   ```

3. Scan the QR code shown in the terminal with the iPhone Camera app, then tap
   the banner to open GigSync in Expo Go.
4. If the LAN connection is blocked (for example by a firewall or guest Wi-Fi),
   retry with a tunnel:

   ```bash
   npx expo start --tunnel
   ```

   Expo may prompt to install `@expo/ngrok` the first time.

GigSync only uses Expo Go-compatible modules, so no custom development build is
required. If Expo Go reports an SDK mismatch, update Expo Go from the App Store.

### Useful commands

```bash
npm run ios          # open the iOS simulator (macOS)
npm run android      # open an Android emulator
npm run web          # start the web target
npx tsc --noEmit     # typecheck
npx expo-doctor      # diagnose dependency/config issues
npx expo export --platform web   # build the web bundle
```

## Demo walkthrough

The app ships with three seeded events in January–February 2027 and six booking
requests, so the dashboard is populated on first launch.

1. **Home** — tap **Promote** to enter the promoter dashboard. **Book** stays
   disabled and labeled **Coming Soon**.
2. **Dashboard** — review available, pending, and confirmed counts, upcoming
   events, and the latest pending DJ requests.
3. **Create Event** — publish a new event. Every field is required; dates use
   `YYYY-MM-DD` and times use `HH:MM`. An end time earlier than the start time is
   treated as an overnight gig.
4. **My Events** — edit or delete an event, or tap **Simulate DJ Request** on an
   available event to add a request from the fictional roster. A DJ cannot apply
   to the same event twice.
5. **Booking Inbox** — filter requests and accept or decline them. Accepting a
   request books the event and automatically declines that event's other pending
   requests. Declining leaves the event available.
6. **Confirmed Bookings** — see the accepted DJ, event schedule, venue, and both
   DJ and coordinator contact details.
7. **Persistence** — refresh or reopen the app; your changes remain. Use
   **Reset Demo Data** on the dashboard to restore the seeded events and
   requests.

> Demo data is fictional. Simulated requests never contact a real DJ, and all
> state stays on the current device or browser.

## Routes

| Route | File | Purpose |
| --- | --- | --- |
| `/` | `src/app/index.tsx` | Branded home with Promote and disabled Book |
| `/dashboard` | `src/app/dashboard.tsx` | Promoter overview, stats, demo reset |
| `/events` | `src/app/events.tsx` | Event lineup with edit, delete, simulate |
| `/events/create` | `src/app/events/create.tsx` | Create and publish an event |
| `/events/edit/[id]` | `src/app/events/edit/[id].tsx` | Edit or handle a missing event |
| `/bookings/inbox` | `src/app/bookings/inbox.tsx` | Filter and resolve booking requests |
| `/bookings/confirmed` | `src/app/bookings/confirmed.tsx` | Confirmed DJ and event details |

## Project structure

```text
src/
  app/                    Expo Router screens and layouts
    _layout.tsx           Root Stack, theme provider, hydration gate
    index.tsx             Home screen
    dashboard.tsx         Promoter dashboard
    events.tsx            My Events
    events/create.tsx     Create Event
    events/edit/[id].tsx  Edit Event
    bookings/inbox.tsx    Booking Inbox
    bookings/confirmed.tsx
  components/             Reusable UI
    app-button.tsx        Primary/secondary action button
    nav-card.tsx          Dashboard navigation card
    event-card.tsx        Event flyer card
    event-form.tsx        Shared create/edit form with validation UI
    BookingCard.tsx       Booking request card + date formatting
    confirm-dialog.tsx    Destructive-action confirmation modal
    dj-picker-dialog.tsx  Simulated DJ request picker
    feedback-banner.tsx   Inline banners and auto-dismissing toasts
  constants/theme.ts      Colors, spacing, radius, typography, shadows
  context/
    gigsync-context.tsx   Shared state, mutations, AsyncStorage persistence
  data/
    sample-data.ts        Seeded events and booking requests
    mockBookings.ts       Fictional DJ roster and reference requests
  types/
    gigsync.ts            Shared app state types (events, requests, context)
    booking.ts            Booking UI/DJ profile types
  utils/events.ts         Validation, date helpers, form conversion
assets/                   Icons, splash art, images
app.json                  Expo config (typed routes, React Compiler)
```

## State and persistence

- `GigSyncProvider` in `src/app/_layout.tsx` owns all events and booking
  requests. `useGigSync()` exposes the state and mutation functions.
- The root navigator shows a loading screen until AsyncStorage hydration
  finishes, so screens never read or write sample data before saved state is
  restored.
- State is stored under the key `gigsync-state-v1`. Writes are skipped until the
  first read completes, and corrupt/empty storage falls back to seed data.
- Mutations read from a ref and commit atomically, so rapid actions always build
  on the latest state.
- **Reset Demo Data** restores `sampleEvents` and `sampleBookingRequests` from
  `src/data/sample-data.ts`. There is no storage migration between schema
  versions; reset or clear app/site storage after pulling new seed data.

### Shared types

`src/types/gigsync.ts`

| Type | Notes |
| --- | --- |
| `GigEvent` | Event details, ISO `date`, `HH:MM` times, coordinator contact, `status: "available" \| "booked"` |
| `BookingRequest` | Links `eventId` to a DJ, stores DJ contact/genre, `status: "pending" \| "accepted" \| "declined"` |
| `AddEventInput` / `UpdateEventInput` | Inputs for event mutations |
| `AddBookingRequestInput` | Input for simulated booking requests |
| `GigSyncState` | `{ events, bookingRequests }` |
| `MutationResult` | `{ ok: true } \| { ok: false; reason: string }` |

`src/types/booking.ts` supplies the richer booking-card view model, `DjProfile`,
`MusicGenre`, and the mock roster. The inbox maps shared context requests into
that view model at render time so the shared state stays lean.

### Context API

| Function | Behavior |
| --- | --- |
| `isHydrated` | `true` once AsyncStorage loading has finished |
| `resetDemoData()` | Restores seeded events and requests |
| `addEvent(input)` | Appends an event with a generated id and `status: "available"` |
| `updateEvent(id, updates)` | Merges updates; fails if the event is missing |
| `deleteEvent(id)` | Removes the event and cascades to its booking requests |
| `addBookingRequest(input)` | Adds a pending request; rejects missing/booked events and duplicate DJs |
| `acceptBookingRequest(id)` | Accepts a pending request, books the event, declines other pending requests for that event |
| `declineBookingRequest(id)` | Declines a pending request; the event stays available |

### Business rules

- An event can have only one confirmed DJ.
- Accepting a request resolves that event's remaining pending requests to
  declined.
- A DJ cannot submit a second request for the same event, even if the previous
  request was declined.
- Requests cannot be added to an event that is already booked.
- Deleting an event deletes all of its booking requests.
- Simulated requests come from `src/data/mockBookings.ts`; the picker disables
  DJs who have already applied.

## Design system

The visual language is a dark background with purple accents, defined once in
`src/constants/theme.ts`:

- `colors` — surfaces, borders, primary/accent, and semantic success, warning,
  and danger tones.
- `spacing` / `radius` — consistent 4/8/16/24/32 spacing and rounded corners.
- `typography` — display, title, card title, body, label, eyebrow, and stat
  styles.
- `shadows` — soft card elevation and purple glow variants.
- `maxContentWidth` — keeps the layout readable on wide web screens.

Reusable components consume these tokens so visual changes stay consistent
across the home screen, dashboard, event surfaces, booking screens, and dialogs.

## Team contributions

| Contributor | Contributions |
| --- | --- |
| **Frankie Sosa** | Project scaffold and Expo SDK 58 configuration; navigation and routing; promoter dashboard and shared data infrastructure; event creation, editing, and deletion; booking integration across events and shared context; cross-platform QA and edge-case fixes |
| **Stella Agboje** | Booking interfaces and mock DJ data; booking management screens and components; booking feature branch and merge; integration of booking screens with persistent shared state |

## Known limitations

- **Promoter-only build.** The DJ experience and the **Book** flow are not
  implemented; **Book** is intentionally disabled.
- **No backend or authentication.** Everyone shares one local promoter state,
  and no data syncs across devices.
- **Simulated requests.** DJ applicants come from a fixed fictional roster; no
  real DJ is contacted.
- **AsyncStorage only.** Data is local to the device/browser and is removed when
  app or site storage is cleared. There is no schema migration between storage
  versions.
- **No checked-in ESLint config.** `npx expo lint` offers to install
  `eslint-config-expo` on first run; type checking and `expo-doctor` are the
  primary verification steps for this submission.
