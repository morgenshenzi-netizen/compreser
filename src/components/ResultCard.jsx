import { DownloadIcon, CloseIcon } from "../icons.jsx";

// The big tile on the right: white "Process.." while working, then it turns into the blue Download button.
export function DownloadTile({ state, href, downloadName, noun = "resized" }) {
  if (state === "ready") {
    return (
      <a className="dl-tile ready" href={href} download={downloadName}>
        <div className="tile-in" key="ready">
          <DownloadIcon size={44} />
          <span className="t-main">Download</span>
          <span className="t-sub">Your {noun} image is ready!</span>
        </div>
      </a>
    );
  }
  return (
    <div className="dl-tile processing">
      <div className="tile-in" key="processing">
        <span className="bounce"><DownloadIcon size={44} /></span>
        <span className="t-main">Process<span className="dots"><i>.</i><i>.</i><i>.</i></span></span>
      </div>
    </div>
  );
}

// phase: "processing" | "done" | "error"
export default function ResultCard({ phase, preview, original, size, pct, dims, href, downloadName, noun, error, onClose }) {
  return (
    <section className="result">
      <button className="result-x" onClick={onClose} aria-label="Close preview"><CloseIcon size={22} /></button>
      <h3>Preview</h3>
      <div className="result-body">
        <div className="r-thumb"><img src={preview} alt="Preview" /></div>

        <div className="r-details">
          <h4>Image Details:</h4>
          <dl>
            <dt>Original Size:</dt><dd>{original}</dd>
            <dt>New Size:</dt>
            <dd>
              {size ?? "—"}
              {pct != null && (
                <em className={pct >= 0 ? "down" : "up"}> ({pct >= 0 ? "↓" : "↑"} {Math.abs(pct)}%)</em>
              )}
            </dd>
            <dt>Dimensions:</dt><dd>{dims ?? "—"}</dd>
          </dl>
        </div>

        <div className="r-action">
          {phase === "error" ? (
            <div className="dl-tile error"><span className="t-main">Failed</span><span className="t-sub">{error}</span></div>
          ) : (
            <DownloadTile state={phase === "done" ? "ready" : "processing"} href={href} downloadName={downloadName} noun={noun} />
          )}
        </div>
      </div>
    </section>
  );
}
