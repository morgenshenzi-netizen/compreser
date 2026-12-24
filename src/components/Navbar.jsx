import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTheme } from "../hooks/useTheme.jsx";
import SantaHat from "./SantaHat.jsx";
import { isChristmas } from "../config.js";
import {
  SunIcon, MoonIcon, ChevronDown, ChevronRight, BoxIcon, MenuIcon, CloseIcon,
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
  const [open, setOpen] = useState(false); // desktop "Our Tools" card
  const [menu, setMenu] = useState(false); // phone menu
  const [toolsOpen, setToolsOpen] = useState(false); // "Tools" list inside the phone menu
  const [pulls, setPulls] = useState(0); // every click restarts the pull animation
  const wrap = useRef(null);
  const header = useRef(null);
  const closeTimer = useRef(null);

  useEffect(() => {
    setOpen(false);
    setMenu(false);
    setToolsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onDown = (e) => {
      if (wrap.current && !wrap.current.contains(e.target)) setOpen(false);
      if (header.current && !header.current.contains(e.target)) setMenu(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") { setOpen(false); setMenu(false); }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown, { passive: true });
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const openNow = () => { clearTimeout(closeTimer.current); setOpen(true); };
  const closeSoon = () => { clearTimeout(closeTimer.current); closeTimer.current = setTimeout(() => setOpen(false), 180); };

  const toolsActive = pathname.startsWith("/converter") || pathname.startsWith("/resizer");
  const pull = () => { setPulls((n) => n + 1); toggle(); };
  const cls = ({ isActive }) => (isActive ? "on" : "");

  return (
    <header className="nav" ref={header}>
      <Link to="/" className="logo">
        {isChristmas() && <SantaHat />}
        <span>Compreser</span>
      </Link>

      <div className="nav-right">
        {/* wide screens */}
        <nav className="links">
          <NavLink to="/" end className={cls}>Home</NavLink>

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

          <NavLink to="/how-it-works" className={cls}>How it Works</NavLink>
          <NavLink to="/docs" className={cls}>Docs</NavLink>
          <NavLink to="/contact" className={cls}>Contact</NavLink>
        </nav>

        {/* phones and tablets */}
        <button
          className={"menu-btn" + (menu ? " open" : "")}
          onClick={() => setMenu((m) => !m)}
          aria-label={menu ? "Close menu" : "Open menu"}
          aria-expanded={menu}
        >
          {menu ? <CloseIcon size={26} /> : <MenuIcon size={28} />}
        </button>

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
      </div>

      <nav className={"mobile-menu" + (menu ? " show" : "")} aria-hidden={!menu}>
        <NavLink to="/" end className={cls}>Home</NavLink>
        <button className={"m-tools" + (toolsActive || toolsOpen ? " on" : "")} onClick={() => setToolsOpen((o) => !o)} aria-expanded={toolsOpen}>
          Tools <ChevronDown size={18} />
        </button>
        <div className={"m-sub" + (toolsOpen ? " show" : "")}>
          {TOOLS.map((t) => (
            <Link key={t.title} to={t.to}>
              <span className="t-ico">{t.icon}</span>
              <span className="t-txt"><b>{t.title}</b><small>{t.sub}</small></span>
            </Link>
          ))}
        </div>
        <NavLink to="/how-it-works" className={cls}>How it Works</NavLink>
        <NavLink to="/docs" className={cls}>Docs</NavLink>
        <NavLink to="/contact" className={cls}>Contact</NavLink>
      </nav>
    </header>
  );
}
