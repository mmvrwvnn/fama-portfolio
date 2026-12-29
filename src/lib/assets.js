// Every asset path in src/data is written relative to /public (no leading slash).
// asset() prefixes the Vite base so the same data works at "/" and at "/fama-portfolio/".
export function asset(path) {
  if (!path) return "";
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  const base = import.meta.env.BASE_URL || "/";
  return `${base.replace(/\/+$/, "")}/${String(path).replace(/^\/+/, "")}`;
}
