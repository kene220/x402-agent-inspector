import app from "../src/index.ts";

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERTION FAILED: ${msg}`);
}

const ENV = { PUBLIC_URL: "https://x402-agent-inspector.xtladf8.workers.dev" };

for (const path of ["/", "/health", "/favicon.ico", "/robots.txt", "/sitemap.xml", "/llms.txt"]) {
  const r = await app.fetch(new Request(`https://x402-agent-inspector.xtladf8.workers.dev${path}`), ENV);
  assert(r.status === 200, `GET ${path} expected 200, got ${r.status}`);
  console.log(`PASS GET ${path} -> 200`);
}

// Live x402 inspect test against S1
const r402 = await app.fetch(
  new Request("https://x402-agent-inspector.xtladf8.workers.dev/api/inspect", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url: "https://x402-eastasia-pulse.xtladf8.workers.dev/v1/cn/stocks/quote?symbols=600519.SH" }),
  }),
  ENV
);
assert(r402.status === 200, `POST /api/inspect expected 200, got ${r402.status}`);
const d402 = await r402.json();
assert(d402.readinessScore === 100 && d402.payment.accepts.length === 6 && d402.discovery["Remote /mcp"] === true, `Unexpected inspect result: ${JSON.stringify(d402)}`);
console.log(`PASS /api/inspect live: score=${d402.readinessScore}/100 | chains=${d402.payment.accepts.length} | remoteMcp=${d402.discovery["Remote /mcp"]}`);

// Live MCP inspect test against S2
const rMcp = await app.fetch(
  new Request("https://x402-agent-inspector.xtladf8.workers.dev/api/inspect-mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url: "https://x402-devscout-intel.xtladf8.workers.dev/mcp" }),
  }),
  ENV
);
assert(rMcp.status === 200, `POST /api/inspect-mcp expected 200, got ${rMcp.status}`);
const dMcp = await rMcp.json();
assert(dMcp.tools.length === 11, `Expected 11 tools, got ${dMcp.tools.length}`);
console.log(`PASS /api/inspect-mcp live: ${dMcp.serverInfo.name} | tools=${dMcp.tools.length}`);

// SSRF guard checks
for (const bad of ["http://127.0.0.1:8080", "http://169.254.169.254/latest/meta-data/", "file:///etc/passwd"]) {
  const rb = await app.fetch(
    new Request("https://x402-agent-inspector.xtladf8.workers.dev/api/inspect", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: bad }),
    }),
    ENV
  );
  assert(rb.status === 400, `SSRF ${bad} should return 400, got ${rb.status}`);
  console.log(`PASS SSRF blocked cleanly (${rb.status}): ${bad}`);
}

console.log("\nALL X402 AGENT INSPECTOR CHECKS PASSED!");
