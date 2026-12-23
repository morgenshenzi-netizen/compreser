// Small helpers shared by the pages. (There is no server any more: everything runs in the browser.)
export const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
export const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export const fmtSize = (bytes) => {
  if (bytes == null) return "—";
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + " KB";
  if (bytes < 1024 ** 3) return (bytes / 1024 ** 2).toFixed(1).replace(".0", "") + " MB";
  return (bytes / 1024 ** 3).toFixed(2) + " GB";
};

export const extOf = (name) => (name.includes(".") ? name.split(".").pop() : "");
export const baseOf = (name) => (name.includes(".") ? name.slice(0, name.lastIndexOf(".")) : name);
