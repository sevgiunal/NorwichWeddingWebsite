import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/wedding/Shell";
import { CelebrationCards } from "@/components/wedding/Celebrations";
import { metadata } from "@/lib/wedding";
export const Route = createFileRoute("/celebrations")({
  head: () =>
    metadata(
      "Wedding Details",
      "Details for Dayyan and Sevgi’s wedding reception at Dunston Hall in Norwich.",
    ),
  component: Page,
});
function Page() {
  return (
    <Shell>
      <CelebrationCards />
    </Shell>
  );
}
