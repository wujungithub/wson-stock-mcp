# Cursor

在项目根目录创建 `.cursor/mcp.json`：

```json
{
  "mcpServers": {
    "wson_stock": {
      "command": "npx",
      "args": ["-y", "wson-stock-mcp@0.1.0"],
      "env": {
        "WSON_API_BASE": "https://stock.wson-ai-learn.com/api/v1/agent"
      }
    }
  }
}
```

重启 Cursor 后，在对话里说“用 wson_stock 帮我复盘今天A股”。
