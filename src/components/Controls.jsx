import { useEffect, useRef, useState } from "react";
import { QualityIcon, ChevronDown } from "../icons.jsx";

export function QualitySlider({ value, onChange, inline = false }) {
  return (
    <div className={"quality" + (inline ? " inline" : "")}>
      <label className="field-label"><QualityIcon /> Quality</label>
      <div className="slider-row">
        <input
          type="range" min="10" max="100" value={value}
          style={{ "--val": ((value - 10) / 90) * 100 + "%" }}
          onChange={(e) => onChange(+e.target.value)}
        />
        <span className="pill-val">{value}%</span>
      </div>
    </div>
  );
}

// options: [{label, value}]
export function Segmented({ options, value, onChange }) {
  return (
    <div className="seg">
      {options.map((o) => (
        <button key={o.value} className={value === o.value ? "on" : ""} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

// "Convert to:" blue drop-down. options: [{label, value}]
export function FormatSelect({ options, value, onChange, icon }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const h = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const current = options.find((o) => o.value === value) || options[0];
  return (
    <div className="fmt-select" ref={ref}>
      <button className="fmt-btn" onClick={() => setOpen((o) => !o)} aria-haspopup="listbox" aria-expanded={open}>
        <span className="fmt-ico">{icon}</span>
        <span className="fmt-label">{current.label}</span>
        <ChevronDown size={22} />
      </button>
      {open && (
        <ul className="fmt-menu" role="listbox">
          {options.map((o) => (
            <li key={o.value}>
              <button className={o.value === value ? "on" : ""} onClick={() => { onChange(o.value); setOpen(false); }}>
                {o.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
