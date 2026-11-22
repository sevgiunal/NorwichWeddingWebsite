import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { ArrowUpRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import stationery from "@/assets/wedding-stationery.jpg";
import { Invitation } from "@/components/wedding/Invitation";
import { Shell, Ornament } from "@/components/wedding/Shell";
import { CelebrationCards } from "@/components/wedding/Celebrations";
import { Countdowns } from "@/components/wedding/Countdown";
import { metadata } from "@/lib/wedding";
export const Route = createFileRoute("/")({
  head: () =>
    metadata(
      "Our Wedding",
      "Celebrate the marriage of Sevgi Unal and Dayyan Mirza in Newcastle and Norwich, 18 and 21 March 2027.",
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
            <img
              className="welcome-background"
              src={stationery}
              alt=""
              width="1536"
              height="1024"
            />
            <div className="welcome-content">
              <p className="eyebrow">TOGETHER WITH OUR FAMILIES</p>
              <h1>
                Sevgi <span>&</span> Dayyan
              </h1>
              <Ornament />
              <p className="welcome-subtitle">A celebration of love, family and two cultures.</p>
              <p className="welcome-introduction">
                Together with our families, we invite you to celebrate our marriage through two
                special occasions. We are bringing together our Turkish and Pakistani traditions,
                and it would mean so much to have you celebrate with us.
              </p>
              <div className="welcome-dates">
                <span>18 MARCH 2027 · NEWCASTLE</span>
                <span className="date-flower">✧</span>
                <span>21 MARCH 2027 · NORWICH</span>
              </div>
              <div className="welcome-actions">
                <Button asChild variant="outline">
                  <Link to="/newcastle">
                    Explore Newcastle <ArrowUpRight />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/norwich">
                    Explore Norwich <ArrowUpRight />
                  </Link>
                </Button>
              </div>
              <Button asChild variant="link">
                <Link to="/rsvp">
                  Kindly RSVP <Heart size={14} />
                </Link>
              </Button>
            </div>
          </section>
          <CelebrationCards />
          <Countdowns />
        </Shell>
      </div>
    </>
  );
}
