import { useEffect, useState } from "react";
import { events, remaining } from "@/lib/wedding";
import { Ornament } from "./Shell";
export function Countdowns() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="countdown-section">
      <p className="eyebrow">UNTIL THE RECEPTION</p>
      <h2>Counting the moments</h2>
      <Ornament />
      <div className="countdown-grid">
        <article className="countdown-card">
          <h3>Norwich</h3>
          <p>{events.norwich.date}</p>
          <div className="countdown-numbers">
            {(now === null ? [null, null, null, null] : remaining(events.norwich.target, now)).map(
              (n, i) => (
                <div key={i}>
                  <strong>{n === null ? "—" : String(n).padStart(2, "0")}</strong>
                  <span>{["DAYS", "HOURS", "MINUTES", "SECONDS"][i]}</span>
                </div>
              ),
            )}
          </div>
        </article>
      </div>
      <p className="fine-print">
        We look forward to seeing you at 2:00 pm. All times are UK local time.
      </p>
    </section>
  );
}
