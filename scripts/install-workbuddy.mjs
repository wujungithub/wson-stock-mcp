#!/usr/bin/env node
/**
 * 把 wson-stock 写入 WorkBuddy 的 MCP 配置。
 *
 * 目标文件：~/.workbuddy/mcp.json（WorkBuddy 桌面端读取的标准位置）
 * 行为：合并而非覆盖；写入前备份原文件；重复执行幂等。
 *
 * 用法：
 *   node scripts/install-workbuddy.mjs              # 安装
 *   node scripts/install-workbuddy.mjs --uninstall  # 卸载
 *   node scripts/install-workbuddy.mjs --dry-run    # 只打印，不写文件
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ENTRY_NAME = 'wson-stock';
const PACKAGE = 'wson-stock-mcp@0.1.0';
const API_BASE = 'https://stock.wson-ai-learn.com/api/v1/agent';

const cfgPath = path.join(os.homedir(), '.workbuddy', 'mcp.json');
const dir = path.dirname(cfgPath);
const uninstall = process.argv.includes('--uninstall');
const dryRun = process.argv.includes('--dry-run');

function readConfig() {
  if (!fs.existsSync(cfgPath)) return { mcpServers: {} };
  const raw = fs.readFileSync(cfgPath, 'utf8').trim();
  if (!raw) return { mcpServers: {} };
  try {
    const parsed = JSON.parse(raw);
    parsed.mcpServers ??= {};
    return parsed;
  } catch (err) {
    console.error(`✗ ${cfgPath} 不是合法 JSON，已停止。`);
    console.error(`  错误：${err.message}`);
    console.error('  请手动修复或删除该文件后重试。');
    process.exit(1);
  }
}

function backup() {
  if (!fs.existsSync(cfgPath)) return null;
  const p = `${cfgPath}.backup-${Date.now()}`;
  fs.copyFileSync(cfgPath, p);
  return p;
}

const cfg = readConfig();

if (uninstall) {
  if (!cfg.mcpServers[ENTRY_NAME]) {
    console.log(`未找到 ${ENTRY_NAME}，无需卸载。`);
    process.exit(0);
  }
  const b = backup();
  delete cfg.mcpServers[ENTRY_NAME];
  if (!dryRun) fs.writeFileSync(cfgPath, JSON.stringify(cfg, null, 2) + '\n');
  console.log(`✓ 已移除 ${ENTRY_NAME}${dryRun ? '（dry-run，未写文件）' : ''}`);
  if (b) console.log(`  备份：${b}`);
  console.log('  请重启 WorkBuddy');
  process.exit(0);
}

const b = backup();
cfg.mcpServers[ENTRY_NAME] = {
  command: 'npx',
  args: ['-y', PACKAGE],
  env: { WSON_API_BASE: API_BASE },
};

const json = JSON.stringify(cfg, null, 2) + '\n';
if (!dryRun) {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(cfgPath, json);
}

console.log(`✓ ${dryRun ? '将写入' : '已写入'} ${cfgPath}`);
if (b) console.log(`  原配置备份：${b}`);
console.log('');
console.log(json);
console.log('下一步：');
console.log('  1. 重启 WorkBuddy');
console.log('  2. 打开「MCP 服务管理」，确认 wson-stock 为绿色、5 个工具已启用');
console.log('  3. 对 WorkBuddy 说：用 wson-stock 查一下今天的大盘情况');