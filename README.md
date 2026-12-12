# Wson A股复盘 MCP

A股盘后数据 MCP Server + DSH 插件。只读数据工具，适合 DSH、WorkBuddy、Claude Code、Codex、Cursor 等 MCP 客户端。

> 数据整理结果，仅供研究参考，不构成投资建议。不输出买卖建议、目标价或收益预测；关注记录不是买入清单。

数据面板：https://stock.wson-ai-learn.com/agent

## 发布状态

- 生产接口 `/api/v1/agent/*`：2026-12-10 上线，5 个工具联调通过
- npm：[`wson-stock-mcp@0.1.0`](https://www.npmjs.com/package/wson-stock-mcp) / [`wson-dsh-stock-mcp@0.1.0`](https://www.npmjs.com/package/wson-dsh-stock-mcp) 已发布
- DSH 插件：已从 npm 包安装并启用，`mcp__wson_stock__market_snapshot` 等 5 个工具调用成功

## 工具

| 工具 | 用途 |
|---|---|
| `market_snapshot` | 指数、涨跌家数、涨跌停、成交额、市场状态 |
| `pool_performance` | 模型关注记录整体表现（聚合，不含个股） |
| `market_calendar` | 未来交易日 |
| `stock_quote` | 用户指定代码的行情 |
| `content_brief` | 写复盘内容用的聚合事实包 |

## 安装

### DSH

```bash
dsh plugin --profile <profile> add "npm:wson-dsh-stock-mcp@0.1.0"
```

或在 DSH 的 **Plugins → Add plugin** 选择本仓库目录。

### Claude Code

```bash
claude mcp add --transport stdio wson_stock -- npx -y wson-stock-mcp@0.1.0
```

### WorkBuddy

WorkBuddy 使用标准 MCP 配置，有两种装法。

**方式 A：自动写入（推荐）**

在本仓库根目录执行：

```bash
node scripts/install-workbuddy.mjs
```

脚本会合并写入 `~/.workbuddy/mcp.json`，备份原文件，可重复执行。
卸载用 `--uninstall`，只预览不写入用 `--dry-run`。

**方式 B：界面添加**

WorkBuddy →「MCP 服务管理」→ 右上「+ 添加 MCP」：

```
名称：wson-stock
命令：npx
参数：-y wson-stock-mcp@0.1.0
```

保存后重启 WorkBuddy，在 MCP 列表看到 `wson-stock` 为绿色、5 个工具已启用即成功。

**方式 C：手动改配置文件**

把 `wson-stock` 这一条合并进 `~/.workbuddy/mcp.json` 现有的 `mcpServers`：

```json
{
  "mcpServers": {
    "wson-stock": {
      "command": "npx",
      "args": ["-y", "wson-stock-mcp@0.1.0"],
      "env": { "WSON_API_BASE": "https://stock.wson-ai-learn.com/api/v1/agent" }
    }
  }
}
```

装好后对 WorkBuddy 说「用 wson-stock 查一下今天的大盘情况」即可验证。

> WorkBuddy 官方连接器市场上架需要企业认证，本插件不在该市场内，所以走上面三种手动接入方式，全程无需注册与认证。

### Cursor / Codex

见 `examples/`。所有客户端都通过 stdio 启动 `wson-stock-mcp`，默认请求生产 API：

`https://stock.wson-ai-learn.com/api/v1/agent`

## 本地开发

```bash
cd mcp-server
npm ci
WSON_API_BASE=http://127.0.0.1:8000/api/v1/agent node server.js
```

HTTP 模式：

```bash
WSON_API_BASE=http://127.0.0.1:8000/api/v1/agent WSON_MCP_PORT=8001 node http.js
# POST http://127.0.0.1:8001/mcp
```

## 环境变量

| 变量 | 默认 | 说明 |
|---|---|---|
| `WSON_API_BASE` | `https://stock.wson-ai-learn.com/api/v1/agent` | Agent API 根地址 |
| `WSON_TIMEOUT_MS` | `20000` | 单次请求超时 |
| `WSON_MCP_PORT` | `8001` | HTTP 端口 |
| `WSON_MCP_HOST` | `127.0.0.1` | HTTP 监听地址 |

## 仓库结构

```
.
├── package.json          # DSH 插件包 wson-dsh-stock-mcp
├── cordis.patch.yml      # 生产 DSH 配置
├── locale/               # 中英文展示元数据
├── docs/DETAIL.md        # DSH 插件详情页
├── mcp-server/           # MCP Server 包 wson-stock-mcp
├── examples/             # 各客户端配置
└── docs/API.md           # Agent API 契约
```

## 服务端

MCP Server 调用 Wson 的公开只读 API。服务端代码与数据不在本仓库；本仓库只包含客户端与插件。

## 安全

- 公共工具不需要登录，不采集额外个人信息；
- 请求只发往 `stock.wson-ai-learn.com`（可用 `WSON_API_BASE` 覆盖）；
- 漏洞报告见 `SECURITY.md`。

## 许可

MIT（客户端与插件）。Wson 名称、图标与数据服务归 Wson 所有。
