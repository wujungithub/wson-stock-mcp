#!/usr/bin/env node
/** Wson A股复盘 MCP Server (stdio) */
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer } from "./core.js";

const server = createServer();
const transport = new StdioServerTransport();
await server.connect(transport);

// stdout 只用于 MCP 协议消息，错误写 stderr。
process.on("uncaughtException", (err) => {
  console.error("[wson-stock-mcp] uncaught:", err);
  process.exit(1);
});
process.on("unhandledRejection", (err) => {
  console.error("[wson-stock-mcp] unhandled:", err);
  process.exit(1);
});
