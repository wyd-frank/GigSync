This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md

## GigSync Project Scope

GigSync is a DJ booking and event management app for the TECH 3620 hackathon. This work focuses exclusively on the **promoter** experience.

- **Homepage** (`src/app/index.tsx`): Promote button navigates to the promoter dashboard; the Book button is disabled and labeled "Coming Soon".
- **Promoter dashboard** (`src/app/dashboard.tsx`): links to Create Event, My Events, Booking Inbox, and Confirmed Bookings.
- **Routes**: Create Event `/events/create`, My Events `/events`, Edit Event `/events/edit/[id]`, Booking Inbox `/bookings/inbox`, Confirmed Bookings `/bookings/confirmed`.
- **Theme**: shared dark background with purple accents in `src/constants/theme.ts`; reusable button and navigation card components live in `src/components/`. Event-specific UI lives in `event-form.tsx`, `event-card.tsx`, and `confirm-dialog.tsx`.
- **Ownership**: Event management (`src/app/events.tsx`, `src/app/events/create.tsx`, `src/app/events/edit/[id].tsx`, `src/utils/events.ts`, and the event components) is maintained by the current GigSync owner. Booking management (`src/app/bookings/*`, `src/components/BookingCard.tsx`, and booking types/data) is owned by the booking teammate — do not overwrite that implementation, and preserve booking behavior when touching shared context, theme, or types.
- **Constraints**: no backend, no authentication, and no unnecessary dependencies. Keep everything compatible with both web and mobile.
- Run `npx tsc --noEmit` before declaring work done.
