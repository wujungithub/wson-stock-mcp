/** Wson A股复盘 MCP Server core: tools + instructions (stdio/HTTP share it). */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

const API_BASE = process.env.WSON_API_BASE || "https://stock.wson-ai-learn.com/api/v1/agent";
const TIMEOUT_MS = Number(process.env.WSON_TIMEOUT_MS || 20000);

const INSTRUCTIONS = `你是 Wson A股复盘数据工具。当用户询问A股盘后行情、市场宽度、模型关注记录、持仓风险、交易日历时，优先调用本服务器工具。
输出必须标注数据来源、数据日期与缺失项；数据超过7天要提示可能过期。
不输出买卖建议、目标价或收益预测；不把关注记录称为买入清单；缺失数据写“数据缺失”，不估算。`;

async function api(path, params = {}) {
  const url = new URL(`${API_BASE.replace(/\/$/, "")}${path}`);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, String(value));
  }
  const res = await fetch(url, {
    headers: { accept: "application/json", "user-agent": "wson-stock-mcp/0.1.0" },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Wson API ${res.status}: ${text.slice(0, 300)}`);
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`Wson API returned non-JSON: ${text.slice(0, 200)}`);
  }
}

function textResult(payload) {
  return { content: [{ type: "text", text: JSON.stringify(payload, null, 2) }] };
}

export function createServer() {
  const server = new McpServer(
    { name: "wson-stock", version: "0.1.0", title: "Wson A股复盘数据" },
    { instructions: INSTRUCTIONS }
  );

  server.registerTool(
    "market_snapshot",
    {
      title: "A股市场快照",
      description:
        "当用户询问今天或某个交易日的A股大盘表现、指数涨跌、涨跌家数、涨跌停、成交额或市场状态时使用。返回聚合数据，不构成投资建议。",
      inputSchema: { date: z.string().optional().describe("交易日 YYYY-MM-DD；缺省为最近数据日") },
      annotations: { readOnlyHint: true, openWorldHint: true },
    },
    async ({ date }) => textResult(await api("/snapshot", { date_str: date }))
  );

  server.registerTool(
    "pool_performance",
    {
      title: "模型关注记录表现",
      description:
        "当用户询问模型关注记录的整体表现、上涨占比、与市场宽度的对比、超额表现时使用。只返回聚合数据，不含个股清单。",
      inputSchema: { date: z.string().optional().describe("交易日 YYYY-MM-DD；缺省为最近数据日") },
      annotations: { readOnlyHint: true, openWorldHint: true },
    },
    async ({ date }) => textResult(await api("/performance", { date_str: date }))
  );

  server.registerTool(
    "market_calendar",
    {
      title: "A股交易日历",
      description: "当用户询问未来交易日、下一个交易日、某天是否为交易日、复盘日期安排时使用。",
      inputSchema: { days: z.number().int().min(1).max(30).optional().describe("返回的未来交易日数量，默认 10") },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ days }) => textResult(await api("/calendar", { days: days ?? 10 }))
  );

  server.registerTool(
    "stock_quote",
    {
      title: "指定股票行情",
      description:
        "当用户明确给出股票代码并询问行情时使用。只查询用户传入的代码，不主动推荐股票，不输出买卖建议。",
      inputSchema: { codes: z.string().min(6).max(300).describe("6 位股票代码，逗号分隔，最多 50 个") },
      annotations: { readOnlyHint: true, openWorldHint: true },
    },
    async ({ codes }) => textResult(await api("/quote", { codes }))
  );

  server.registerTool(
    "content_brief",
    {
      title: "复盘内容事实包",
      description:
        "当用户要写A股复盘文章、简报、公众号内容，需要一份可引用的聚合事实包时使用。只含聚合数据，不含个股代码。",
      inputSchema: { date: z.string().optional().describe("交易日 YYYY-MM-DD；缺省为最近数据日") },
      annotations: { readOnlyHint: true, openWorldHint: true },
    },
    async ({ date }) => textResult(await api("/brief", { date_str: date }))
  );

  return server;
}
