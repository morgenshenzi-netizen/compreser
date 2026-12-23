import { useEffect, useRef, useState } from "react";

const MIN = 24; // smallest crop side, in image pixels
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// crop: { x, y, w, h } in pixels of the ORIGINAL image. ratio: number (w/h) or null for free.
export default function Cropper({ src, natural, crop, onChange, ratio }) {
  const imgRef = useRef(null);
  const drag = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = imgRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / natural.w || 1);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [natural.w, src]);

  const start = (e, mode) => {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { mode, x: e.clientX, y: e.clientY, crop: { ...crop } };
  };

  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = (e.clientX - d.x) / scale;
    const dy = (e.clientY - d.y) / scale;
    const c = d.crop;
    const W = natural.w;
    const H = natural.h;

    if (d.mode === "move") {
      onChange({ ...c, x: clamp(c.x + dx, 0, W - c.w), y: clamp(c.y + dy, 0, H - c.h) });
      return;
    }

    // resizing from a corner: the opposite corner stays fixed
    const left = d.mode.includes("w");
    const top = d.mode.includes("n");
    const ax = left ? c.x + c.w : c.x;
    const ay = top ? c.y + c.h : c.y;
    let cx = clamp((left ? c.x : c.x + c.w) + dx, 0, W);
    let cy = clamp((top ? c.y : c.y + c.h) + dy, 0, H);
    cx = left ? Math.min(cx, ax - MIN) : Math.max(cx, ax + MIN);
    cy = top ? Math.min(cy, ay - MIN) : Math.max(cy, ay + MIN);

    let w = Math.abs(cx - ax);
    let h = Math.abs(cy - ay);
    if (ratio) {
      if (w / h > ratio) w = h * ratio;
      else h = w / ratio;
    }
    const maxW = left ? ax : W - ax;
    const maxH = top ? ay : H - ay;
    if (w > maxW) { w = maxW; if (ratio) h = w / ratio; }
    if (h > maxH) { h = maxH; if (ratio) w = h * ratio; }

    onChange({ x: left ? ax - w : ax, y: top ? ay - h : ay, w, h });
  };

  const end = () => { drag.current = null; };

  return (
    <div className="cropper">
      <div className="crop-stage">
        <img ref={imgRef} src={src} alt="To crop" draggable={false} />
        <div
          className="crop-box"
          style={{ left: crop.x * scale, top: crop.y * scale, width: crop.w * scale, height: crop.h * scale }}
          onPointerDown={(e) => start(e, "move")}
          onPointerMove={move}
          onPointerUp={end}
          onPointerCancel={end}
        >
          {["nw", "ne", "sw", "se"].map((m) => (
            <span key={m} className={"hnd " + m} onPointerDown={(e) => start(e, m)} onPointerMove={move} onPointerUp={end} onPointerCancel={end} />
          ))}
          <span className="crop-dim">{Math.round(crop.w)} × {Math.round(crop.h)}</span>
        </div>
      </div>
    </div>
  );
}
