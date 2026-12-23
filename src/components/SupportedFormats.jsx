import { ListIcon, FmtJpg, FmtPng, FmtWebp, FmtAvif, FmtGif } from "../icons.jsx";

const IMAGE = [
  { n: "JPG", i: <FmtJpg /> }, { n: "PNG", i: <FmtPng /> }, { n: "WEBP", i: <FmtWebp /> },
  { n: "AVIF", i: <FmtAvif /> }, { n: "GIF", i: <FmtGif /> },
];
const VIDEO = [
  { n: "MP4", c: "#a6d3f5" }, { n: "WebM", c: "#e8a3a8" }, { n: "MOV", c: "#e6d0b0" }, { n: "AVI", c: "#cfe8b8" },
  { n: "MKV", c: "#a8dbe6" }, { n: "FLV", c: "#e3a8f0" }, { n: "WMV", c: "#a9a6f0" }, { n: "M4V", c: "#a8d8b0" },
];

export default function SupportedFormats({ kind }) {
  return (
    <section className="panel formats">
      <h3><ListIcon size={34} /> Supported Formats</h3>
      <div className="chips">
        {kind === "image"
          ? IMAGE.map((f) => <span key={f.n} className="chip">{f.i}{f.n}</span>)
          : VIDEO.map((f) => <span key={f.n} className="chip color" style={{ background: f.c }}>{f.n}</span>)}
      </div>
      {kind === "video" && (
        <p className="fmt-note">MP4, M4V, MOV, MKV and WebM are made quickly by your browser. AVI, FLV and WMV use a slower compatibility mode.</p>
      )}
    </section>
  );
}
