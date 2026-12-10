# 发布说明

## 0. 发布状态

- 生产接口 `https://stock.wson-ai-learn.com/api/v1/agent/*`：2026-12-10 上线，5 个工具联调通过。
- npm：`wson-stock-mcp@0.1.0`、`wson-dsh-stock-mcp@0.1.0` 已于 2026-12-10 发布。
- DSH 插件：已从 npm 包安装并启用，5 个 `mcp__wson_stock__*` 工具调用成功。

## 1. npm

```bash
cd mcp-server
npm ci
npm publish --access public   # wson-stock-mcp

cd ..
npm publish --access public   # wson-dsh-stock-mcp
```

先确认 npm 包名可用；本仓库使用未加 scope 的名称，避免依赖未持有的 npm org。

## 2. GitHub 仓库要求（DSH 市场）

- 公开仓库；
- 根目录 `package.json` 声明 `dsh.bundle.patch`，且文件真实存在；
- 仓库创建满 1 天、提交数 ≥ 10；
- 真实可用代码，描述与代码一致；
- 打上 `dsh-plugin` topic；
- 有 README、LICENSE、图标、详情页。

## 3. dsh-market 收录

`dsh-market.com` 的插件列表来自 `awesome-dsh-plugin` 仓库的 `plugins.json`。
收录方式：向 `awesome-dsh-plugin` 提 PR，新增：

`data/plugins/wujungithub__wson-stock-mcp.yml`

```yaml
url: https://github.com/wujungithub/wson-stock-mcp
```

PR 合并后约 1 天出现在市场。

## 4. 自己的索引（可选）

```json
{
  "format": 1,
  "title": { "en": "Wson A-share", "zh": "Wson A股复盘" },
  "plugins": [
    {
      "name": "wson-dsh-stock-mcp",
      "title": { "en": "Wson A-share review data", "zh": "Wson A股复盘数据" },
      "description": {
        "en": "Market snapshot, watch-record performance, calendar, quotes, content brief.",
        "zh": "市场快照、关注记录表现、交易日历、指定代码行情、复盘内容事实包。"
      },
      "icon": "icons/wson.svg",
      "author": "Wson",
      "homepage": "https://stock.wson-ai-learn.com",
      "repository": { "url": "https://github.com/wujungithub/wson-stock-mcp" },
      "versions": [
        { "version": "0.1.0", "published": 1765300000, "source": { "type": "npm" } }
      ]
    }
  ]
}
```

索引需要 2xx、无重定向、UTF-8 JSON；图标相对索引 URL 解析。

## 5. 发布前检查

- `cordis.patch.yml` 指向 npm 包与生产 API；
- 不包含本地绝对路径、`.env`、密钥；
- `npm pack --dry-run` 检查文件清单；
- 在干净目录安装一次，确认工具能调用。
