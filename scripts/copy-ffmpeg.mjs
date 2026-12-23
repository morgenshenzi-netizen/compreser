// Copies the ffmpeg.wasm engine (used for the few video formats the browser cannot make by itself)
// from node_modules into public/ffmpeg so the website serves it from its own address.
import { copyFileSync, mkdirSync, existsSync } from "node:fs";

const from = "node_modules/@ffmpeg/core/dist/esm";
const to = "public/ffmpeg";
if (!existsSync(from)) {
  console.log("[copy-ffmpeg] @ffmpeg/core not installed yet, skipping");
  process.exit(0);
}
mkdirSync(to, { recursive: true });
for (const f of ["ffmpeg-core.js", "ffmpeg-core.wasm"]) copyFileSync(`${from}/${f}`, `${to}/${f}`);
console.log("[copy-ffmpeg] copied ffmpeg core to public/ffmpeg");
