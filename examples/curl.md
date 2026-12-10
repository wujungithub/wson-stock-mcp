# 直接调用 Agent API

```bash
curl "https://stock.wson-ai-learn.com/api/v1/agent/snapshot"
curl "https://stock.wson-ai-learn.com/api/v1/agent/performance"
curl "https://stock.wson-ai-learn.com/api/v1/agent/calendar?days=10"
curl "https://stock.wson-ai-learn.com/api/v1/agent/quote?codes=000001,600519"
curl "https://stock.wson-ai-learn.com/api/v1/agent/brief"
```

返回 `data + meta`，`meta` 包含数据日期、`stale_days`、缺失项和免责声明。
