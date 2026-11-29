// A tiny static file server for trying out app/ on this machine.
//
// Serves the files in this directory's app/ at
// http://127.0.0.1:8123/ — open that address in a browser and the
// site loads from the local files, with no network involved. No
// dependencies, standard library only.
//
// Usage: node serve.ts
// (Node 22+ strips the TypeScript types; no build step is needed.)

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = join(fileURLToPath(new URL(".", import.meta.url)), "app");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    // Resolve the requested path inside app/ and refuse anything
    // that would escape it (for example a ".." segment).
    let filePath = normalize(join(appRoot, decodeURIComponent(url.pathname)));
    if (!filePath.startsWith(appRoot)) {
      res.writeHead(403);
      res.end("forbidden");
      return;
    }
    if (filePath.endsWith("/")) filePath = join(filePath, "index.html");
    const body = await readFile(filePath);
    res.writeHead(200, {
      "content-type": MIME_TYPES[extname(filePath)] ?? "application/octet-stream",
    });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("not found");
  }
});

server.listen(8123, "127.0.0.1", () => {
  console.log("NusaData at http://127.0.0.1:8123/");
});
