import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Menu, X, Leaf, Heart, Music2, Pause } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import piano from "@/assets/piano.mp3";
export function Ornament() {
  return (
    <div className="ornament" aria-hidden="true">
      <span />
      <Leaf size={21} />
      <span />
    </div>
  );
}
function MusicControl() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setPlaying(false);
      }
    } else {
      audio.pause();
    }
  }

  return (
    <>
      <audio ref={audioRef} src={piano} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button
        className="music-control"
        type="button"
        onClick={toggleMusic}
        aria-label={playing ? "Pause wedding music" : "Play wedding music"}
        aria-pressed={playing}
      >
        {playing ? <Pause size={15} /> : <Music2 size={15} />}
        <span>{playing ? "Pause music" : "Play music"}</span>
      </button>
    </>
  );
}
export function Shell({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState(false);
  return (
    <>
      <header className="site-header">
        <Link className="nav-monogram" to="/">
          D <i>&</i> S
        </Link>
        <nav
          className={menu ? "navigation open" : "navigation"}
          aria-label="Main navigation"
          onClick={() => setMenu(false)}
        >
          <a href="/#wedding-details">Wedding details</a>
          <Link to="/gallery">Share your photos</Link>
          <Link to="/countdown">Countdown</Link>
          <Button asChild variant="outline">
            <a href="/#rsvp">
              RSVP <Heart size={13} />
            </a>
          </Button>
        </nav>
        <Button
          className="mobile-menu"
          variant="ghost"
          size="icon"
          aria-label={menu ? "Close menu" : "Open menu"}
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </Button>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="footer-names">Dayyan & Sevgi</div>
        <p>With love, Dayyan & Sevgi</p>
        <div className="footer-dates">21 MARCH 2027 · NORWICH</div>
        <Ornament />
        <Link to="/gallery">Share your photos</Link>
        <span> · </span>
        <Link to="/admin">For the couple</Link>
      </footer>
      <MusicControl />
    </>
  );
}
