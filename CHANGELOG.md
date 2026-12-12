# Changelog

## 0.1.0 — 2026-12-10

- MCP Server with five read-only tools: `market_snapshot`, `pool_performance`, `market_calendar`, `stock_quote`, `content_brief`.
- stdio and Streamable HTTP entrypoints.
- DSH config-only plugin bundle with Chinese/English metadata, detail page, and icon.
- Client examples for Claude Code, Cursor, Codex, and curl.
- CI syntax checks and npm publish workflow.

## 2026-12-12 WorkBuddy 接入支持
- [新增] scripts/install-workbuddy.mjs — 自动合并写入 ~/.workbuddy/mcp.json，备份原文件，支持 --uninstall / --dry-run
- [修改] README.md — 新增 WorkBuddy 三种安装方式（自动脚本 / 界面添加 / 手动改配置）
- [修改] package.json — 增加 npm run install-workbuddy，scripts 目录纳入发布文件
