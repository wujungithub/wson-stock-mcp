#!/usr/bin/env node
/** Wson A股复盘 MCP Server (Streamable HTTP, stateless) */
import express from "express";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { createServer } from "./core.js";

const PORT = Number(process.env.WSON_MCP_PORT || 8001);
const HOST = process.env.WSON_MCP_HOST || "127.0.0.1";

const app = express();
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "wson-stock-mcp", version: "0.1.0" });
});

app.post("/mcp", async (req, res) => {
  const server = createServer();
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  res.on("close", () => {
    transport.close().catch(() => {});
    server.close().catch(() => {});
  });
  try {
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (err) {
    console.error("[wson-stock-mcp] http error:", err);
    if (!res.headersSent) res.status(500).json({ error: "internal_error" });
  }
});

app.get("/mcp", (_req, res) => {
  res.status(405).json({ error: "method_not_allowed", hint: "Use Streamable HTTP POST /mcp" });
});

app.delete("/mcp", (_req, res) => {
  res.status(405).json({ error: "method_not_allowed", hint: "Stateless server has no session to delete" });
});

app.listen(PORT, HOST, () => {
  console.log(`[wson-stock-mcp] listening on http://${HOST}:${PORT}/mcp`);
});
