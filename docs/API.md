# Agent API 契约

Base URL：`https://stock.wson-ai-learn.com/api/v1/agent`

| 方法 | 路径 | 参数 | 说明 |
|---|---|---|---|
| GET | `/snapshot` | `date_str?` | 指数、涨跌家数、涨跌停、成交额、市场状态 |
| GET | `/performance` | `date_str?` | 模型关注记录聚合表现 |
| GET | `/calendar` | `days?` | 未来交易日，1-30 |
| GET | `/quote` | `codes` | 6 位代码，逗号分隔，最多 50 |
| GET | `/brief` | `date_str?` | 复盘内容事实包 |

返回信封：

```json
{
  "data": {},
  "meta": {
    "source": "腾讯财经 / 东方财富 / AKShare（公开市场数据）",
    "data_date": "2026-12-09",
    "collected_at": "2026-12-09T17:30:00",
    "stale_days": 0,
    "is_stale": false,
    "missing": [],
    "disclaimer": "数据整理结果，仅供研究参考，不构成投资建议。",
    "site": "https://stock.wson-ai-learn.com"
  }
}
```

- 数据缺失时返回 `null` 与 `missing`，不做估算；
- 聚合接口不返回个股清单；`quote` 只查询用户传入的代码；
- 按 IP 限流 120 次/分钟。

## 工具映射

| MCP 工具 | API |
|---|---|
| `market_snapshot` | `/snapshot` |
| `pool_performance` | `/performance` |
| `market_calendar` | `/calendar` |
| `stock_quote` | `/quote` |
| `content_brief` | `/brief` |
