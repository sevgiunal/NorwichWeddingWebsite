import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Invitation } from "@/components/wedding/Invitation";
import { Shell } from "@/components/wedding/Shell";
import { CelebrationCards } from "@/components/wedding/Celebrations";
import { Countdowns } from "@/components/wedding/Countdown";
import { RsvpForm } from "@/components/wedding/RsvpForm";
import { events, metadata } from "@/lib/wedding";
import initialPicture from "@/assets/initial pic.png";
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
  const event = events.norwich;
  return (
    <>
      {!opened && <Invitation onOpened={onOpened} />}
      <div inert={!opened} aria-hidden={!opened}>
        <Shell>
          <section
            className="welcome editorial-hero"
            style={{
              backgroundImage: `linear-gradient(90deg, rgb(24 37 29 / 72%), rgb(24 37 29 / 42%)), url(${initialPicture})`,
            }}
          >
            <div className="welcome-content">
              <p className="eyebrow">TOGETHER WITH THEIR FAMILIES</p>
              <p className="hero-family-names">
                {event.groomFamily}
                <br />
                {event.brideFamily}
              </p>
              <p className="hero-invitation">invite you to celebrate the Walima of</p>
              <h1>
                Dayyan <span>&amp;</span> Sevgi
              </h1>
              <div className="hero-rule" />
              <p className="welcome-introduction">
                A day of love, family and blessings at Dunston Hall.
              </p>
              <div className="welcome-actions">
                <Button asChild variant="outline">
                  <a href="#wedding-details">Explore the day</a>
                </Button>
                <Button asChild>
                  <a href="#rsvp">
                    Kindly RSVP <Heart size={14} />
                  </a>
                </Button>
              </div>
            </div>
          </section>
          <section className="date-band" aria-label="Wedding date and location">
            <p>{event.date}</p>
            <span>DUNSTON HALL · NORWICH</span>
            <div className="rsvp-family-list date-family-list">
              <ul>{event.rsvpFamilies.map((name) => <li key={name}>{name}</li>)}</ul>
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
