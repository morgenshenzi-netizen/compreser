import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTheme } from "../hooks/useTheme.jsx";
import SantaHat from "./SantaHat.jsx";
import { isChristmas } from "../config.js";
import {
  SunIcon, MoonIcon, ChevronDown, ChevronRight, BoxIcon,
  ToolImage, ToolVideo, ToolList, ToolResize,
} from "../icons.jsx";

const TOOLS = [
  { to: "/", icon: <ToolImage />, title: "Image Compressor", sub: "Compress Images" },
  { to: "/", icon: <ToolVideo />, title: "Video Compressor", sub: "Compress videos" },
  { to: "/converter", icon: <ToolList />, title: "Format Converter", sub: "Convert formats" },
  { to: "/resizer", icon: <ToolResize />, title: "Image Resizer", sub: "Resize images" },
];

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [pulls, setPulls] = useState(0); // every click restarts the pull animation
  const wrap = useRef(null);
  const closeTimer = useRef(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onDown = (e) => wrap.current && !wrap.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const openNow = () => { clearTimeout(closeTimer.current); setOpen(true); };
  const closeSoon = () => { clearTimeout(closeTimer.current); closeTimer.current = setTimeout(() => setOpen(false), 180); };

  const toolsActive = pathname.startsWith("/converter") || pathname.startsWith("/resizer");
  const pull = () => { setPulls((n) => n + 1); toggle(); };

  return (
    <header className="nav">
      <Link to="/" className="logo">
        {isChristmas() && <SantaHat />}
        <span>Compreser</span>
      </Link>

      <nav className="links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? "on" : "")}>Home</NavLink>

        <div className="tools-wrap" ref={wrap} onMouseEnter={openNow} onMouseLeave={closeSoon}>
          <button
            className={"tools-btn" + (toolsActive || open ? " on" : "")}
            onClick={openNow}
            aria-expanded={open}
            aria-haspopup="true"
          >
            Tools <ChevronDown size={16} />
          </button>

          <div className={"tools-menu" + (open ? " show" : "")} role="menu">
            <h3><BoxIcon /> Our Tools</h3>
            <ul>
              {TOOLS.map((t) => (
                <li key={t.title}>
                  <Link to={t.to} role="menuitem">
                    <span className="t-ico">{t.icon}</span>
                    <span className="t-txt"><b>{t.title}</b><small>{t.sub}</small></span>
                    <ChevronRight size={22} />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="menu-clouds" />
          </div>
        </div>

        <NavLink to="/how-it-works" className={({ isActive }) => (isActive ? "on" : "")}>How it Works</NavLink>
        <NavLink to="/docs" className={({ isActive }) => (isActive ? "on" : "")}>Docs</NavLink>
        <NavLink to="/contact" className={({ isActive }) => (isActive ? "on" : "")}>Contact</NavLink>

        {/* sun icon + the cord hanging from it (click the tag = light switch) */}
        <div className="sun-wrap">
          <span className="sun">{dark ? <MoonIcon /> : <SunIcon />}</span>
          <button
            className={"cord " + (pulls === 0 ? "" : pulls % 2 ? "pull-a" : "pull-b")}
            onClick={pull}
            aria-label="Toggle light / dark mode"
          >
            <svg className="string" viewBox="0 0 14 60" preserveAspectRatio="none">
              <path d="M2 0 L6.5 60 M12 0 L7.5 60" stroke="#401a08" strokeWidth="2" fill="none" />
            </svg>
            <span className="tag-body">Happy in feauture</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
