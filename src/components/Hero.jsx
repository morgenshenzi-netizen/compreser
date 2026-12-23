import Sky from "./Sky.jsx";
import Navbar from "./Navbar.jsx";

const WAVE = "M0 52 C70 60 170 58 270 44 C350 33 430 14 530 16 C660 18 730 52 830 54 C960 54 1040 30 1160 16 C1270 5 1390 24 1490 46 C1570 56 1630 46 1680 36";

// wave: "plain" | "light" (with a light-blue edge line) | undefined (straight edge)
export default function Hero({ children, className = "", wave }) {
  return (
    <section className={"hero " + className}>
      <Sky />
      {wave && (
        <svg className="hero-wave" viewBox="0 0 1680 70" preserveAspectRatio="none" aria-hidden="true">
          <path className="wave-fill" d={`${WAVE} L1680 70 L0 70 Z`} />
          {wave === "light" && <path className="wave-edge" d={WAVE} />}
        </svg>
      )}
      <Navbar />
      <div className="hero-inner">{children}</div>
    </section>
  );
}
