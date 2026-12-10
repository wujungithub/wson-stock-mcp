# Contributing

## Scope

- MCP client, DSH plugin, and client-side docs.
- No server-side code, data scraping, trading execution, or buy/sell recommendations.

## Checks

```bash
cd mcp-server
npm ci
node --check core.js
node --check server.js
node --check http.js
```

## Rules

- Keep tool outputs compact and source-attributed.
- Do not add individual-stock lists to anonymous tools.
- Do not add promises of returns or "buy/sell" language.
- Update `docs/API.md` when a tool changes.

By contributing, you agree your contribution is licensed under MIT.
