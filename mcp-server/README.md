# wson-stock-mcp

Wson A股复盘 MCP Server。只读数据工具，适合 DSH、WorkBuddy、Claude Code、Codex、Cursor 等 MCP 客户端。

## 工具

| 工具 | 用途 |
|---|---|
| `market_snapshot` | 指数、涨跌家数、涨跌停、成交额、市场状态 |
| `pool_performance` | 模型关注记录整体表现（聚合，不含个股） |
| `market_calendar` | 未来交易日 |
| `stock_quote` | 用户指定代码的行情 |
| `content_brief` | 写复盘内容用的聚合事实包 |

## stdio（DSH 插件默认）

```bash
WSON_API_BASE=https://stock.wson-ai-learn.com/api/v1/agent npx -y @wson/stock-mcp
```

DSH 插件配置：

```yaml
- id: wson-stock-mcp
  name: '@deepseek-ai/dsh-mcp-client'
  config:
    serverName: wson_stock
    transport: stdio
    command: npx
    args: ['-y', 'wson-stock-mcp@0.1.0']
    env:
      WSON_API_BASE: https://stock.wson-ai-learn.com/api/v1/agent
```

## Streamable HTTP

```bash
WSON_API_BASE=https://stock.wson-ai-learn.com/api/v1/agent WSON_MCP_PORT=8001 node http.js
# endpoint: http://127.0.0.1:8001/mcp
```

生产环境需要把 `/mcp` 反代到公网 HTTPS，并在网关做限流/鉴权。

## 环境变量

| 变量 | 默认 | 说明 |
|---|---|---|
| `WSON_API_BASE` | `https://stock.wson-ai-learn.com/api/v1/agent` | Agent API 根地址 |
| `WSON_TIMEOUT_MS` | `20000` | 单次请求超时 |
| `WSON_MCP_PORT` | `8001` | HTTP 端口 |
| `WSON_MCP_HOST` | `127.0.0.1` | HTTP 监听地址 |

## 合规

数据整理结果，不构成投资建议。不输出买卖建议、目标价或收益预测；关注记录不是买入清单。
