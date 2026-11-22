import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Menu, X, Leaf, Heart } from "lucide-react";
import { useState, type ReactNode } from "react";
export function Ornament() {
  return (
    <div className="ornament" aria-hidden="true">
      <span />
      <Leaf size={21} />
      <span />
    </div>
  );
}
export function Shell({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState(false);
  return (
    <>
      <header className="site-header">
        <Link className="nav-monogram" to="/">
          S <i>&</i> D
        </Link>
        <nav
          className={menu ? "navigation open" : "navigation"}
          aria-label="Main navigation"
          onClick={() => setMenu(false)}
        >
          <Link to="/celebrations">Our Celebrations</Link>
          <Link to="/newcastle">Newcastle</Link>
          <Link to="/norwich">Norwich</Link>
          <Link to="/countdown">Countdown</Link>
          <Button asChild variant="outline">
            <Link to="/rsvp">
              RSVP <Heart size={13} />
            </Link>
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
        <div className="footer-names">Sevgi & Dayyan</div>
        <p>Two cultures. Two celebrations. One love.</p>
        <div className="footer-dates">18 & 21 MARCH 2027 · UNITED KINGDOM</div>
        <Ornament />
        <Link to="/gallery">Our photographs</Link>
        <span> · </span>
        <Link to="/admin">For the couple</Link>
      </footer>
    </>
  );
}
