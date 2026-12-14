import { Hono } from "hono";
import { cors } from "hono/cors";
import { FEATURED_SERVICES, renderInspectorHtml } from "./ui.ts";

interface FetcherLike {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

interface Bindings {
  PUBLIC_URL?: string;
  SVC_EASTASIA?: FetcherLike;
  SVC_DEVSCOUT?: FetcherLike;
  SVC_MACROFIN?: FetcherLike;
  SVC_GEOLOGISTICS?: FetcherLike;
}

function resolveServiceBinding(env: Bindings | undefined, hostname: string): FetcherLike | null {
  if (!env) return null;
  switch (hostname.toLowerCase()) {
    case "x402-eastasia-pulse.xtladf8.workers.dev":
      return env.SVC_EASTASIA ?? null;
    case "x402-devscout-intel.xtladf8.workers.dev":
      return env.SVC_DEVSCOUT ?? null;
    case "x402-macrofin-intel.xtladf8.workers.dev":
      return env.SVC_MACROFIN ?? null;
    case "x402-geologistics-intel.xtladf8.workers.dev":
      return env.SVC_GEOLOGISTICS ?? null;
    default:
      return null;
  }
}

async function smartFetch(env: Bindings | undefined, url: string, init?: RequestInit): Promise<Response> {
  const parsed = new URL(url);
  const binding = resolveServiceBinding(env, parsed.hostname);
  if (binding) {
    return binding.fetch(new Request(url, init));
  }
  return fetch(url, init);
}

const app = new Hono<{ Bindings: Bindings }>();

app.use(
  "*",
  cors({
    origin: "*",
    allowMethods: ["GET", "POST", "OPTIONS"],
    allowHeaders: ["Content-Type"],
  })
);

function isBlockedHost(hostname: string): boolean {
  const h = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    h === "localhost" ||
    h === "0.0.0.0" ||
    h === "::1" ||
    h === "::" ||
    h.endsWith(".localhost") ||
    h.endsWith(".local") ||
    h.endsWith(".internal") ||
    h.endsWith(".arpa") ||
    h === "metadata.google.internal"
  ) {
    return true;
  }
  const m = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (m) {
    const [a, b] = [Number(m[1]), Number(m[2])];
    if (a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127) || a >= 224) {
      return true;
    }
  }
  if (h.includes(":") && (h.startsWith("fc") || h.startsWith("fd") || h.startsWith("fe80") || h.startsWith("::ffff:127.") || h.startsWith("::ffff:10.") || h.startsWith("::ffff:169.254."))) {
    return true;
  }
  return false;
}

function validatePublicUrl(raw: string): URL {
  if (!raw || typeof raw !== "string") throw new Error("Missing required field 'url'");
  let parsed: URL;
  try {
    parsed = new URL(raw.trim());
  } catch {
    throw new Error("Invalid URL format");
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Only http and https URLs are permitted");
  }
  if (isBlockedHost(parsed.hostname)) {
    throw new Error("Private, loopback, or metadata hosts are blocked");
  }
  return parsed;
}

function decodeBase64Json(b64: string): Record<string, unknown> | null {
  try {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return JSON.parse(new TextDecoder("utf-8").decode(bytes)) as Record<string, unknown>;
  } catch {
    return null;
  }
}

async function probeOk(env: Bindings | undefined, url: string): Promise<boolean> {
  try {
    const r = await smartFetch(env, url, { method: "GET", signal: AbortSignal.timeout(5000) });
    return r.ok;
  } catch {
    return false;
  }
}

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#6366f1"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#g)"/><text x="32" y="40" text-anchor="middle" fill="#fff" font-family="system-ui,sans-serif" font-weight="800" font-size="24">402</text></svg>`;

app.get("/favicon.ico", (c) => c.body(FAVICON_SVG, 200, { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" }));
app.get("/health", (c) => c.json({ status: "ok", app: "x402-agent-inspector", featuredServices: FEATURED_SERVICES.length, timestamp: new Date().toISOString() }));

app.get("/robots.txt", (c) => {
  const base = (c.env?.PUBLIC_URL || new URL(c.req.url).origin).replace(/\/+$/, "");
  return c.text(`User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
});

app.get("/sitemap.xml", (c) => {
  const base = (c.env?.PUBLIC_URL || new URL(c.req.url).origin).replace(/\/+$/, "");
  return c.body(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${base}/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url></urlset>`,
    200,
    { "Content-Type": "application/xml; charset=utf-8" }
  );
});

app.get("/llms.txt", (c) => {
  const base = (c.env?.PUBLIC_URL || new URL(c.req.url).origin).replace(/\/+$/, "");
  const lines = [
    "# x402 & Remote MCP Agent API Inspector",
    "",
    `> Free live HTTP 402 header decoder, Circle Gateway Nanopayments verifier, Bazaar schema validator & Remote Streamable HTTP MCP tester at ${base}.`,
    "",
    "## Featured 100/100 Verified x402 + MCP APIs",
    ...FEATURED_SERVICES.map((s) => `- ${s.name} (${s.priceRange} USDC): ${s.baseUrl} | Remote MCP: ${s.mcpUrl}`),
  ];
  return c.text(lines.join("\n"));
});

app.get("/", (c) => {
  const base = (c.env?.PUBLIC_URL || new URL(c.req.url).origin).replace(/\/+$/, "");
  return c.html(renderInspectorHtml(base));
});

app.post("/api/inspect", async (c) => {
  let payload: { url?: string; method?: string; body?: string };
  try {
    payload = (await c.req.json()) as typeof payload;
  } catch {
    return c.json({ error: "Invalid JSON body" }, 400);
  }

  let parsed: URL;
  try {
    parsed = validatePublicUrl(payload?.url ?? "");
  } catch (err) {
    return c.json({ error: err instanceof Error ? err.message : "Invalid URL" }, 400);
  }

  const method = payload?.method === "POST" ? "POST" : "GET";
  const init: RequestInit = {
    method,
    headers: { Accept: "application/json", "User-Agent": "x402-Agent-Inspector/1.0" },
    signal: AbortSignal.timeout(10000),
  };
  if (method === "POST") {
    (init.headers as Record<string, string>)["Content-Type"] = "application/json";
    init.body = payload.body && payload.body.trim().length > 0 ? payload.body : "{}";
  }

  const origin = parsed.origin;
  const started = Date.now();
  let endpointRes: Response;
  try {
    endpointRes = await smartFetch(c.env, parsed.toString(), init);
  } catch (err) {
    return c.json({ error: `Failed to reach target URL: ${err instanceof Error ? err.message : String(err)}` }, 502);
  }
  const latencyMs = Date.now() - started;

  const [openapiRes, hasWellKnownX402, hasWellKnownX402Json, hasAgentCard, hasLlmsTxt, hasRemoteMcp, hasFavicon] =
    await Promise.all([
      smartFetch(c.env, `${origin}/openapi.json`, { signal: AbortSignal.timeout(5000) })
        .then(async (r) => (r.ok ? ((await r.json()) as Record<string, any>) : null))
        .catch(() => null),
      probeOk(c.env, `${origin}/.well-known/x402`),
      probeOk(c.env, `${origin}/.well-known/x402.json`),
      probeOk(c.env, `${origin}/.well-known/agent-card.json`),
      probeOk(c.env, `${origin}/llms.txt`),
      probeOk(c.env, `${origin}/mcp`),
      probeOk(c.env, `${origin}/favicon.ico`),
    ]);

  const rawHeader = endpointRes.headers.get("PAYMENT-REQUIRED") || endpointRes.headers.get("X-PAYMENT-REQUIRED") || "";
  const decoded = rawHeader ? decodeBase64Json(rawHeader) : null;
  const rawAccepts = Array.isArray(decoded?.accepts) ? (decoded!.accepts as Array<Record<string, any>>) : [];

  const accepts = rawAccepts.map((a) => {
    const rawAmt = Number(a.amount ?? a.maxAmountRequired ?? 0);
    const usd = Number.isFinite(rawAmt) && rawAmt > 0 ? `$${(rawAmt / 1_000_000).toFixed(6).replace(/0+$/, "").replace(/\.$/, "")}` : "N/A";
    return {
      network: String(a.network ?? ""),
      priceUsd: usd,
      payTo: String(a.payTo ?? ""),
      isNanopayment: a.extra?.name === "GatewayWalletBatched",
    };
  });

  const nanopayments = accepts.some((a) => a.isNanopayment);
  const multiChain = accepts.length >= 2;
  const schemaIn402 = Boolean((decoded?.extensions as Record<string, unknown> | undefined)?.bazaar);
  const hasOpenApi31 = Boolean(openapiRes && String(openapiRes.openapi || "").startsWith("3.1"));
  const hasGuidance = Boolean(openapiRes?.info?.["x-guidance"]);
  const hasContact = Boolean(openapiRes?.info?.contact?.email);
  const hasExternalDocs = Boolean(openapiRes?.externalDocs?.url);

  let readinessScore = 0;
  if (endpointRes.status === 402 && decoded) readinessScore += 30;
  if (accepts.length > 0) readinessScore += 10;
  if (multiChain) readinessScore += 10;
  if (nanopayments) readinessScore += 5;
  if (schemaIn402) readinessScore += 10;
  if (hasOpenApi31) readinessScore += 10;
  if (hasGuidance) readinessScore += 10;
  if (hasContact && hasExternalDocs) readinessScore += 5;
  if (hasWellKnownX402 || hasWellKnownX402Json) readinessScore += 5;
  if (hasLlmsTxt || hasRemoteMcp) readinessScore += 5;

  return c.json({
    url: parsed.toString(),
    method,
    httpStatus: endpointRes.status,
    latencyMs,
    corsAllowOrigin: endpointRes.headers.get("access-control-allow-origin"),
    readinessScore: Math.min(100, readinessScore),
    payment: {
      x402Version: decoded?.x402Version ?? null,
      nanopayments,
      multiChain,
      schemaIn402,
      accepts,
    },
    discovery: {
      "OpenAPI 3.1": hasOpenApi31,
      "info.x-guidance": hasGuidance,
      "info.contact.email": hasContact,
      "externalDocs.url": hasExternalDocs,
      "/.well-known/x402": hasWellKnownX402,
      "/.well-known/x402.json": hasWellKnownX402Json,
      "/.well-known/agent-card.json": hasAgentCard,
      "/llms.txt": hasLlmsTxt,
      "Remote /mcp": hasRemoteMcp,
      "/favicon.ico": hasFavicon,
    },
    rawPaymentHeader: decoded,
  });
});

app.post("/api/inspect-mcp", async (c) => {
  let payload: { url?: string };
  try {
    payload = (await c.req.json()) as { url?: string };
  } catch {
    return c.json({ error: "Invalid JSON body" }, 400);
  }
  let parsed: URL;
  try {
    parsed = validatePublicUrl(payload?.url ?? "");
  } catch (err) {
    return c.json({ error: err instanceof Error ? err.message : "Invalid URL" }, 400);
  }

  const started = Date.now();
  async function rpc(id: number, method: string, params: Record<string, unknown> = {}) {
    const r = await smartFetch(c.env, parsed.toString(), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
      signal: AbortSignal.timeout(10000),
    });
    if (!r.ok) throw new Error(`Target MCP returned HTTP ${r.status}`);
    return (await r.json()) as Record<string, any>;
  }

  try {
    const init = await rpc(1, "initialize", {
      protocolVersion: "2025-03-26",
      capabilities: {},
      clientInfo: { name: "x402-agent-inspector", version: "1.0.0" },
    });
    const list = await rpc(2, "tools/list");
    return c.json({
      url: parsed.toString(),
      latencyMs: Date.now() - started,
      protocolVersion: init.result?.protocolVersion ?? "unknown",
      serverInfo: init.result?.serverInfo ?? {},
      tools: list.result?.tools ?? [],
    });
  } catch (err) {
    return c.json({ error: err instanceof Error ? err.message : String(err) }, 502);
  }
});

export default app;
