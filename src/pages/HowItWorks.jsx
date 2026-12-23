import { Link } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import { UploadIcon, GearIcon, ConvertSmall, DownloadIcon, RocketIcon } from "../icons.jsx";

const STEPS = [
  { icon: <span className="mini-upload"><UploadIcon /></span>, title: "Drop your files", text: "Drag photos or videos into the white box, or click browse. Your files are opened right inside your browser (nothing is sent anywhere) and a cloud shows the progress." },
  { icon: <GearIcon size={30} />, title: "Choose your settings", text: "Pick the quality (a lower number gives a smaller file) and the output format. Auto keeps each image in its original format." },
  { icon: <ConvertSmall />, title: "Press the button", text: "Hit Compress, Convert, Resize or Crop. A progress bar shows how far along each file is. Videos take longer than photos." },
  { icon: <DownloadIcon size={28} />, title: "Download the result", text: "When a file says Completed, press Download. You can see the old and the new size side by side. Results stay in your browser until you close or refresh the page, so download them first." },
];

const TIPS = [
  ["Smallest photos", "Use WebP or AVIF at 70–80% quality. They are usually much smaller than JPG with almost no visible difference."],
  ["Photos with transparency", "Keep PNG or choose WebP. JPG cannot store transparency, so transparent areas turn white."],
  ["Videos for sharing", "MP4 is accepted almost everywhere. Choose WebM only if you plan to use the video on a website. Chrome and Edge are the fastest browsers for videos."],
  ["Social media sizes", "Use the Image Resizer presets: 1080 × 1080 for square posts, 1920 × 1080 and 1280 × 720 for wide images."],
];

export default function HowItWorks() {
  return (
    <>
      <Hero className="page-hero" wave="plain">
        <h1>How it Works</h1>
        <p className="page-sub">Four simple steps from a big file to a small one</p>
      </Hero>

      <div className="sky-fade">
        <main className="wrap">
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="wcard step">
                <span className="step-no">{i + 1}</span>
                <span className="step-ico">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>

          <section className="wcard block files-card">
            <span className="rocket"><RocketIcon /></span>
            <div>
              <h2>Your files stay on your computer</h2>
              <p className="prose">
                Compreser works entirely inside your browser, on your own device. Your photos and videos are <b>never uploaded</b> to any server.
                Photos are processed with your browser's own image tools and videos with <b>WebCodecs</b> (and <b>ffmpeg.wasm</b> for older formats).
              </p>
            </div>
          </section>

          <section className="wcard block">
            <h2>Handy tips</h2>
            <dl className="tips">
              {TIPS.map(([t, d]) => (<div key={t}><dt>{t}</dt><dd>{d}</dd></div>))}
            </dl>
          </section>

          <div className="cta"><Link to="/" className="cta-btn">Start compressing</Link></div>
        </main>
      </div>
    </>
  );
}
