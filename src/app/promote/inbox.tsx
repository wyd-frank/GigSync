import { Redirect } from "expo-router";

// The promoter booking inbox now lives at /bookings/inbox so there is a
// single implementation backed by the shared GigSync context. This route
// only redirects older links to the new screen.
export default function PromoteInboxRedirect() {
  return <Redirect href="/bookings/inbox" />;
}
