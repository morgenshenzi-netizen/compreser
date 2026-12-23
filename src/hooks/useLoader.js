import { useState } from "react";
import { delay } from "../lib/api.js";

const IDLE = { phase: "idle", percent: 0, label: "" };

// Nothing is uploaded: the files stay in the browser. This just plays the short "cloud filling up"
// animation while the files are taken in, so the page feels the same as before.
export default function useLoader() {
  const [upload, setUpload] = useState(IDLE);

  // entries: [{ id, file }]   onDone(id) is called for every file
  const loadFiles = async (entries, { onDone } = {}) => {
    const kinds = new Set(entries.map((e) => (e.file.type.startsWith("video/") ? "video" : "photo")));
    const kind = kinds.size > 1 ? "files" : [...kinds][0];
    const label = kind === "files" ? "files" : entries.length > 1 ? kind + "s" : kind;
    setUpload({ phase: "uploading", percent: 0, label });

    // fill the cloud steadily (about a second), marking each file as ready on the way
    const total = Math.min(2500, Math.max(900, entries.length * 250));
    const started = Date.now();
    let marked = 0;
    for (;;) {
      const frac = Math.min(1, (Date.now() - started) / total);
      const shouldBeReady = Math.min(entries.length, Math.floor(frac * entries.length + 1e-9));
      while (marked < shouldBeReady) { onDone && onDone(entries[marked].id); marked++; }
      setUpload({ phase: "uploading", percent: Math.round(frac * 100), label });
      if (frac >= 1) break;
      await delay(60);
    }
    while (marked < entries.length) { onDone && onDone(entries[marked].id); marked++; }

    setUpload({ phase: "done", percent: 100, label });
    await delay(2300); // the tick stays visible for a moment
    setUpload(IDLE);
  };

  return { upload, loadFiles };
}
