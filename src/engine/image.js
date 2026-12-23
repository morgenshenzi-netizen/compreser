// Everything about photos happens here, inside the browser (Canvas + small WASM encoders).
import UPNG from "upng-js";
import { GIFEncoder, quantize, applyPalette } from "gifenc";

const MIME = { jpeg: "image/jpeg", png: "image/png", webp: "image/webp", avif: "image/avif", gif: "image/gif" };
const EXT = { jpeg: "jpg", png: "png", webp: "webp", avif: "avif", gif: "gif" };

export const formatOfType = (type) =>
  type === "image/png" ? "png" : type === "image/webp" ? "webp" : type === "image/avif" ? "avif" : type === "image/gif" ? "gif" : "jpeg";

/* ---------- decode ---------- */
export async function decodeImage(file) {
  try {
    return await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new Error("This image could not be read by your browser.");
  }
}

function makeCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

// draw (part of) a bitmap onto a new canvas. src = {x,y,w,h}, out = target size. Optional white background (for JPG / GIF)
function render(bitmap, src, outW, outH, whiteBg) {
  const canvas = makeCanvas(outW, outH);
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (whiteBg) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, outW, outH);
  }
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, src.x, src.y, src.w, src.h, 0, 0, outW, outH);
  return canvas;
}

/* PNG header: colour type 3 = indexed-colour ("palette") PNG, such as cartoons and graphics */
async function pngPaletteBits(file) {
  if (file.type !== "image/png") return 0;
  const head = new Uint8Array(await file.slice(0, 26).arrayBuffer());
  return head.length >= 26 && head[25] === 3 ? head[24] : 0;
}

/* ---------- encode ---------- */
function toBlob(canvas, type, quality) {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

// quality 10-100 -> number of colours for PNG (0 = keep every colour)
const pngColours = (q) => (q >= 95 ? 0 : Math.round(16 + ((q - 10) / 85) * 240));

async function encodeCanvas(canvas, format, quality, opts = {}) {
  const w = canvas.width, h = canvas.height;
  const q = Math.min(100, Math.max(10, quality)) / 100;

  if (format === "jpeg") {
    const blob = await toBlob(canvas, "image/jpeg", q);
    if (!blob) throw new Error("Could not create the JPG file.");
    return blob;
  }
  if (format === "webp") {
    const blob = await toBlob(canvas, "image/webp", q);
    if (blob && blob.type === "image/webp") return blob;
    // Safari cannot make WebP through the canvas, use a small WASM encoder instead
    const { default: encodeWebp } = await import("@jsquash/webp/encode.js");
    const img = canvas.getContext("2d").getImageData(0, 0, w, h);
    return new Blob([await encodeWebp(img, { quality: q * 100 })], { type: "image/webp" });
  }
  if (format === "png") {
    const img = canvas.getContext("2d").getImageData(0, 0, w, h);
    const cnum = opts.colours ?? 0;
    const buf = UPNG.encode([img.data.buffer], w, h, cnum);
    return new Blob([buf], { type: "image/png" });
  }
  if (format === "avif") {
    const { default: encodeAvif } = await import("@jsquash/avif/encode.js");
    const img = canvas.getContext("2d").getImageData(0, 0, w, h);
    return new Blob([await encodeAvif(img, { quality: Math.round(q * 100), speed: 8 })], { type: "image/avif" });
  }
  if (format === "gif") {
    const { data } = canvas.getContext("2d").getImageData(0, 0, w, h);
    const palette = quantize(data, 256);
    const index = applyPalette(data, palette);
    const gif = GIFEncoder();
    gif.writeFrame(index, w, h, { palette });
    gif.finish();
    return new Blob([gif.bytes()], { type: "image/gif" });
  }
  throw new Error("Unsupported image format: " + format);
}

function nameFor(file, format, suffix = "") {
  const base = file.name.includes(".") ? file.name.slice(0, file.name.lastIndexOf(".")) : file.name;
  return `${base}${suffix}.${EXT[format]}`;
}

async function finish(file, canvas, format, suffix, blob) {
  return { blob, name: nameFor(file, format, suffix), width: canvas.width, height: canvas.height, originalSize: file.size, compressedSize: blob.size };
}

/* ---------- operations ---------- */

// Home page: keep the format ("auto") or pick JPG / WebP / PNG
export async function compressImage(file, { quality = 80, format = "auto" } = {}) {
  let fmt = format;
  if (!["jpeg", "webp", "png"].includes(fmt)) {
    fmt = formatOfType(file.type);
    if (fmt === "avif" || fmt === "gif") fmt = "webp";
  }
  const bitmap = await decodeImage(file);
  const canvas = render(bitmap, { x: 0, y: 0, w: bitmap.width, h: bitmap.height }, bitmap.width, bitmap.height, fmt === "jpeg");
  bitmap.close?.();
  const blob = await encodeCanvas(canvas, fmt, quality, { colours: pngColours(quality) });
  return finish(file, canvas, fmt, "", blob);
}

// Converter page: JPG, PNG, WebP, AVIF, GIF
export async function convertImage(file, { quality = 80, format = "jpeg" } = {}) {
  const bitmap = await decodeImage(file);
  const canvas = render(bitmap, { x: 0, y: 0, w: bitmap.width, h: bitmap.height }, bitmap.width, bitmap.height, format === "jpeg");
  bitmap.close?.();
  const blob = await encodeCanvas(canvas, format, quality, { colours: pngColours(quality) });
  return finish(file, canvas, format, "", blob);
}

// output keeps the format of the original (GIF stays GIF, but only the first picture)
async function sameFormatEncode(file, canvas) {
  const fmt = formatOfType(file.type);
  let blob;
  if (fmt === "png") {
    const bits = await pngPaletteBits(file);
    blob = await encodeCanvas(canvas, "png", 100, { colours: bits ? 2 ** Math.min(8, bits) : 0 });
  } else {
    blob = await encodeCanvas(canvas, fmt, fmt === "avif" ? 70 : 90);
  }
  return { fmt, blob };
}

// Image Resizer: fills the exact size, cropping the edges if the shape is different ("cover")
export async function resizeImage(file, { width, height }) {
  const bitmap = await decodeImage(file);
  const scale = Math.max(width / bitmap.width, height / bitmap.height);
  const sw = width / scale, sh = height / scale;
  const src = { x: (bitmap.width - sw) / 2, y: (bitmap.height - sh) / 2, w: sw, h: sh };
  const fmt0 = formatOfType(file.type);
  const canvas = render(bitmap, src, width, height, fmt0 === "jpeg" || fmt0 === "gif");
  bitmap.close?.();
  const { fmt, blob } = await sameFormatEncode(file, canvas);
  return finish(file, canvas, fmt, "-resized", blob);
}

// Crop: pixels of the original picture
export async function cropImage(file, { left, top, width, height }) {
  const bitmap = await decodeImage(file);
  const x = Math.min(bitmap.width - 1, Math.max(0, Math.round(left)));
  const y = Math.min(bitmap.height - 1, Math.max(0, Math.round(top)));
  const w = Math.min(bitmap.width - x, Math.max(1, Math.round(width)));
  const h = Math.min(bitmap.height - y, Math.max(1, Math.round(height)));
  const fmt0 = formatOfType(file.type);
  const canvas = render(bitmap, { x, y, w, h }, w, h, fmt0 === "jpeg" || fmt0 === "gif");
  bitmap.close?.();
  const { fmt, blob } = await sameFormatEncode(file, canvas);
  return finish(file, canvas, fmt, "-cropped", blob);
}
