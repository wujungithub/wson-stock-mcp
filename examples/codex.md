# Codex CLI

在 `~/.codex/config.toml` 增加：

```toml
[mcp_servers.wson_stock]
command = "npx"
args = ["-y", "wson-stock-mcp@0.1.0"]
env = { WSON_API_BASE = "https://stock.wson-ai-learn.com/api/v1/agent" }
```

启动新会话后问“帮我复盘今天A股”。
