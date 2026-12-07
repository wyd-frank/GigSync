# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

## GigSync Shared State

Event and booking-request data live in a single in-memory React Context. There is no backend or persistence, so state resets on reload and starts from the fictional demo data in `src/data/sample-data.ts`. The provider is mounted once in `src/app/_layout.tsx`.

### Usage

```tsx
import { useGigSync } from "@/context/gigsync-context";

function Example() {
  const { events, bookingRequests, addEvent, acceptBookingRequest } =
    useGigSync();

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
| `date` | `string` | ISO date, e.g. `2026-01-17` |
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

Helper types: `AddEventInput`, `UpdateEventInput`, `AddBookingRequestInput`, `GigSyncState`, `GigSyncContextValue`, and `MutationResult` (`{ ok: true } | { ok: false; reason: string }`).

### Context functions

All functions are returned by `useGigSync()`.

| Function | Signature | Behavior |
| --- | --- | --- |
| `addEvent` | `(input: AddEventInput) => GigEvent` | Appends a new event with a generated id and `status: "available"`. |
| `updateEvent` | `(id: string, updates: UpdateEventInput) => MutationResult` | Merges updates into an existing event. Fails if the event does not exist. |
| `deleteEvent` | `(id: string) => MutationResult` | Removes the event and every booking request tied to its `eventId`, leaving no orphaned records. |
| `addBookingRequest` | `(input: AddBookingRequestInput) => MutationResult` | Adds a `pending` request. Fails if the event is missing or booked, or if the same DJ already applied for that event. |
| `acceptBookingRequest` | `(id: string) => MutationResult` | Accepts a pending request, marks its event `booked`, and declines all other pending requests for that event. Fails if the request is missing, not pending, or the event is already booked. |
| `declineBookingRequest` | `(id: string) => MutationResult` | Declines a pending request. Fails if the request is missing or not pending. The event stays `available`. |

### Business rules

- An event can have only one confirmed DJ. Accepting a request when the event is already `booked` is rejected.
- Accepting a request resolves that event's remaining `pending` requests to `declined`.
- A DJ cannot submit a second request for the same event. Because this check ignores status, a previously declined request also blocks re-application.
- Booking requests cannot be added to an event that is already `booked`.
- Deleting an event cascades to its booking requests.
- State is not persisted; refreshing the app restores the sample data.
