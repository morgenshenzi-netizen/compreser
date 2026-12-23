// Everything about videos happens here, inside the browser.
//   1) WebCodecs (through Mediabunny): fast, uses the graphics card. MP4, M4V, MOV, MKV, WebM.
//   2) ffmpeg.wasm: slower "compatibility mode", used for AVI / FLV / WMV and whenever the browser cannot do (1).
import {
  Input, Output, Conversion, ALL_FORMATS, BlobSource, BufferTarget, Quality,
  Mp4OutputFormat, MovOutputFormat, MkvOutputFormat, WebMOutputFormat,
  canEncodeVideo, canEncodeAudio,
} from "mediabunny";

export const VIDEO_FORMATS = ["mp4", "webm", "mov", "avi", "mkv", "flv", "wmv", "m4v"];
export const SLOW_FORMATS = ["avi", "flv", "wmv"]; // always use ffmpeg.wasm

const MIME = { mp4: "video/mp4", m4v: "video/mp4", mov: "video/quicktime", mkv: "video/x-matroska", webm: "video/webm", avi: "video/x-msvideo", flv: "video/x-flv", wmv: "video/x-ms-wmv" };

// formats the browser can write by itself
const WEBCODECS = {
  mp4:  { make: () => new Mp4OutputFormat({ fastStart: "in-memory" }), video: ["avc", "vp9", "av1"], audio: "aac" },
  m4v:  { make: () => new Mp4OutputFormat({ fastStart: "in-memory" }), video: ["avc"], audio: "aac" },
  mov:  { make: () => new MovOutputFormat({ fastStart: "in-memory" }), video: ["avc"], audio: "aac" },
  mkv:  { make: () => new MkvOutputFormat(), video: ["avc", "vp9", "vp8"], audio: "aac" },
  webm: { make: () => new WebMOutputFormat(), video: ["vp9", "vp8", "av1"], audio: "opus" },
};

const baseName = (name) => (name.includes(".") ? name.slice(0, name.lastIndexOf(".")) : name);
const clampQ = (q) => Math.min(100, Math.max(10, q));

/* ------------------------------------------------------------------ WebCodecs */
let aacRegistered = false;
async function ensureAac() {
  if (await canEncodeAudio("aac")) return true;
  if (!aacRegistered) {
    const { registerAacEncoder } = await import("@mediabunny/aac-encoder");
    registerAacEncoder();
    aacRegistered = true;
  }
  return canEncodeAudio("aac");
}

async function viaWebCodecs(file, format, quality, onProgress) {
  const spec = WEBCODECS[format];
  const input = new Input({ formats: ALL_FORMATS, source: new BlobSource(file) });
  try {
    const track = await input.getPrimaryVideoTrack();
    if (!track) throw new Error("No video track found");
    const w = track.displayWidth, h = track.displayHeight;
    const stats = await track.computePacketStats(150);
    const fps = Number.isFinite(stats.averagePacketRate) && stats.averagePacketRate > 0 ? Math.min(stats.averagePacketRate, 60) : 30;
    const srcBitrate = Number.isFinite(stats.averageBitrate) ? stats.averageBitrate : null;

    // quality 10..100 -> bits per pixel per frame (1080p30: about 0.5 Mbit/s at 10, 4.7 Mbit/s at 80, 7.5 Mbit/s at 100)
    // and never more than the original used
    const q = clampQ(quality);
    const bpp = 0.008 + Math.pow((q - 10) / 90, 2) * 0.112;
    let bitrate = w * h * fps * bpp;
    if (srcBitrate) bitrate = Math.min(bitrate, srcBitrate * 0.92);
    // keep a sensible minimum, but never go above what the original already used
    const floor = srcBitrate ? Math.min(200_000, srcBitrate * 0.92) : 200_000;
    bitrate = Math.round(Math.max(bitrate, floor));

    let codec = null;
    for (const c of spec.video) {
      if (await canEncodeVideo(c, { width: w, height: h, bitrate })) { codec = c; break; }
    }
    if (!codec) throw new Error("NO_VIDEO_ENCODER");

    const audioTrack = await input.getPrimaryAudioTrack();
    if (audioTrack && spec.audio === "aac") await ensureAac();

    const output = new Output({ format: spec.make(), target: new BufferTarget() });
    const conversion = await Conversion.init({
      input,
      output,
      video: { codec, quality: new Quality({ bitrate }), forceTranscode: true },
    });
    if (!conversion.isValid) {
      const why = conversion.discardedTracks.map((t) => t.reason).join(", ");
      throw new Error("NOT_CONVERTIBLE: " + why);
    }
    conversion.onProgress = (p) => onProgress && onProgress(Math.round(p * 100));
    await conversion.execute();
    return new Blob([output.target.buffer], { type: MIME[format] });
  } finally {
    input.dispose?.();
  }
}

/* ------------------------------------------------------------------ ffmpeg.wasm */
// how to make each format with ffmpeg (quality 10..100 -> lower number = better quality)
const lerp = (q, worst, best) => Math.round(worst + ((q - 10) / 90) * (best - worst));
const FF = {
  mp4:  { v: "libx264", a: "aac", fmt: "mp4", opts: (q) => ["-crf", `${lerp(q, 36, 20)}`, "-preset", "veryfast", "-pix_fmt", "yuv420p", "-movflags", "+faststart"] },
  m4v:  { v: "libx264", a: "aac", fmt: "mp4", opts: (q) => ["-crf", `${lerp(q, 36, 20)}`, "-preset", "veryfast", "-pix_fmt", "yuv420p", "-movflags", "+faststart"] },
  mov:  { v: "libx264", a: "aac", fmt: "mov", opts: (q) => ["-crf", `${lerp(q, 36, 20)}`, "-preset", "veryfast", "-pix_fmt", "yuv420p"] },
  mkv:  { v: "libx264", a: "aac", fmt: "matroska", opts: (q) => ["-crf", `${lerp(q, 36, 20)}`, "-preset", "veryfast", "-pix_fmt", "yuv420p"] },
  flv:  { v: "libx264", a: "aac", fmt: "flv", opts: (q) => ["-crf", `${lerp(q, 36, 20)}`, "-preset", "veryfast", "-pix_fmt", "yuv420p"] },
  webm: { v: "libvpx", a: "libvorbis", fmt: "webm", opts: (q) => ["-crf", `${lerp(q, 42, 20)}`, "-b:v", "2M", "-deadline", "realtime", "-cpu-used", "5"] },
  avi:  { v: "mpeg4", a: "libmp3lame", fmt: "avi", opts: (q) => ["-q:v", `${lerp(q, 10, 2)}`] },
  wmv:  { v: "wmv2", a: "wmav2", fmt: "asf", opts: (q) => ["-q:v", `${lerp(q, 10, 2)}`] },
};

let ffmpegPromise = null;
async function getFFmpeg() {
  if (!ffmpegPromise) {
    ffmpegPromise = (async () => {
      const { FFmpeg } = await import("@ffmpeg/ffmpeg");
      const { toBlobURL } = await import("@ffmpeg/util");
      const ff = new FFmpeg();
      const base = `${import.meta.env.BASE_URL}ffmpeg`;
      await ff.load({
        coreURL: await toBlobURL(`${base}/ffmpeg-core.js`, "text/javascript"),
        wasmURL: await toBlobURL(`${base}/ffmpeg-core.wasm`, "application/wasm"),
      });
      return ff;
    })().catch((e) => { ffmpegPromise = null; throw e; });
  }
  return ffmpegPromise;
}

async function viaFFmpeg(file, format, quality, onProgress) {
  const spec = FF[format];
  const ff = await getFFmpeg();
  const inName = "input" + (file.name.includes(".") ? file.name.slice(file.name.lastIndexOf(".")).toLowerCase().replace(/[^.\w]/g, "") : "");
  const outName = `output.${format}`;
  // read the total length ("Duration: 00:00:30.00") and the position ("time=00:00:12.50") from ffmpeg's log
  let duration = 0;
  const secs = (t) => t.split(":").reduce((a, v) => a * 60 + parseFloat(v), 0);
  const onLog = ({ message }) => {
    if (!duration) {
      const d = /Duration:\s*(\d+:\d+:\d+(?:\.\d+)?)/.exec(message);
      if (d) duration = secs(d[1]);
    }
    const t = /time=\s*(\d+:\d+:\d+(?:\.\d+)?)/.exec(message);
    if (t && duration > 0 && onProgress) onProgress(Math.min(99, Math.max(0, Math.round((secs(t[1]) / duration) * 100))));
  };
  ff.on("log", onLog);
  try {
    await ff.writeFile(inName, new Uint8Array(await file.arrayBuffer()));
    const code = await ff.exec([
      "-i", inName,
      "-c:v", spec.v, "-c:a", spec.a,
      "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2",
      ...spec.opts(clampQ(quality)),
      "-f", spec.fmt, outName,
    ]);
    if (code !== 0) throw new Error("This video could not be converted.");
    const data = await ff.readFile(outName);
    return new Blob([data.buffer ?? data], { type: MIME[format] });
  } finally {
    ff.off("log", onLog);
    try { await ff.deleteFile(inName); } catch {}
    try { await ff.deleteFile(outName); } catch {}
  }
}

/* ------------------------------------------------------------------ public */
export const canUseWebCodecs = () => typeof VideoEncoder !== "undefined" && typeof VideoDecoder !== "undefined";

// returns { blob, name, originalSize, compressedSize, engine }
export async function processVideo(file, { format = "mp4", quality = 80, onProgress } = {}) {
  let blob = null;
  let engine = "browser";

  if (WEBCODECS[format] && canUseWebCodecs()) {
    try {
      blob = await viaWebCodecs(file, format, quality, onProgress);
    } catch (e) {
      console.warn("WebCodecs path failed, trying ffmpeg.wasm:", e);
    }
  }
  if (!blob) {
    engine = "compatibility";
    try {
      blob = await viaFFmpeg(file, format, quality, onProgress);
    } catch (e) {
      throw new Error(e?.message?.startsWith("This video") ? e.message : "This video could not be converted in your browser. Try Chrome or Edge, or a smaller file.");
    }
  }
  return {
    blob,
    name: `${baseName(file.name)}.${format}`,
    originalSize: file.size,
    compressedSize: blob.size,
    engine,
  };
}
