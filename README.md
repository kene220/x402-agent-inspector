# x402 & Remote MCP Agent API Inspector

Free, open-source developer debugger and readiness auditor for **x402 v2** pay-per-request APIs and **Remote Streamable HTTP MCP** servers — hosted globally on Cloudflare Workers.

- **Live App**: https://x402-agent-inspector.xtladf8.workers.dev

## Features

- **Live HTTP 402 Decoder**: Inspect any GET/POST x402 endpoint, decode Base64 `PAYMENT-REQUIRED` headers, verify multi-chain networks (Circle Gateway Gasless Nanopayments vs on-chain USDC), check `payTo` addresses, and validate embedded Bazaar JSON schemas.
- **Agent-Readiness Audit (0–100)**: Automatically probes `/openapi.json` (OpenAPI 3.1 + `x-guidance` + `contact` + `externalDocs`), `/.well-known/x402`, `/.well-known/x402.json`, `/.well-known/agent-card.json`, `/llms.txt`, `/mcp`, and `/favicon.ico`.
- **Live Remote MCP Inspector**: Connects to any Streamable HTTP `/mcp` server (`initialize` + `tools/list`) to inspect tool schemas and generate 1-click Claude Desktop / Cursor configs.
- **SSRF-Protected Backend**: Strictly blocks private IPs, loopback, link-local metadata endpoints, and non-HTTP(S) schemes.

## License

MIT
