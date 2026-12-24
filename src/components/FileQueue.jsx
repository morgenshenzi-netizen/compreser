import { ArrowRight, TrashIcon, DownloadIcon, CloseIcon } from "../icons.jsx";
import { fmtSize } from "../lib/api.js";

// verb: "Compressing" | "Converting"
export default function FileQueue({ q, verb = "Compressing" }) {
  const { items, remove, clearAll } = q;
  return (
    <section className="queue">
      <div className="queue-head">
        <h2>Queued Files <span>({items.length})</span></h2>
        <button className="clear" onClick={clearAll} disabled={!items.length}>
          <TrashIcon /> Clear All
        </button>
      </div>

      {items.length === 0 && <p className="empty">No files yet. Drop some photos or videos above.</p>}

      <ul className="files">
        {items.map((i) => {
          const name = i.result ? i.result.name : i.file.name;
          return (
            <li key={i.id} className="file">
              <div className="thumb">
                {i.isVideo ? <video src={i.preview + "#t=0.5"} preload="metadata" muted /> : <img src={i.preview} alt="" />}
              </div>

              <div className="mid">
                <div className="mid-top">
                  <span className="fname">{name}</span>
                  {i.status === "loading" && <span className="status-pill">Loading…</span>}
                  {i.status === "working" && <span className="status-pill">{verb} {i.progress}%</span>}
                </div>
                <div className="sizes">
                  {fmtSize(i.file.size)} <ArrowRight size={20} /> {i.result ? fmtSize(i.result.compressedSize) : "—"}
                  {i.result && (() => {
                    const pct = Math.round((1 - i.result.compressedSize / i.result.originalSize) * 100);
                    return pct >= 0 ? <em> (-{pct}%)</em> : <em className="up"> (+{Math.abs(pct)}%)</em>;
                  })()}
                </div>
                {i.status === "working" && <div className="bar"><div style={{ width: i.progress + "%" }} /></div>}
                {i.status === "done" && <span className="badge ok">Completed</span>}
                {i.status === "error" && <span className="badge bad">{i.error}</span>}
              </div>

              {i.status === "done" ? (
                <a className="dl" href={i.result.url} download={name}><DownloadIcon /> Download</a>
              ) : (
                <span className="dl off"><DownloadIcon /> Download</span>
              )}
              <button className="x" onClick={() => remove(i.id)} disabled={i.status === "working"} aria-label="Remove">
                <CloseIcon />
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
