import { createFileRoute, redirect } from "@tanstack/react-router";
import { metadata } from "@/lib/wedding";
export const Route = createFileRoute("/rsvp")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "rsvp" });
  },
  head: () =>
    metadata(
      "Kindly RSVP",
      "Kindly reply to Dayyan and Sevgi for their Norwich wedding on Sunday 21 March 2027.",
    ),
  component: Page,
});
function Page() { return null; }
