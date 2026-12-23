import { useState } from "react";
import Hero from "../components/Hero.jsx";

const FAQ = [
  ["Are my files uploaded to the internet?", "No. Everything happens inside your browser, on your own device. Your photos and videos are never sent to any server."],
  ["How long are files kept?", "They are not stored anywhere. Your results only exist in the browser until you close or refresh the page, so download them first."],
  ["What is the biggest file I can use?", "It depends on your device's memory. Photos up to 100 MB and videos up to about 700 MB are accepted. Bigger videos can make the browser run out of memory."],
  ["Which format gives the smallest photo?", "AVIF is usually the smallest, then WebP, then JPG. PNG is best for graphics, logos and screenshots."],
  ["Why does my video take so long?", "Videos are re-encoded on your own device. Chrome and Edge can use your graphics card and are the fastest; phones and older computers are slower. AVI, FLV and WMV use a slower compatibility mode."],
  ["Can I process many files at once?", "Yes. Drop as many files as you like, then press the button once. They are processed one after another."],
  ["Why is the new file sometimes bigger?", "If the original was already well compressed, re-encoding at a high quality can make it larger. Lower the quality slider or pick a different format."],
];

const TOOLS = [
  ["Image & Video Compressor", "Drop files on the Home page, choose the quality and format, then press Compress. Videos are saved as MP4."],
  ["Format Converter", "Pick the Image or Video tab, choose the format to convert to, set the quality and press Convert."],
  ["Image Resizer", "Upload one image, choose Original, Custom or a preset size, then press Resize Image. Keep the lock on to avoid stretching."],
  ["Crop Image", "Switch to the Crop Image tab, drag the box over the part you want (or pick a ratio) and press Crop Image."],
];

export default function Docs() {
  const [open, setOpen] = useState(-1); // every question starts closed
  return (
    <>
      <Hero className="page-hero" wave="light">
        <h1>Docs</h1>
        <p className="page-sub">Supported formats, instructions and answers to common questions</p>
      </Hero>

      <div className="sky-fade">
        <main className="wrap">
          <section className="wcard block">
            <h2>Supported formats</h2>
            <div className="doc-formats">
              <div>
                <h4>Images</h4>
                <p>Input and output: JPG, PNG, WebP, AVIF, GIF</p>
              </div>
              <div>
                <h4>Videos</h4>
                <p>Input: MP4, MOV, WebM, MKV and most other formats your browser can open</p>
                <p>Output: MP4, WebM, MOV, AVI, MKV, FLV, WMV, M4V</p>
              </div>
            </div>
          </section>

          <section className="wcard block">
            <h2>Instructions</h2>
            <dl className="tips">
              {TOOLS.map(([t, d]) => (<div key={t}><dt>{t}</dt><dd>{d}</dd></div>))}
            </dl>
          </section>

          <section className="wcard block" id="faq">
            <h2>FAQ</h2>
            <ul className="faq">
              {FAQ.map(([q, a], i) => (
                <li key={q} className={open === i ? "open" : ""}>
                  <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                    <span>{q}</span><span className="plus" />
                  </button>
                  <div className="ans"><p>{a}</p></div>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </>
  );
}
