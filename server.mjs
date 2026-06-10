import { createServer } from "node:http";
const PORT = Number(process.env.PORT ?? 5173);
// Bind to loopback only (127.0.0.1), not 0.0.0.0 — exercises the guest proxy path.
createServer((req, res) => {
  if (req.url === "/favicon.ico") { res.writeHead(200, {"content-type":"image/x-icon"}); res.end(); return; }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
  res.end('<!doctype html><html><head><title>Enhance E2E loopback fixture</title></head><body><h1 data-testid="fixture-heading">Enhance E2E loopback fixture</h1><p data-fixture="loopback">loopback-ready</p></body></html>');
}).listen(PORT, "127.0.0.1", () => console.log(`loopback fixture on 127.0.0.1:${PORT}`));
