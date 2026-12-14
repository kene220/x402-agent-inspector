export const FEATURED_SERVICES = [
  {
    id: "eastasia-pulse",
    name: "EastAsia Pulse & Web Intelligence",
    category: "Financial Analysis & CJK Data",
    priceRange: "$0.002 – $0.012",
    baseUrl: "https://x402-eastasia-pulse.xtladf8.workers.dev",
    sampleMethod: "GET",
    sampleUrl: "https://x402-eastasia-pulse.xtladf8.workers.dev/v1/cn/stocks/quote?symbols=600519.SH,00700.HK,BABA",
    mcpUrl: "https://x402-eastasia-pulse.xtladf8.workers.dev/mcp",
    x402scanUrl: "https://www.x402scan.com/server/7f785baa-b496-4da7-bdb7-5b1b6e0ee0e1",
    githubUrl: "https://github.com/kene220/x402-eastasia-pulse",
    highlights: "China A-share/HK/ADR quotes, finance & tech flashes, Baidu/Toutiao trends, TapTap/Steam gaming intel, Asia FX, Crypto-CNY & CJK web extraction.",
  },
  {
    id: "devscout-intel",
    name: "DevScout & Web Audit Intelligence",
    category: "Developer, Security & Research",
    priceRange: "$0.002 – $0.006",
    baseUrl: "https://x402-devscout-intel.xtladf8.workers.dev",
    sampleMethod: "GET",
    sampleUrl: "https://x402-devscout-intel.xtladf8.workers.dev/v1/security/osv-audit?ecosystem=npm&package=lodash&version=4.17.20",
    mcpUrl: "https://x402-devscout-intel.xtladf8.workers.dev/mcp",
    x402scanUrl: "https://www.x402scan.com/server/c4ebad3c-3a84-439d-807b-bb27555c2e78",
    githubUrl: "https://github.com/kene220/x402-devscout-intel",
    highlights: "npm/PyPI/crates.io analytics, live Google OSV.dev CVE audits, GitHub health, Hacker News & arXiv search, DNS/SPF/DMARC/RDAP, SEO & tech-stack fingerprinting.",
  },
  {
    id: "macrofin-intel",
    name: "GovFin & Regulatory Risk Intelligence",
    category: "Primary-Source Finance & Macro",
    priceRange: "$0.004 – $0.010",
    baseUrl: "https://x402-macrofin-intel.xtladf8.workers.dev",
    sampleMethod: "GET",
    sampleUrl: "https://x402-macrofin-intel.xtladf8.workers.dev/v1/sec/filings?ticker=AAPL&form=10-K&limit=3",
    mcpUrl: "https://x402-macrofin-intel.xtladf8.workers.dev/mcp",
    x402scanUrl: "https://www.x402scan.com/server/e34437bb-94fa-4034-99d3-2c06313bdb7e",
    githubUrl: "https://github.com/kene220/x402-macrofin-intel",
    highlights: "SEC EDGAR 10-K/10-Q/8-K & XBRL financials, US Treasury debt/rates, World Bank macro, Federal Register tariffs, OpenFDA recalls, ClinicalTrials.gov, Crossref & USGS alerts.",
  },
  {
    id: "geologistics-intel",
    name: "GeoLogistics & Travel Planning",
    category: "Maps, Weather & Travel Ops",
    priceRange: "$0.002 – $0.008",
    baseUrl: "https://x402-geologistics-intel.xtladf8.workers.dev",
    sampleMethod: "GET",
    sampleUrl: "https://x402-geologistics-intel.xtladf8.workers.dev/v1/calendar/holidays?country=US&year=2026&date=2026-12-25",
    mcpUrl: "https://x402-geologistics-intel.xtladf8.workers.dev/mcp",
    x402scanUrl: "https://www.x402scan.com/server/95b075e6-c462-48ea-875e-22d94662879a",
    githubUrl: "https://github.com/kene220/x402-geologistics-intel",
    highlights: "Global forward/reverse geocoding, OSRM road routing & multi-stop distance matrices, AQI, maritime wave forecasts, flood/seismic risk, 110+ country holidays & travel briefings.",
  },
];

export function renderInspectorHtml(publicUrl: string): string {
  const cleanUrl = publicUrl.replace(/\/+$/, "");
  const featuredJson = JSON.stringify(FEATURED_SERVICES);

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>x402 &amp; Remote MCP Inspector — Free 402 Header Decoder &amp; Agent Readiness Auditor</title>
  <meta name="description" content="Free online x402 v2 payment header decoder, Circle Gateway Nanopayments verifier, Bazaar Schema-in-402 validator, Agent-Readiness auditor, and Remote Streamable HTTP MCP tester." />
  <meta property="og:title" content="x402 &amp; Remote MCP Agent API Inspector" />
  <meta property="og:description" content="Decode HTTP 402 PAYMENT-REQUIRED headers, audit multi-chain USDC &amp; Circle Nanopayments readiness, and test live remote /mcp servers in one click." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${cleanUrl}" />
  <link rel="icon" href="/favicon.ico" />
  <style>
    :root {
      --bg: #070b14;
      --panel: #0f172a;
      --panel-2: #131f38;
      --border: #1e293b;
      --text: #e2e8f0;
      --muted: #94a3b8;
      --accent: #38bdf8;
      --accent-2: #818cf8;
      --ok: #22c55e;
      --warn: #f59e0b;
      --err: #ef4444;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      background: radial-gradient(circle at 20% 0%, #10203d 0%, var(--bg) 52%);
      color: var(--text);
      line-height: 1.55;
      min-height: 100vh;
    }
    .wrap { max-width: 1120px; margin: 0 auto; padding: 2rem 1.25rem 4rem; }
    header { display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; margin-bottom: 1.8rem; }
    .brand { display: flex; align-items: center; gap: .75rem; }
    .logo {
      width: 38px; height: 38px; border-radius: 10px;
      background: linear-gradient(135deg, #0ea5e9, #6366f1);
      display: grid; place-items: center; font-weight: 800; color: #fff; font-size: 1rem;
    }
    h1 { margin: 0; font-size: 1.45rem; letter-spacing: -.02em; }
    .subtitle { margin: .15rem 0 0; color: var(--muted); font-size: .92rem; }
    .pill-row { display: flex; gap: .5rem; flex-wrap: wrap; }
    .pill {
      font-size: .78rem; font-weight: 600; padding: .24rem .62rem; border-radius: 999px;
      background: rgba(56,189,248,.12); color: #7dd3fc; border: 1px solid rgba(56,189,248,.28);
    }
    .pill.ok { background: rgba(34,197,94,.12); color: #86efac; border-color: rgba(34,197,94,.3); }
    .pill.purple { background: rgba(129,140,248,.14); color: #c7d2fe; border-color: rgba(129,140,248,.32); }
    .card {
      background: rgba(15,23,42,.86);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 1.25rem;
      margin-bottom: 1.25rem;
      backdrop-filter: blur(8px);
    }
    .tabs { display: flex; gap: .5rem; margin-bottom: 1rem; }
    .tab {
      background: transparent; color: var(--muted); border: 1px solid var(--border);
      padding: .5rem .95rem; border-radius: 9px; font-weight: 600; cursor: pointer; font-size: .9rem;
    }
    .tab.active { background: linear-gradient(135deg, rgba(14,165,233,.22), rgba(99,102,241,.22)); color: #fff; border-color: rgba(56,189,248,.5); }
    .form-row { display: flex; gap: .6rem; flex-wrap: wrap; }
    select, input, textarea {
      background: #091020; color: var(--text); border: 1px solid #26344d; border-radius: 9px;
      padding: .62rem .85rem; font-size: .92rem; font-family: inherit;
    }
    input.url-input { flex: 1; min-width: 260px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    textarea { width: 100%; min-height: 76px; margin-top: .65rem; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: .84rem; }
    button.primary {
      background: linear-gradient(135deg, #0ea5e9, #6366f1); color: #fff; border: none;
      padding: .65rem 1.2rem; border-radius: 9px; font-weight: 700; cursor: pointer; font-size: .92rem;
    }
    button.primary:disabled { opacity: .6; cursor: wait; }
    button.ghost {
      background: #131f38; color: #cbd5e1; border: 1px solid #283854;
      padding: .42rem .72rem; border-radius: 7px; font-size: .82rem; font-weight: 600; cursor: pointer;
    }
    button.ghost:hover { border-color: var(--accent); color: #fff; }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(310px, 1fr)); gap: 1rem; }
    .grid-4 { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: .9rem; }
    .svc-card {
      background: var(--panel-2); border: 1px solid var(--border); border-radius: 12px; padding: 1rem;
      display: flex; flex-direction: column; justify-content: space-between; gap: .75rem;
    }
    .svc-card h3 { margin: 0; font-size: 1rem; color: #f8fafc; }
    .svc-cat { font-size: .76rem; color: #7dd3fc; font-weight: 600; margin-top: .15rem; }
    .svc-desc { font-size: .84rem; color: var(--muted); margin: 0; }
    .svc-actions { display: flex; flex-wrap: wrap; gap: .42rem; }
    .svc-links { display: flex; gap: .75rem; flex-wrap: wrap; font-size: .78rem; }
    .svc-links a { color: #93c5fd; text-decoration: none; }
    .svc-links a:hover { text-decoration: underline; }
    .score-box {
      display: flex; align-items: center; gap: 1rem; flex-wrap: wrap;
      padding: .9rem 1rem; border-radius: 11px; background: #0a1222; border: 1px solid var(--border); margin-bottom: 1rem;
    }
    .score-num { font-size: 2rem; font-weight: 800; line-height: 1; }
    .score-num.high { color: var(--ok); }
    .score-num.mid { color: var(--warn); }
    .score-num.low { color: var(--err); }
    table { width: 100%; border-collapse: collapse; font-size: .84rem; margin-top: .6rem; }
    th, td { border-bottom: 1px solid var(--border); padding: .5rem .6rem; text-align: left; }
    th { color: var(--muted); font-weight: 600; }
    code { background: #0a1326; padding: .12rem .34rem; border-radius: 5px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: .84em; color: #bae6fd; }
    pre {
      background: #060a14; border: 1px solid var(--border); border-radius: 10px; padding: .85rem;
      overflow: auto; max-height: 360px; font-size: .8rem; color: #cbd5e1; margin: .6rem 0 0;
    }
    .check-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: .45rem; margin-top: .6rem; }
    .check-item {
      background: #091122; border: 1px solid var(--border); border-radius: 8px; padding: .45rem .65rem; font-size: .82rem;
      display: flex; justify-content: space-between; align-items: center;
    }
    .ok-txt { color: var(--ok); font-weight: 700; }
    .err-txt { color: var(--err); font-weight: 700; }
    .hidden { display: none; }
    footer { margin-top: 2.2rem; text-align: center; color: var(--muted); font-size: .82rem; }
    footer a { color: #7dd3fc; text-decoration: none; }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div class="brand">
        <div class="logo">402</div>
        <div>
          <h1>x402 &amp; Remote MCP Inspector</h1>
          <p class="subtitle">Free live HTTP 402 header decoder, Circle Nanopayments verifier, Bazaar schema validator &amp; Streamable HTTP MCP tester</p>
        </div>
      </div>
      <div class="pill-row">
        <span class="pill ok">Free &amp; Zero Auth</span>
        <span class="pill">x402 v2 + Circle Gateway</span>
        <span class="pill purple">MCP Streamable HTTP</span>
      </div>
    </header>

    <section class="card">
      <div class="tabs">
        <button class="tab active" id="tab-x402" onclick="switchTab('x402')">Inspect x402 Endpoint</button>
        <button class="tab" id="tab-mcp" onclick="switchTab('mcp')">Inspect Remote MCP (/mcp)</button>
      </div>

      <div id="panel-x402">
        <div class="form-row">
          <select id="x402-method" aria-label="HTTP Method">
            <option value="GET">GET</option>
            <option value="POST">POST</option>
          </select>
          <input id="x402-url" class="url-input" placeholder="https://api.example.com/v1/endpoint" value="https://x402-eastasia-pulse.xtladf8.workers.dev/v1/cn/stocks/quote?symbols=600519.SH,00700.HK" />
          <button id="btn-inspect-402" class="primary" onclick="runX402Inspect()">Inspect Live 402</button>
        </div>
        <textarea id="x402-body" class="hidden" placeholder='{"url": "https://example.com"}'></textarea>
      </div>

      <div id="panel-mcp" class="hidden">
        <div class="form-row">
          <input id="mcp-url" class="url-input" placeholder="https://api.example.com/mcp" value="https://x402-devscout-intel.xtladf8.workers.dev/mcp" />
          <button id="btn-inspect-mcp" class="primary" onclick="runMcpInspect()">Inspect Live /mcp</button>
        </div>
      </div>

      <div id="result-area" style="margin-top: 1.15rem;"></div>
    </section>

    <section class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.5rem;margin-bottom:.9rem">
        <div>
          <h2 style="margin:0;font-size:1.12rem">Featured 100/100 Verified x402 v2 + Remote MCP APIs (40 Live Endpoints)</h2>
          <p class="subtitle">Zero API keys · Circle Gateway Gasless Nanopayments (Arc, Polygon, Optimism, Avalanche) + Base &amp; Arbitrum USDC · Bazaar Schema-in-402</p>
        </div>
      </div>
      <div class="grid-4" id="featured-grid"></div>
    </section>

    <footer>
      Built on Cloudflare Workers · <a href="/llms.txt">llms.txt</a> · <a href="/health">health</a> · Open-Source x402 Ecosystem Tools by <a href="https://github.com/kene220" target="_blank" rel="noopener">@kene220</a>
    </footer>
  </div>

  <script>
    const FEATURED = ${featuredJson};
    const methodSel = document.getElementById("x402-method");
    const bodyBox = document.getElementById("x402-body");
    methodSel.addEventListener("change", () => {
      bodyBox.classList.toggle("hidden", methodSel.value !== "POST");
    });

    function esc(s) {
      return String(s ?? "").replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));
    }

    function switchTab(t) {
      document.getElementById("tab-x402").classList.toggle("active", t === "x402");
      document.getElementById("tab-mcp").classList.toggle("active", t === "mcp");
      document.getElementById("panel-x402").classList.toggle("hidden", t !== "x402");
      document.getElementById("panel-mcp").classList.toggle("hidden", t !== "mcp");
    }

    function copyText(text, btn) {
      navigator.clipboard.writeText(text).then(() => {
        const orig = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => btn.textContent = orig, 1400);
      });
    }

    function renderFeatured() {
      const grid = document.getElementById("featured-grid");
      grid.innerHTML = FEATURED.map((s) => {
        const cfg = JSON.stringify({ mcpServers: { [s.id]: { url: s.mcpUrl } } }, null, 2);
        return \`
          <div class="svc-card">
            <div>
              <h3>\${esc(s.name)}</h3>
              <div class="svc-cat">\${esc(s.category)} · \${esc(s.priceRange)} USDC</div>
              <p class="svc-desc" style="margin-top:.45rem">\${esc(s.highlights)}</p>
            </div>
            <div>
              <div class="svc-actions" style="margin-bottom:.55rem">
                <button class="ghost" onclick="testFeatured402('\${esc(s.sampleMethod)}','\${esc(s.sampleUrl)}')">Inspect 402</button>
                <button class="ghost" onclick="testFeaturedMcp('\${esc(s.mcpUrl)}')">Inspect /mcp</button>
                <button class="ghost" data-cfg='\${esc(cfg)}' onclick="copyText(this.dataset.cfg, this)">Copy MCP JSON</button>
              </div>
              <div class="svc-links">
                <a href="\${esc(s.baseUrl)}/docs" target="_blank" rel="noopener">Docs</a>
                <a href="\${esc(s.baseUrl)}/openapi.json" target="_blank" rel="noopener">OpenAPI</a>
                <a href="\${esc(s.x402scanUrl)}" target="_blank" rel="noopener">x402scan</a>
                <a href="\${esc(s.githubUrl)}" target="_blank" rel="noopener">GitHub</a>
              </div>
            </div>
          </div>\`;
      }).join("");
    }

    function testFeatured402(method, url) {
      switchTab("x402");
      document.getElementById("x402-method").value = method;
      bodyBox.classList.toggle("hidden", method !== "POST");
      document.getElementById("x402-url").value = url;
      runX402Inspect();
    }

    function testFeaturedMcp(url) {
      switchTab("mcp");
      document.getElementById("mcp-url").value = url;
      runMcpInspect();
    }

    async function runX402Inspect() {
      const btn = document.getElementById("btn-inspect-402");
      const out = document.getElementById("result-area");
      const url = document.getElementById("x402-url").value.trim();
      const method = document.getElementById("x402-method").value;
      const rawBody = document.getElementById("x402-body").value.trim();
      btn.disabled = true;
      out.innerHTML = "<p class='subtitle'>Probing live endpoint and origin discovery manifests...</p>";
      try {
        const res = await fetch("/api/inspect", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url, method, body: rawBody || undefined }),
        });
        const data = await res.json();
        if (!res.ok) {
          out.innerHTML = \`<div class="score-box"><span class="err-txt">Error: \${esc(data.error || res.status)}</span></div>\`;
          return;
        }
        const cls = data.readinessScore >= 85 ? "high" : data.readinessScore >= 55 ? "mid" : "low";
        const rows = (data.payment?.accepts || []).map((a) => \`
          <tr>
            <td><code>\${esc(a.network)}</code></td>
            <td><strong>\${esc(a.priceUsd)}</strong></td>
            <td>\${a.isNanopayment ? '<span class="ok-txt">Circle Nanopayments (Gasless)</span>' : 'On-Chain Exact USDC'}</td>
            <td><code>\${esc(a.payTo)}</code></td>
          </tr>\`).join("");
        const checks = Object.entries(data.discovery || {}).map(([k, v]) => \`
          <div class="check-item"><span>\${esc(k)}</span><span class="\${v ? 'ok-txt' : 'err-txt'}">\${v ? 'PASS' : 'MISSING'}</span></div>\`).join("");

        out.innerHTML = \`
          <div class="score-box">
            <div class="score-num \${cls}">\${data.readinessScore}/100</div>
            <div>
              <div><strong>HTTP \${data.httpStatus}</strong> · \${data.latencyMs}ms · x402 v\${esc(data.payment?.x402Version ?? 'N/A')}</div>
              <div class="pill-row" style="margin-top:.35rem">
                <span class="pill \${data.payment?.nanopayments ? 'ok' : ''}">Nanopayments: \${data.payment?.nanopayments ? 'Yes' : 'No'}</span>
                <span class="pill \${data.payment?.multiChain ? 'ok' : ''}">Chains: \${(data.payment?.accepts || []).length}</span>
                <span class="pill \${data.payment?.schemaIn402 ? 'ok' : ''}">Schema in 402: \${data.payment?.schemaIn402 ? 'Yes' : 'No'}</span>
                <span class="pill \${data.corsAllowOrigin === '*' ? 'ok' : ''}">CORS: \${esc(data.corsAllowOrigin || 'none')}</span>
              </div>
            </div>
          </div>
          \${rows ? \`<h3 style="margin:.4rem 0;font-size:.95rem">Accepted Payment Rails</h3>
          <table><thead><tr><th>Network (CAIP-2)</th><th>Price (USDC)</th><th>Settlement Mode</th><th>Recipient (payTo)</th></tr></thead><tbody>\${rows}</tbody></table>\` : '<p class="subtitle">No x402 PAYMENT-REQUIRED header detected on this response.</p>'}
          <h3 style="margin:1rem 0 .2rem;font-size:.95rem">Origin Agent Discovery Audit</h3>
          <div class="check-list">\${checks}</div>
          <details style="margin-top:.9rem"><summary style="cursor:pointer;color:#7dd3fc;font-size:.86rem;font-weight:600">View Raw Decoded PAYMENT-REQUIRED JSON</summary><pre>\${esc(JSON.stringify(data.rawPaymentHeader || data, null, 2))}</pre></details>
        \`;
      } catch (e) {
        out.innerHTML = \`<div class="score-box"><span class="err-txt">Request failed: \${esc(e.message)}</span></div>\`;
      } finally {
        btn.disabled = false;
      }
    }

    async function runMcpInspect() {
      const btn = document.getElementById("btn-inspect-mcp");
      const out = document.getElementById("result-area");
      const url = document.getElementById("mcp-url").value.trim();
      btn.disabled = true;
      out.innerHTML = "<p class='subtitle'>Running live MCP initialize &amp; tools/list over Streamable HTTP...</p>";
      try {
        const res = await fetch("/api/inspect-mcp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url }),
        });
        const data = await res.json();
        if (!res.ok) {
          out.innerHTML = \`<div class="score-box"><span class="err-txt">Error: \${esc(data.error || res.status)}</span></div>\`;
          return;
        }
        const cfg = JSON.stringify({ mcpServers: { [data.serverInfo?.name || "remote-mcp"]: { url } } }, null, 2);
        const toolRows = (data.tools || []).map((t) => \`
          <tr>
            <td><code>\${esc(t.name)}</code></td>
            <td>\${esc(t.description || "")}</td>
            <td><code>\${esc((t.inputSchema?.required || []).join(", ") || "optional")}</code></td>
          </tr>\`).join("");
        out.innerHTML = \`
          <div class="score-box">
            <div class="score-num high">\${(data.tools || []).length}</div>
            <div>
              <div><strong>\${esc(data.serverInfo?.name || 'Remote MCP Server')}</strong> v\${esc(data.serverInfo?.version || '1.0.0')} · Protocol \${esc(data.protocolVersion)} · \${data.latencyMs}ms</div>
              <div style="margin-top:.45rem"><button class="ghost" data-cfg='\${esc(cfg)}' onclick="copyText(this.dataset.cfg, this)">Copy Client Config JSON</button></div>
            </div>
          </div>
          <table><thead><tr><th>Tool Name</th><th>Description &amp; Pricing</th><th>Required Params</th></tr></thead><tbody>\${toolRows}</tbody></table>
        \`;
      } catch (e) {
        out.innerHTML = \`<div class="score-box"><span class="err-txt">MCP probe failed: \${esc(e.message)}</span></div>\`;
      } finally {
        btn.disabled = false;
      }
    }

    renderFeatured();
  </script>
</body>
</html>`;
}
