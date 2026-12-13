/* Serves the static export in out/ the way Render's Static Site does: clean
   URLs (/metodo -> metodo.html), index.html for folders, 404.html for the
   rest. For the preview tunnel only; `next start` cannot serve an export.
   No dependencies, so the tunnel never waits on a download. */
import { createServer } from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../out");
const PORT = Number(process.env.PORT ?? 3000);
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif",
  ".svg": "image/svg+xml", ".ico": "image/x-icon", ".woff2": "font/woff2",
  ".mp4": "video/mp4", ".webm": "video/webm", ".pdf": "application/pdf",
};
const file = (p) => existsSync(p) && statSync(p).isFile() ? p : null;

createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname);
  const base = path.join(ROOT, path.normalize(url).replace(/^(\.\.[/\\])+/, ""));
  const hit = file(base) ?? file(`${base}.html`) ?? file(path.join(base, "index.html"));
  const target = hit ?? path.join(ROOT, "404.html");
  const size = statSync(target).size;
  const type = TYPES[path.extname(target)] ?? "application/octet-stream";
  /* Video needs byte ranges, or Safari refuses to play it. */
  const range = /bytes=(\d*)-(\d*)/.exec(req.headers.range ?? "");
  if (hit && range) {
    const start = range[1] ? Number(range[1]) : 0;
    const end = range[2] ? Number(range[2]) : size - 1;
    res.writeHead(206, { "Content-Type": type, "Content-Range": `bytes ${start}-${end}/${size}`, "Accept-Ranges": "bytes", "Content-Length": end - start + 1 });
    createReadStream(target, { start, end }).pipe(res);
    return;
  }
  res.writeHead(hit ? 200 : 404, { "Content-Type": type, "Content-Length": size, "Accept-Ranges": "bytes" });
  createReadStream(target).pipe(res);
}).listen(PORT, "0.0.0.0", () => console.log(`out/ on http://localhost:${PORT}`));
