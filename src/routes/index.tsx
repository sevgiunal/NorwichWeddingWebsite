import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Invitation } from "@/components/wedding/Invitation";
import { Shell, Ornament } from "@/components/wedding/Shell";
import { CelebrationCards } from "@/components/wedding/Celebrations";
import { Countdowns } from "@/components/wedding/Countdown";
import { RsvpForm } from "@/components/wedding/RsvpForm";
import { metadata } from "@/lib/wedding";
export const Route = createFileRoute("/")({
  head: () =>
    metadata(
      "Our Wedding",
      "Join Dayyan and Sevgi for their wedding reception in Norwich on Sunday 21 March 2027.",
    ),
  component: Index,
});
function Index() {
  const [opened, setOpened] = useState(false);
  const onOpened = useCallback(() => setOpened(true), []);
  return (
    <>
      {!opened && <Invitation onOpened={onOpened} />}
      <div inert={!opened} aria-hidden={!opened}>
        <Shell>
          <section className="welcome">
            <div className="welcome-content">
              <p className="eyebrow">TOGETHER WITH OUR FAMILIES</p>
              <h1>
                Dayyan <span>&</span> Sevgi
              </h1>
              <p className="welcome-introduction">
                invite you to join us for our wedding reception/ walima in
                Norwich. It would mean so much to share this special day with you.
              </p>
              <div className="welcome-dates">
                <span>SUNDAY · 21 MARCH 2027 · NORWICH</span>
              </div>
              <div className="welcome-actions">
                <Button asChild variant="outline">
                  <a href="#wedding-details">Wedding details</a>
                </Button>
              </div>
              <Button asChild variant="link">
                <a href="#rsvp">
                  Kindly RSVP <Heart size={14} />
                </a>
              </Button>
            </div>
          </section>
          <CelebrationCards />
          <RsvpForm />
          <Countdowns />
        </Shell>
      </div>
    </>
  );
}
