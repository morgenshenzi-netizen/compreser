import { useEffect, useRef, useState } from "react";
import { UploadIcon } from "../icons.jsx";
import { LOAD_VERB } from "../config.js";

// smooth the percentage so the cloud visibly fills even when the upload is instant (localhost),
// but never runs ahead of the real upload progress
function useEased(target) {
  const [shown, setShown] = useState(0);
  const ref = useRef(0);
  useEffect(() => {
    let raf;
    let last = performance.now();
    const tick = (now) => {
      const dt = now - last; // time based, so it looks the same on slow and fast screens
      last = now;
      const diff = target - ref.current;
      if (Math.abs(diff) < 0.3) ref.current = target;
      else ref.current += diff * (1 - Math.exp(-dt / 140));
      setShown(ref.current);
      if (ref.current !== target) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return shown;
}

const CLOUD =
  "M44 86C24 86 10 73 10 57c0-14 10-25 24-27C37 15 50 6 66 6c13 0 24 7 29 18 4-2 8-3 13-3 15 0 27 11 27 25 0 2 0 4-1 6 11 3 18 12 18 21 0 11-9 13-20 13z";

function CloudUpload({ percent, label, done }) {
  const eased = useEased(done ? 100 : percent);
  const p = Math.round(eased);
  const full = p >= 100;
  return (
    <div className="cloud-up">
      <svg className={"cloud-svg" + (full ? " full" : "")} viewBox="0 0 160 96">
        <defs>
          <clipPath id="cloudClip"><path d={CLOUD} /></clipPath>
        </defs>
        <path d={CLOUD} fill="#fff" />
        <rect x="0" y="0" width={(160 * eased) / 100} height="96" fill="#7aa9df" clipPath="url(#cloudClip)" />
        <path d={CLOUD} fill="none" stroke="#4d4d4d" strokeWidth="5" strokeLinejoin="round" />
        {full && (
          <path className="tick" d="M60 54 L73 67 L99 38" fill="none" stroke="#1fd05a" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        )}
      </svg>
      <p className="cloud-text">{LOAD_VERB} your {label}.. <small>{p}%</small></p>
    </div>
  );
}

// tabs: { items: [{key,label,icon}], active, onChange }
export default function UploadZone({ accept, title, support, onFiles, upload, multiple = true, tabs, loaded }) {
  const input = useRef(null);
  const [drag, setDrag] = useState(false);
  const busy = upload.phase !== "idle";

  const pick = (list) => list && list.length && onFiles(multiple ? list : [list[0]]);

  return (
    <div className={"drop-wrap" + (tabs ? " has-tabs" : "")}>
      {tabs && (
        <div className="cloud-tabs">
          <svg className="cloud-shape" viewBox="0 0 480 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 60C40 60 40 44 70 44c14 0 20-8 30-18C116 8 142 6 160 14c14-14 50-18 74-6 18-10 52-8 66 8 14-8 40-6 52 10 22 0 34 10 40 18 18 0 40 6 58 20 8 8 8 16 0 16z" />
          </svg>
          <div className="tab-pills">
            {tabs.items.map((t) => (
              <button
                key={t.key}
                className={tabs.active === t.key ? "on" : ""}
                onClick={() => tabs.onChange(t.key)}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div
        className={"drop" + (drag ? " drag" : "") + (busy ? " busy" : "")}
        onClick={() => !busy && input.current.click()}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); if (!busy) pick(e.dataTransfer.files); }}
      >
        {busy ? (
          <CloudUpload percent={upload.percent} label={upload.label} done={upload.phase === "done"} />
        ) : loaded ? (
          <>
            {loaded}
            <p className="drop-sub">Drop another image or <span className="browse">browse</span> to replace it</p>
          </>
        ) : (
          <>
            <UploadIcon />
            <p className="drop-title">{title} <span className="browse">browse</span></p>
            <p className="drop-sub">{support}</p>
          </>
        )}
        <input
          ref={input}
          type="file"
          accept={accept}
          multiple={multiple}
          hidden
          onChange={(e) => { pick(e.target.files); e.target.value = ""; }}
        />
      </div>
    </div>
  );
}
