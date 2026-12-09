#!/usr/bin/env node
// Static file server + submissions API for the PIXI Center web app UI kit.
//
// Run:   node ui_kits/web_app/server.js
// Then:  open http://localhost:8787/ui_kits/web_app/index.html

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..", "..");
const PORT = process.env.PORT || 8787;

// --- Static file serving --------------------------------------------------
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".jsx": "text/babel",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function serveStatic(req, res) {
  let reqPath = decodeURIComponent(req.url.split("?")[0]);
  if (reqPath === "/") reqPath = "/index.html";
  const filePath = path.join(ROOT, reqPath);
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(filePath)] || "application/octet-stream" });
    res.end(data);
  });
}

// --- Server ----------------------------------------------------------------

const server = http.createServer(async (req, res) => {
  if (req.method === "GET") {
    serveStatic(req, res);
    return;
  }
  res.writeHead(405);
  res.end("Method not allowed");
});

server.listen(PORT, () => {
  console.log(`PIXI Center web app  →  http://localhost:${PORT}/ui_kits/web_app/index.html`);
});