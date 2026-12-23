import { useEffect, useRef, useState } from "react";
import Hero from "../components/Hero.jsx";
import UploadZone from "../components/UploadZone.jsx";
import Cropper from "../components/Cropper.jsx";
import ResultCard from "../components/ResultCard.jsx";
import useLoader from "../hooks/useLoader.js";
import { ResizeHeroIcon, CropIcon, PhotoTab, SlidersIcon, LockIcon } from "../icons.jsx";
import { uid, delay, fmtSize } from "../lib/api.js";
import { resizeImage, cropImage, withUrl } from "../engine/index.js";
import { MAX_IMAGE_MB } from "../config.js";

const PRESETS = [
  { key: "original", label: "Original", icon: <PhotoTab /> },
  { key: "custom", label: "Custom", icon: <SlidersIcon /> },
  { key: "1080x1080", label: "1080 × 1080", w: 1080, h: 1080 },
  { key: "1920x1080", label: "1920 × 1080", w: 1920, h: 1080 },
  { key: "1280x720", label: "1280 × 720", w: 1280, h: 720 },
];
const RATIOS = [
  { key: "free", label: "Free", r: null },
  { key: "1:1", label: "1 : 1", r: 1 },
  { key: "16:9", label: "16 : 9", r: 16 / 9 },
  { key: "4:3", label: "4 : 3", r: 4 / 3 },
  { key: "3:2", label: "3 : 2", r: 3 / 2 },
];

// biggest centred rectangle with the given ratio inside the image
const fitRatio = (W, H, r) => {
  let w = W, h = W / r;
  if (h > H) { h = H; w = H * r; }
  return { x: (W - w) / 2, y: (H - h) / 2, w, h };
};

export default function Resizer() {
  const [tab, setTab] = useState("resize");
  const [img, setImg] = useState(null); // { id, file, preview, natural }
  const { upload, loadFiles } = useLoader();
  const [mode, setMode] = useState("custom");
  const [w, setW] = useState("");
  const [h, setH] = useState("");
  const [lock, setLock] = useState(true);
  const [ratioKey, setRatioKey] = useState("free");
  const [crop, setCrop] = useState(null);
  const [result, setResult] = useState(null); // { phase, data, noun, error }
  const [problem, setProblem] = useState("");
  const imgRef = useRef(null);
  imgRef.current = img;
  const cropPanel = useRef(null);
  const resultRef = useRef(null);

  const resultUrlRef = useRef(null);
  useEffect(() => {
    return () => {
      if (imgRef.current?.preview) URL.revokeObjectURL(imgRef.current.preview);
      if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    };
  }, []);

  const natural = img?.natural;

  // bring the crop area / the result into view so the user does not have to hunt for them
  useEffect(() => {
    if (tab === "crop" && natural) {
      const t = setTimeout(() => cropPanel.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 350);
      return () => clearTimeout(t);
    }
  }, [tab, img?.id, !!natural]);
  const processing = result?.phase === "processing";
  useEffect(() => {
    if (processing) {
      const t = setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 150);
      return () => clearTimeout(t);
    }
  }, [processing]);
  const ratio = RATIOS.find((r) => r.key === ratioKey).r;

  const dropResult = () => {
    if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    resultUrlRef.current = null;
    setResult(null);
  };

  const onFiles = (list) => {
    const file = [...list].find((f) => f.type.startsWith("image/"));
    if (!file) return;
    if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
      setProblem(`This image is too big for the browser (up to ${MAX_IMAGE_MB} MB).`);
      return;
    }
    setProblem("");
    if (imgRef.current?.preview) URL.revokeObjectURL(imgRef.current.preview);
    const entry = { id: uid(), file };
    const preview = URL.createObjectURL(file);
    setImg({ id: entry.id, file, preview, natural: null });
    dropResult();

    const probe = new Image();
    probe.onload = () => {
      const n = { w: probe.naturalWidth, h: probe.naturalHeight };
      setImg((p) => (p && p.id === entry.id ? { ...p, natural: n } : p));
      setW(String(n.w));
      setH(String(n.h));
      setMode("custom");
      setRatioKey("free");
      setCrop({ x: n.w * 0.1, y: n.h * 0.1, w: n.w * 0.8, h: n.h * 0.8 });
    };
    probe.onerror = () => setProblem("This image could not be read by your browser.");
    probe.src = preview;

    loadFiles([entry]);
  };

  const switchTab = (t) => { setTab(t); dropResult(); };

  /* ---------- resize controls ---------- */
  const pickMode = (key) => {
    setMode(key);
    if (!natural) return;
    if (key === "original") { setW(String(natural.w)); setH(String(natural.h)); return; }
    const p = PRESETS.find((x) => x.key === key);
    if (p && p.w) { setW(String(p.w)); setH(String(p.h)); }
  };
  const onW = (v) => {
    const n = v.replace(/\D/g, "");
    setW(n);
    if (lock && natural && n) setH(String(Math.max(1, Math.round((+n * natural.h) / natural.w))));
  };
  const onH = (v) => {
    const n = v.replace(/\D/g, "");
    setH(n);
    if (lock && natural && n) setW(String(Math.max(1, Math.round((+n * natural.w) / natural.h))));
  };

  /* ---------- crop controls ---------- */
  const pickRatio = (key) => {
    setRatioKey(key);
    const r = RATIOS.find((x) => x.key === key).r;
    if (r && natural) setCrop(fitRatio(natural.w, natural.h, r));
  };
  const setCropSize = (side, v) => {
    if (!crop || !natural) return;
    const n = Math.max(1, +v.replace(/\D/g, "") || 1);
    let { x, y, w: cw, h: ch } = crop;
    if (side === "w") { cw = Math.min(n, natural.w); if (ratio) ch = cw / ratio; }
    else { ch = Math.min(n, natural.h); if (ratio) cw = ch * ratio; }
    cw = Math.min(cw, natural.w); ch = Math.min(ch, natural.h);
    setCrop({ x: Math.min(x, natural.w - cw), y: Math.min(y, natural.h - ch), w: cw, h: ch });
  };

  /* ---------- run ---------- */
  const ready = img && natural && upload.phase === "idle";
  const working = result?.phase === "processing";

  // task() makes the picture in the browser; "Process.." stays on screen for a moment so the animation is visible
  const run = async (task, noun) => {
    if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    resultUrlRef.current = null;
    setResult({ phase: "processing", noun });
    try {
      const [raw] = await Promise.all([task(), delay(1200)]);
      const data = withUrl(raw);
      resultUrlRef.current = data.url;
      setResult({ phase: "done", data, noun });
    } catch (e) {
      setResult({ phase: "error", error: e.message || "Something went wrong", noun });
    }
  };
  const doResize = () => run(() => resizeImage(img.file, { width: +w, height: +h }), "resized");
  const doCrop = () =>
    run(() => cropImage(img.file, { left: crop.x, top: crop.y, width: crop.w, height: crop.h }), "cropped");

  const sizeValid = +w > 0 && +h > 0 && +w <= 10000 && +h <= 10000;
  const editable = mode === "custom";

  const done = result?.phase === "done" ? result.data : null;
  const pct = done ? Math.round((1 - done.compressedSize / done.originalSize) * 100) : null;

  return (
    <>
      <Hero className="tool-hero resizer-hero">
        <div className="tool-icon"><ResizeHeroIcon /></div>
        <h1>Image {tab === "resize" ? "Resizer" : "Cropper"}</h1>
        <p className="tool-sub wide">
          {tab === "resize" ? "Resize your images to any dimension, perfectly" : "Cut your images to the exact shape you need"}
        </p>

        <UploadZone
          accept="image/*"
          title="Drop your image here or"
          support="Supports JPG, PNG, WebP, AVIF, GIF"
          onFiles={onFiles}
          upload={upload}
          multiple={false}
          tabs={{
            items: [
              { key: "resize", label: "Resize Image", icon: <PhotoTab /> },
              { key: "crop", label: "Crop Image", icon: <CropIcon size={20} /> },
            ],
            active: tab,
            onChange: switchTab,
          }}
          loaded={
            img && !upload.phase.startsWith("up") && (
              <div className="loaded-file">
                <img src={img.preview} alt="" />
                <div>
                  <b>{img.file.name}</b>
                  <small>{fmtSize(img.file.size)}{natural ? ` · ${natural.w} × ${natural.h}` : ""}</small>
                </div>
              </div>
            )
          }
        />

        {tab === "resize" ? (
          <div className="settings size-settings">
            <label className="field-label"><CropIcon size={26} /> Choose Size</label>
            <div className="size-chips">
              {PRESETS.map((p) => (
                <button key={p.key} className={mode === p.key ? "on" : ""} onClick={() => pickMode(p.key)}>
                  {p.icon} {p.label}
                </button>
              ))}
            </div>
            <div className="size-row">
              <label>Width:
                <span className="px-input"><input value={w} onChange={(e) => onW(e.target.value)} disabled={!editable} inputMode="numeric" /><i>px</i></span>
              </label>
              <button className={"lock" + (lock ? " on" : "")} onClick={() => setLock((l) => !l)} disabled={!editable} title="Keep the aspect ratio" aria-label="Keep the aspect ratio">
                <LockIcon locked={lock} />
              </button>
              <label>Height:
                <span className="px-input"><input value={h} onChange={(e) => onH(e.target.value)} disabled={!editable} inputMode="numeric" /><i>px</i></span>
              </label>
              <button className="compress-btn" disabled={!ready || !sizeValid || working} onClick={doResize}>
                Resize Image <CropIcon size={20} />
              </button>
            </div>
          </div>
        ) : (
          <div className="settings size-settings">
            <label className="field-label"><CropIcon size={26} /> Choose Ratio</label>
            <div className="size-chips">
              {RATIOS.map((r) => (
                <button key={r.key} className={ratioKey === r.key ? "on" : ""} onClick={() => pickRatio(r.key)} disabled={!natural}>
                  {r.label}
                </button>
              ))}
            </div>
            <div className="size-row">
              <label>Width:
                <span className="px-input"><input value={crop ? Math.round(crop.w) : ""} onChange={(e) => setCropSize("w", e.target.value)} disabled={!crop} inputMode="numeric" /><i>px</i></span>
              </label>
              <span className="lock static"><LockIcon locked={!!ratio} /></span>
              <label>Height:
                <span className="px-input"><input value={crop ? Math.round(crop.h) : ""} onChange={(e) => setCropSize("h", e.target.value)} disabled={!crop} inputMode="numeric" /><i>px</i></span>
              </label>
              <button className="compress-btn" disabled={!ready || !crop || working} onClick={doCrop}>
                Crop Image <CropIcon size={20} />
              </button>
            </div>
          </div>
        )}
      </Hero>

      <main className="main-area">
        {problem && <p className="inline-error">{problem}</p>}

        {tab === "crop" && natural && crop && (
          <section className="panel crop-panel" ref={cropPanel}>
            <h3><CropIcon size={26} /> Crop Area</h3>
            <p className="hint">Drag the box to move it, drag the corners to resize it.</p>
            <Cropper src={img.preview} natural={natural} crop={crop} onChange={setCrop} ratio={ratio} />
            <div className="crop-actions">
              <button className="compress-btn" disabled={!ready || !crop || working} onClick={doCrop}>
                Crop Image <CropIcon size={20} />
              </button>
            </div>
          </section>
        )}

        {result && (
          <div ref={resultRef}>
          <ResultCard
            phase={result.phase}
            preview={done ? done.url : img.preview}
            original={fmtSize(img.file.size)}
            size={done ? fmtSize(done.compressedSize) : null}
            pct={pct}
            dims={done && done.width ? `${done.width} × ${done.height}` : null}
            href={done ? done.url : undefined}
            downloadName={done ? done.name : undefined}
            noun={result.noun}
            error={result.error}
            onClose={dropResult}
          />
          </div>
        )}
      </main>
    </>
  );
}
