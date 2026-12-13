import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/wedding/Shell";
import { Gallery } from "@/components/wedding/Gallery";
import { metadata } from "@/lib/wedding";
export const Route = createFileRoute("/gallery")({
  head: () =>
    metadata(
      "Share Your Photos",
      "Upload your wedding reception photos for Dayyan and Sevgi to review.",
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
