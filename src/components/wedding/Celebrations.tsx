import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { events } from "@/lib/wedding";
import dunstonHall from "@/assets/dunstonhall.jpg";
import walimaTable from "@/assets/walima-table.jpg";
import horse from "@/assets/horse.jpg";
import dresscode from "@/assets/dresscode.png";
import parking from "@/assets/parking.jpg";
import weddingGift from "@/assets/weddinggift.jpg";
import { Ornament } from "./Shell";

export const eventImages = { norwich: walimaTable };

function ArabicInvitationText({ event }: { event: (typeof events)["norwich"] }) {
  return (
    <>
      <div className="arabic-passage">
        <p className="arabic-script" lang="ar" dir="rtl">{event.arabicVerse}</p>
        <p className="verse-translation">{event.verseTranslation}</p>
      </div>
      <div className="arabic-blessing">
        <p className="arabic-script" lang="ar" dir="rtl">{event.arabicBlessing}</p>
        <p className="invitation-blessing">{event.blessing}</p>
      </div>
    </>
  );
}

function ParkingDetails({ event }: { event: (typeof events)["norwich"] }) {
  return (
    <section className="parking-feature" aria-labelledby="parking-heading">
      <div className="parking-copy">
        <p className="eyebrow">GETTING HERE</p>
        <h2 id="parking-heading">Parking</h2>
        <p>{event.parkingDirections}</p>
      </div>
      <div className="parking-illustration">
        <img src={parking} alt="Watercolour illustration of a green vintage car" width="1200" height="675" />
      </div>
    </section>
  );
}

function DressCodeDetails() {
  return (
    <section className="parking-feature dress-code-feature" aria-labelledby="dress-code-heading">
      <div className="parking-copy dress-code-copy">
        <p className="eyebrow">ATTIRE</p>
        <h2 id="dress-code-heading">Dress code</h2>
        <p>Formal</p>
      </div>
      <div className="dress-code-illustration">
        <img className="dress-code-image" src={dresscode} alt="Illustration of an elegant formal table setting" width="1152" height="2048" />
      </div>
    </section>
  );
}

function GiftDetails() {
  return (
    <section className="parking-feature gift-feature" aria-labelledby="gifts-heading">
      <div className="parking-copy gift-copy">
        <p className="eyebrow">A LITTLE NOTE</p>
        <h2 id="gifts-heading">Gifts</h2>
        <p>Your presence is the greatest gift of all. If you do wish to bring a gift, we kindly ask for no boxed presents. Thank you for understanding.</p>
      </div>
      <div className="gift-illustration">
        <img src={weddingGift} alt="A wedding gift illustration" />
      </div>
    </section>
  );
}

export function CelebrationCards() {
  const event = events.norwich;
  return (
    <section className="celebrations-section" id="wedding-details">
      <div className="editorial-story">
        <div className="editorial-photo horse-photo">
          <img src={horse} alt="A horse in the grounds of a country estate" width="736" height="952" />
        </div>
        <div className="editorial-copy">
          <ArabicInvitationText event={event} />
          <p>{event.description}</p>
          <p className="editorial-prayer">{event.closingPrayer}</p>
        </div>
      </div>
      <div className="venue-feature">
        <div className="venue-copy">
          <p className="eyebrow">WHERE IT ALL HAPPENS</p>
          <h2>{event.venue}</h2>
          <p>{event.location}</p>
          <div className="venue-facts">
            <div><span>DATE</span><strong>{event.date}</strong></div>
            <div><span>TIME</span><strong>{event.time}</strong></div>
            <div><span>ADDRESS</span><strong>{event.address}</strong></div>
          </div>
          <div className="wedding-actions">
            <Button asChild variant="outline">
              <a href="https://www.dunstonhallhotel.co.uk/" target="_blank" rel="noreferrer">Visit Dunston Hall <ArrowUpRight /></a>
            </Button>
            <Button asChild className="venue-rsvp-button"><a href="/#rsvp">Kindly RSVP <ArrowUpRight /></a></Button>
          </div>
        </div>
        <div className="editorial-photo hall-photo">
          <img src={dunstonHall} alt="Dunston Hall in Norwich" width="836" height="607" />
        </div>
      </div>
      <ParkingDetails event={event} />
      <GiftDetails />
      <DressCodeDetails />
    </section>
  );
}

export function EventPage() {
  const event = events.norwich;
  return (
    <>
      <section className="event-cover">
        <img src={eventImages.norwich} alt="An elegant Walima table decorated with flowers and candles" width="1200" height="800" />
        <div className="event-cover-text">
          <p className="eyebrow">NORWICH · {event.date}</p>
          <h1>{event.title}</h1>
          <p>{event.location}</p>
        </div>
      </section>
      <section className="event-story">
        <Ornament />
        <h2>With love, Dayyan &amp; Sevgi</h2>
        <ArabicInvitationText event={event} />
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
        <p className="invitation-blessing invitation-closing-prayer">{event.closingPrayer}</p>
        <Button asChild variant="outline"><a href="https://www.dunstonhallhotel.co.uk/" target="_blank" rel="noreferrer">Visit Dunston Hall <ArrowUpRight /></a></Button>
      </section>
      <ParkingDetails event={event} />
      <GiftDetails />
      <DressCodeDetails />
    </>
  );
}
