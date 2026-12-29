// GitHub Pages serves 404.html for unknown paths. Copying the SPA shell there
// keeps deep links (/work/<slug>) working after a hard refresh.
import { copyFile, writeFile } from "node:fs/promises";

const dist = new URL("../dist/", import.meta.url);
await copyFile(new URL("index.html", dist), new URL("404.html", dist));
await writeFile(new URL(".nojekyll", dist), "");
console.log("postbuild: wrote dist/404.html and dist/.nojekyll");
