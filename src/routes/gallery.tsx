import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/wedding/Shell";
import { Gallery } from "@/components/wedding/Gallery";
import { metadata } from "@/lib/wedding";
export const Route = createFileRoute("/gallery")({
  head: () =>
    metadata(
      "Our Photographs",
      "Memories of Sevgi and Dayyan, their families and their wedding celebrations.",
    ),
  component: Page,
});
function Page() {
  return (
    <Shell>
      <Gallery />
    </Shell>
  );
}
