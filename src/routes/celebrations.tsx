import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/wedding/Shell";
import { CelebrationCards } from "@/components/wedding/Celebrations";
import { metadata } from "@/lib/wedding";
export const Route = createFileRoute("/celebrations")({
  head: () =>
    metadata(
      "Our Celebrations",
      "Two special celebrations: a Turkish henna night in Newcastle and a walima reception in Norwich.",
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
