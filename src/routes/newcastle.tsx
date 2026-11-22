import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/wedding/Shell";
import { EventPage } from "@/components/wedding/Celebrations";
import { metadata } from "@/lib/wedding";
export const Route = createFileRoute("/newcastle")({
  head: () =>
    metadata(
      "Newcastle · Wedding & Henna Night",
      "Join Sevgi and Dayyan for their wedding ceremony and traditional Turkish henna night on Thursday 18 March 2027 in Newcastle.",
    ),
  component: Page,
});
function Page() {
  return (
    <Shell>
      <EventPage event="newcastle" />
    </Shell>
  );
}
