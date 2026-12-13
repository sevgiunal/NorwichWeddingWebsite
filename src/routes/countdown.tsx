import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/wedding/Shell";
import { Countdowns } from "@/components/wedding/Countdown";
import { metadata } from "@/lib/wedding";
export const Route = createFileRoute("/countdown")({
  head: () =>
    metadata(
      "Counting the Moments",
      "Count down to Dayyan and Sevgi’s wedding in Norwich on Sunday 21 March 2027.",
    ),
  component: Page,
});
function Page() {
  return (
    <Shell>
      <Countdowns />
    </Shell>
  );
}
