import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/wedding/Shell";
import { RsvpForm } from "@/components/wedding/RsvpForm";
import { metadata } from "@/lib/wedding";
export const Route = createFileRoute("/rsvp")({
  head: () =>
    metadata(
      "Kindly RSVP",
      "Reply privately to Sevgi and Dayyan for Newcastle, Norwich or both celebrations.",
    ),
  component: Page,
});
function Page() {
  return (
    <Shell>
      <RsvpForm />
    </Shell>
  );
}
