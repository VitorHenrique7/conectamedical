const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".png": "image/png" };
const server = http.createServer((request, response) => {
  const urlPath = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  const requested = path.resolve(root, `.${urlPath === "/" ? "/index.html" : urlPath}`);
  if (!requested.startsWith(root + path.sep) && requested !== path.join(root, "index.html")) {
    response.writeHead(403).end("Forbidden");
    return;
  }
  fs.readFile(requested, (error, data) => {
    if (error) {
      response.writeHead(404).end("Not found");
      return;
    }
    response.writeHead(200, { "Content-Type": types[path.extname(requested)] || "application/octet-stream" });
    response.end(data);
  });
});
server.listen(4173, "127.0.0.1", () => process.stdout.write("Site ready at http://127.0.0.1:4173\n"));
