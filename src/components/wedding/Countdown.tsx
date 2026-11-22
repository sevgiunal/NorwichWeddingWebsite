import { useEffect, useState } from "react";
import { events, remaining, type EventKey } from "@/lib/wedding";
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
      <p className="eyebrow">UNTIL WE CELEBRATE TOGETHER</p>
      <h2>Counting the moments</h2>
      <Ornament />
      <div className="countdown-grid">
        {(Object.keys(events) as EventKey[]).map((key) => (
          <article className="countdown-card" key={key}>
            <h3>{events[key].city}</h3>
            <p>{events[key].date}</p>
            <div className="countdown-numbers">
              {(now === null ? [null, null, null, null] : remaining(events[key].target, now)).map(
                (n, i) => (
                  <div key={i}>
                    <strong>{n === null ? "—" : String(n).padStart(2, "0")}</strong>
                    <span>{["DAYS", "HOURS", "MINUTES", "SECONDS"][i]}</span>
                  </div>
                ),
              )}
            </div>
          </article>
        ))}
      </div>
      <p className="fine-print">
        Newcastle counts down to the provisional 16:00 ceremony. Norwich counts down to the start of
        the wedding date, with reception timings to be confirmed. All times are UK local time.
      </p>
    </section>
  );
}
