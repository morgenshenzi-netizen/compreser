import { compressImage, convertImage, resizeImage, cropImage } from "./image.js";

export { resizeImage, cropImage };

const isVideo = (file) => file.type.startsWith("video/");

// turns a finished blob into what the pages show (size, download link ...)
export function withUrl(r) {
  return { ...r, url: URL.createObjectURL(r.blob) };
}

// Home page: compress a photo or a video (videos become MP4)
export async function compress(file, { quality, format, onProgress }) {
  let r;
  if (isVideo(file)) {
    const { processVideo } = await import("./video.js"); // the video tools are only downloaded when a video is used
    r = await processVideo(file, { format: "mp4", quality, onProgress });
  } else {
    r = await compressImage(file, { quality, format });
  }
  return withUrl(r);
}

// Converter page
export async function convert(file, { quality, format, onProgress }) {
  let r;
  if (isVideo(file)) {
    const { processVideo } = await import("./video.js");
    r = await processVideo(file, { format, quality, onProgress });
  } else {
    r = await convertImage(file, { quality, format });
  }
  return withUrl(r);
}
