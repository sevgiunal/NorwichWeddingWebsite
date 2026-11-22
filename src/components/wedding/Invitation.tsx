import { useEffect, useState } from "react";
import lace from "@/assets/embroidered-lace.jpg";
import { Button } from "@/components/ui/button";
export function Invitation({ onOpened }: { onOpened: () => void }) {
  const [opening, setOpening] = useState(false);
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);
  useEffect(() => {
    if (!opening) return;
    const id = setTimeout(onOpened, 1800);
    return () => clearTimeout(id);
  }, [opening, onOpened]);
  return (
    <div className={`invitation ${opening ? "is-opening" : ""}`}>
      <div className="lace-panels">
        {["top", "right", "bottom", "left"].map((side) => (
          <div key={side} className={`lace-panel lace-${side}`}>
            <img src={lace} alt="" width="1536" height="1536" />
            <div className="panel-edge" />
          </div>
        ))}
      </div>
      <Button
        className="wax-seal"
        aria-label="Open our wedding invitation"
        onClick={() => setOpening(true)}
        disabled={opening}
      >
        <span className="seal-ornament" aria-hidden="true">
          ❧
        </span>
        <span className="seal-initials">
          S <i>&</i> D
        </span>
        <span className="seal-ornament lower" aria-hidden="true">
          ❧
        </span>
      </Button>
    </div>
  );
}
