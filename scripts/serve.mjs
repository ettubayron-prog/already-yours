// Serves the built site in out/ the way Vercel does (clean URLs, gzip): `npm run build && npm start`.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { createGzip } from "node:zlib";

const root = join(import.meta.dirname, "..", "out");
const port = Number(process.env.PORT ?? 3000);
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".webmanifest": "application/manifest+json", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".ics": "text/calendar; charset=utf-8", ".png": "image/png", ".ico": "image/x-icon", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const isFile = (f) => existsSync(f) && statSync(f).isFile();

createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/\/+$/, "");
  const base = join(root, path);
  const file = [base, `${base}.html`, join(base, "index.html")].find(isFile);
  const found = file ?? join(root, "404.html");
  const type = /\/(opengraph|twitter)-image$/.test(path) ? "image/png" : (TYPES[extname(found)] ?? "application/octet-stream");
  const gzip = /gzip/.test(req.headers["accept-encoding"] ?? "") && !type.startsWith("image/");
  res.writeHead(file ? 200 : 404, { "content-type": type, ...(gzip && { "content-encoding": "gzip" }) });
  const stream = createReadStream(found);
  if (gzip) stream.pipe(createGzip()).pipe(res);
  else stream.pipe(res);
}).listen(port, () => console.log(`http://localhost:${port}`));
