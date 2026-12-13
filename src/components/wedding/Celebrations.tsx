import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { events } from "@/lib/wedding";
import walima from "@/assets/walima-table.jpg";
import { Ornament } from "./Shell";

export const eventImages = { norwich: walima };

export function CelebrationCards() {
  const event = events.norwich;
  return (
    <section className="celebrations-section" id="wedding-details">
      <div className="section-heading">
        <p className="eyebrow">SAVE THE DATE</p>
        <h2>Our wedding day</h2>
        <Ornament />
        <p>We can’t wait to welcome you to our wedding reception in Norwich.</p>
      </div>
      <div className="wedding-info">
        <p>{event.description}</p>
        <div className="information-grid wedding-facts">
          {[
            ["Date", event.date],
            ["Time", event.time],
            ["Venue", event.venue],
            ["Address", event.address],
          ].map(([label, detail]) => (
            <div key={label}>
              <h3>{label}</h3>
              <p>{detail}</p>
            </div>
          ))}
        </div>
        <div className="wedding-actions">
          <Button asChild variant="outline">
            <a href="https://www.dunstonhallhotel.co.uk/" target="_blank" rel="noreferrer">
              Visit Dunston Hall <ArrowUpRight />
            </a>
          </Button>
          <Button asChild>
            <a href="/#rsvp">Kindly RSVP <ArrowUpRight /></a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function EventPage() {
  const event = events.norwich;
  return (
    <>
      <section className="event-cover">
        <img src={eventImages.norwich} alt="Wedding reception at Dunston Hall in Norwich" width="1200" height="800" />
        <div className="event-cover-text">
          <p className="eyebrow">NORWICH · {event.date}</p>
          <h1>{event.title}</h1>
          <p>{event.location}</p>
        </div>
      </section>
      <section className="event-story">
        <Ornament />
        <h2>With love, Dayyan & Sevgi</h2>
        <p>{event.description}</p>
        <Button asChild><a href="/#rsvp">Kindly RSVP <ArrowUpRight /></a></Button>
      </section>
      <section className="information-section">
        <p className="eyebrow">YOUR VISIT</p>
        <h2>The finer details</h2>
        <div className="information-grid">
          {[["Date", event.date], ["Time", event.time], ["Venue", event.venue], ["Address", event.address]].map(([label, detail]) => (
            <div key={label}><h3>{label}</h3><p>{detail}</p></div>
          ))}
        </div>
        <Button asChild variant="outline"><a href="https://www.dunstonhallhotel.co.uk/" target="_blank" rel="noreferrer">Visit Dunston Hall <ArrowUpRight /></a></Button>
      </section>
    </>
  );
}
