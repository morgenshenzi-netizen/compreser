import { useState, useRef } from "react";
import useLoader from "./useLoader.js";
import { uid, delay } from "../lib/api.js";
import { MAX_IMAGE_MB, MAX_VIDEO_MB } from "../config.js";

// accept: "image" | "video" | "both"
export default function useQueue({ accept = "both" } = {}) {
  const [items, setItems] = useState([]);
  const itemsRef = useRef(items);
  itemsRef.current = items;
  const { upload, loadFiles } = useLoader();

  const patch = (id, p) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...(typeof p === "function" ? p(i) : p) } : i)));

  const allowed = (f) =>
    accept === "image" ? f.type.startsWith("image/")
    : accept === "video" ? f.type.startsWith("video/")
    : f.type.startsWith("image/") || f.type.startsWith("video/");

  const addFiles = (fileList) => {
    const valid = [...fileList].filter(allowed);
    if (!valid.length) return;
    const batch = valid.map((file) => {
      const isVideo = file.type.startsWith("video/");
      const limit = (isVideo ? MAX_VIDEO_MB : MAX_IMAGE_MB) * 1024 * 1024;
      return {
        id: uid(),
        file,
        preview: URL.createObjectURL(file),
        isVideo,
        status: file.size > limit ? "error" : "loading", // loading | ready | working | done | error
        progress: 0,
        result: null,
        error: file.size > limit ? `Too big for the browser (up to ${isVideo ? MAX_VIDEO_MB : MAX_IMAGE_MB} MB)` : "",
      };
    });
    setItems((prev) => [...prev, ...batch]);
    const loadable = batch.filter((b) => b.status === "loading");
    if (loadable.length) loadFiles(loadable, { onDone: (id) => patch(id, { status: "ready" }) });
  };

  // task(item, onProgress) -> Promise<result>
  const runAll = async (task) => {
    const todo = itemsRef.current.filter((i) => i.status === "ready" || (i.status === "error" && i.file.size <= (i.isVideo ? MAX_VIDEO_MB : MAX_IMAGE_MB) * 1048576));
    for (const it of todo) {
      patch(it.id, { status: "working", progress: 0, error: "" });
      const report = (p) => patch(it.id, (i) => ({ progress: Math.max(i.progress, Math.min(99, Math.round(p))) }));

      // photos finish within a second or two: ease a progress bar so the animation is still visible.
      // videos report their real progress; if nothing is reported for a while, creep forward slowly.
      const started = Date.now();
      let ease = 0, real = 0;
      const timer = setInterval(() => {
        if (!it.isVideo) { ease += (88 - ease) * 0.12; report(ease); }
        else if (!real && Date.now() - started > 4000) { ease += (90 - ease) * 0.02; report(ease); }
      }, 220);

      try {
        const [res] = await Promise.all([
          task(it, (p) => { real = p; report(p); }),
          delay(700),
        ]);
        patch(it.id, { status: "done", progress: 100, result: res });
      } catch (e) {
        patch(it.id, { status: "error", error: e.message || "Something went wrong" });
      } finally {
        clearInterval(timer);
      }
    }
  };

  const release = (list) =>
    list.forEach((i) => {
      URL.revokeObjectURL(i.preview);
      if (i.result?.url) URL.revokeObjectURL(i.result.url);
    });

  const remove = (id) => {
    release(itemsRef.current.filter((i) => i.id === id));
    setItems((prev) => prev.filter((i) => i.id !== id));
  };
  const clearAll = () => {
    release(itemsRef.current.filter((i) => i.status !== "working"));
    setItems((prev) => prev.filter((i) => i.status === "working"));
  };

  const busy = items.some((i) => i.status === "working" || i.status === "loading");
  const canRun = items.some((i) => i.status === "ready" || (i.status === "error" && !i.error.startsWith("Too big")));

  return { items, upload, addFiles, runAll, remove, clearAll, busy, canRun };
}
