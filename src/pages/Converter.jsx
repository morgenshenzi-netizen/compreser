import { useState } from "react";
import Hero from "../components/Hero.jsx";
import UploadZone from "../components/UploadZone.jsx";
import FileQueue from "../components/FileQueue.jsx";
import SupportedFormats from "../components/SupportedFormats.jsx";
import { QualitySlider, FormatSelect } from "../components/Controls.jsx";
import { ConvertIcon, ConvertSmall, PhotoTab, VideoTab } from "../icons.jsx";
import useQueue from "../hooks/useQueue.js";
import { convert } from "../engine/index.js";

const IMAGE_FORMATS = [
  { label: "JPG", value: "jpeg" }, { label: "PNG", value: "png" }, { label: "WebP", value: "webp" },
  { label: "AVIF", value: "avif" }, { label: "GIF", value: "gif" },
];
const VIDEO_FORMATS = [
  { label: "MP4", value: "mp4" }, { label: "WebM", value: "webm" }, { label: "MOV", value: "mov" },
  { label: "AVI", value: "avi" }, { label: "MKV", value: "mkv" }, { label: "FLV", value: "flv" },
  { label: "WMV", value: "wmv" }, { label: "M4V", value: "m4v" },
];

export default function Converter() {
  const [tab, setTab] = useState("image");
  const imageQ = useQueue({ accept: "image" });
  const videoQ = useQueue({ accept: "video" });
  const q = tab === "image" ? imageQ : videoQ;
  const [imgFormat, setImgFormat] = useState("jpeg");
  const [vidFormat, setVidFormat] = useState("mp4");
  const [quality, setQuality] = useState(80);

  const isImage = tab === "image";
  const format = isImage ? imgFormat : vidFormat;

  return (
    <>
      <Hero className="tool-hero">
        <div className="tool-icon"><ConvertIcon withVideo={!isImage} /></div>
        <h1>Format Converter</h1>
        <p className="tool-sub">Convert your files between different formats quickly and easily</p>

        <UploadZone
          key={tab}
          accept={isImage ? "image/*" : "video/*"}
          title={isImage ? "Drop files here or" : "Drop your video here or"}
          support={isImage ? "Supports JPG, PNG, WebP, AVIF, GIF" : "Supports MP4, WebM, MOV, AVI, MKV"}
          onFiles={q.addFiles}
          upload={q.upload}
          tabs={{
            items: [
              { key: "image", label: "Image", icon: <PhotoTab /> },
              { key: "video", label: "Video", icon: <VideoTab /> },
            ],
            active: tab,
            onChange: setTab,
          }}
        />

        <div className="settings row-settings">
          <div className="convert-to">
            <label>Convert to:</label>
            <FormatSelect
              options={isImage ? IMAGE_FORMATS : VIDEO_FORMATS}
              value={format}
              onChange={isImage ? setImgFormat : setVidFormat}
              icon={isImage ? <PhotoTab /> : <VideoTab />}
            />
          </div>
          <QualitySlider value={quality} onChange={setQuality} inline />
          <button
            className={"compress-btn" + (q.busy ? " busy" : "")}
            disabled={!q.canRun || q.busy}
            onClick={() => q.runAll((item, onProgress) => convert(item.file, { format, quality, onProgress }))}
          >
            {q.busy ? "Working..." : <>Convert <ConvertSmall /></>}
          </button>
        </div>
      </Hero>

      <main className="main-area">
        <SupportedFormats kind={tab} />
        <FileQueue q={q} verb="Converting" />
      </main>
    </>
  );
}
