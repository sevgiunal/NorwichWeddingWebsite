import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/wedding/Shell";
import { EventPage } from "@/components/wedding/Celebrations";
import { metadata } from "@/lib/wedding";
export const Route = createFileRoute("/norwich")({
  head: () =>
    metadata(
      "Our Wedding in Norwich",
      "Join Dayyan and Sevgi for their wedding reception at Dunston Hall in Norwich on Sunday 21 March 2027.",
    ),
  component: Page,
});
function Page() {
  return (
    <Shell>
      <EventPage />
    </Shell>
  );
}
