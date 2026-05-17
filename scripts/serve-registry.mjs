import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const host = process.env.REGISTRY_HOST ?? "127.0.0.1";
const port = Number(process.env.REGISTRY_PORT ?? 3000);
const rootDir = resolve(process.cwd(), "public");

const mimeTypes = {
  ".json": "application/json; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
};

function safePathFromUrl(urlPath) {
  const pathname = decodeURIComponent((urlPath ?? "/").split("?")[0]);
  const normalized = normalize(pathname).replace(/^([.][.][/\\])+/, "");
  return normalized === "/" ? "/registry/registry.json" : normalized;
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

const server = createServer((req, res) => {
  const requestPath = safePathFromUrl(req.url);
  const filePath = join(rootDir, requestPath);

  if (!filePath.startsWith(rootDir)) {
    sendJson(res, 400, { error: "Invalid path" });
    return;
  }

  if (!existsSync(filePath) || !statSync(filePath).isFile()) {
    sendJson(res, 404, { error: "Not found", path: requestPath });
    return;
  }

  const ext = extname(filePath);
  const contentType = mimeTypes[ext] ?? "application/octet-stream";
  res.writeHead(200, { "content-type": contentType });
  createReadStream(filePath).pipe(res);
});

server.listen(port, host, () => {
  console.log(`[registry] serving ${rootDir}`);
  console.log(`[registry] base: http://${host}:${port}`);
  console.log(`[registry] example: http://${host}:${port}/registry/button.json`);
});
