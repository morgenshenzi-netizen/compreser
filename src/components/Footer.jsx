import { Link } from "react-router-dom";
import { LinkedIn, Facebook } from "../icons.jsx";
import SantaHat from "./SantaHat.jsx";
import { isChristmas } from "../config.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="foot-clouds" aria-hidden="true">
        <img className="fc-img fc-light" src="/footer-clouds.png" alt="" draggable={false} />
        <img className="fc-img fc-dark" src="/footer-clouds-dark.png" alt="" draggable={false} />
      </div>

      <div className="foot-band">
        <div className="foot-top">
          <Link to="/" className="foot-logo">
            {isChristmas() && <SantaHat />}
            <span>Compreser</span>
          </Link>
          <nav>
            <Link to="/">Home</Link>
            <Link to="/converter">Tools</Link>
            <Link to="/how-it-works">How it Works</Link>
            <Link to="/docs">Docs</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>
        <div className="foot-line" />
        <div className="foot-bottom">
          <span>© 2026 compreser. All rights reserved.</span>
          <div className="social">
            <a href="#" aria-label="LinkedIn" onClick={(e) => e.preventDefault()}><LinkedIn /></a>
            <a href="#" aria-label="Facebook" onClick={(e) => e.preventDefault()}><Facebook /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
