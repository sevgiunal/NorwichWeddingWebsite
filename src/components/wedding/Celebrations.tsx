import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { events, type EventKey } from "@/lib/wedding";
import henna from "@/assets/turkish-henna.jpg";
import walima from "@/assets/walima-table.jpg";
import { Ornament } from "./Shell";
export const eventImages = { newcastle: henna, norwich: walima };
export function CelebrationCards() {
  return (
    <section className="celebrations-section">
      <div className="section-heading">
        <p className="eyebrow">TWO OCCASIONS, ONE BEAUTIFUL BEGINNING</p>
        <h2>Our celebrations</h2>
        <Ornament />
        <p>
          Join us in Newcastle, Norwich, or both — each celebration holds a special place in our
          story.
        </p>
      </div>
      <div className="celebration-grid">
        {(Object.keys(events) as EventKey[]).map((key, i) => (
          <article className="celebration-card" key={key}>
            <div className="celebration-image">
              <img
                src={eventImages[key]}
                alt={
                  key === "newcastle"
                    ? "Turkish henna tray with candles and burgundy embroidery"
                    : "Ivory and burgundy flowers on a walima table"
                }
                loading="lazy"
                width="1200"
                height="800"
              />
              <span className="image-label">
                {i === 0 ? "THE FIRST CELEBRATION" : "THE SECOND CELEBRATION"}
              </span>
            </div>
            <div className="celebration-body">
              <p className="eyebrow">{events[key].city.toUpperCase()} · MARCH 2027</p>
              <h3>{events[key].title}</h3>
              <p className="event-date">{events[key].date}</p>
              <p className="location">
                <MapPin size={14} />
                {events[key].location}
              </p>
              <p>
                {key === "newcastle"
                  ? "A short wedding ceremony, followed by a traditional Turkish henna night."
                  : "An elegant walima reception."}
              </p>
              <Button asChild variant="link">
                <Link to={key === "newcastle" ? "/newcastle" : "/norwich"}>
                  Discover {events[key].city}
                  <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export function EventPage({ event }: { event: EventKey }) {
  const e = events[event];
  return (
    <>
      <section className="event-cover">
        <img
          src={eventImages[event]}
          alt={
            event === "newcastle"
              ? "Turkish henna celebration details"
              : "Walima reception details"
          }
          width="1200"
          height="800"
        />
        <div className="event-cover-text">
          <p className="eyebrow">
            {e.city.toUpperCase()} · {e.date}
          </p>
          <h1>{e.title}</h1>
          <p>{e.location}</p>
        </div>
      </section>
      <section className="event-story">
        <Ornament />
        <h2>
          {event === "newcastle"
            ? "A night of love & tradition"
            : "A celebration of our next chapter"}
        </h2>
        <p>{e.description}</p>
        {event === "newcastle" && (
          <div className="tradition-note">
            <h3>From ceremony to henna night</h3>
            <p>
              All invited guests join the short wedding ceremony. Afterwards, the men will depart,
              and the evening will continue with the traditional Turkish henna celebration.
            </p>
          </div>
        )}
        <Button asChild>
          <Link to="/rsvp">
            RSVP to our celebrations <ArrowUpRight />
          </Link>
        </Button>
      </section>
      <section className="information-section">
        <p className="eyebrow">YOUR VISIT</p>
        <h2>The finer details</h2>
        <div className="information-grid">
          {(event === "newcastle"
            ? ["Venue", "Venue address", "Ceremony time", "Henna night starts"]
            : ["Venue", "Venue address", "Directions", "Reception timings"]
          ).map((label) => (
            <div key={label}>
              <h3>{label}</h3>
              <p>
                {event === "newcastle"
                  ? label === "Venue"
                    ? events.newcastle.venue
                    : label === "Venue address"
                      ? events.newcastle.address
                      : label === "Ceremony time"
                        ? `${events.newcastle.ceremonyTime} (provisional)`
                        : events.newcastle.hennaTime
                  : label === "Venue"
                    ? "Dunston Hall, Norwich, Norfolk"
                    : "To be confirmed"}
              </p>
            </div>
          ))}
        </div>
        {event === "norwich" && (
          <Button asChild variant="outline">
            <a href="https://www.dunstonhallhotel.co.uk/" target="_blank" rel="noreferrer">
              Visit Dunston Hall <ArrowUpRight />
            </a>
          </Button>
        )}
      </section>
    </>
  );
}
