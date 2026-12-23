import { useState } from "react";
import Hero from "../components/Hero.jsx";
import UploadZone from "../components/UploadZone.jsx";
import FileQueue from "../components/FileQueue.jsx";
import { QualitySlider, Segmented } from "../components/Controls.jsx";
import { ListIcon, ArrowRight } from "../icons.jsx";
import useQueue from "../hooks/useQueue.js";
import { compress } from "../engine/index.js";

const FORMATS = [
  { label: "Auto", value: "auto" },
  { label: "Webp", value: "webp" },
  { label: "JPG", value: "jpeg" },
  { label: "PNG", value: "png" },
];

export default function Home() {
  const q = useQueue({ accept: "both" });
  const [quality, setQuality] = useState(80);
  const [format, setFormat] = useState("auto");

  return (
    <>
      <Hero className="home-hero">
        <h1>Compress photos &amp; videos</h1>

        <UploadZone
          accept="image/*,video/*"
          title="Drop files here or"
          support="Supports JPG, PNG, WebP, MP4, MOV"
          onFiles={q.addFiles}
          upload={q.upload}
        />

        <div className="settings">
          <QualitySlider value={quality} onChange={setQuality} />
          <div className="format">
            <label className="field-label"><ListIcon /> Format</label>
            <Segmented options={FORMATS} value={format} onChange={setFormat} />
          </div>
          <button
            className={"compress-btn" + (q.busy ? " busy" : "")}
            disabled={!q.canRun || q.busy}
            onClick={() => q.runAll((item, onProgress) => compress(item.file, { quality, format, onProgress }))}
          >
            {q.busy ? "Working..." : <>Compress <ArrowRight size={20} /></>}
          </button>
        </div>
      </Hero>

      <main className="main-area">
        <FileQueue q={q} verb="Compressing" />
      </main>
    </>
  );
}
