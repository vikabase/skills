# VikaBase 技能與外掛

[English](./README.md) | [简体中文](./README.zh-CN.md) | **繁體中文** | [日本語](./README.ja.md)

讓智慧代理連接 [VikaBase](https://vikabase.com)，查詢記錄、提交變更請求或建立工作區應用程式。你可以依任務從 7 個技能中選擇一個或多個，也可以安裝所用用戶端的外掛。

## 安裝

### `skills`（Claude Code、Cursor、Codex 等，持續更新）

```bash
npx skills add vikabase/skills
```

如果只需要操作工作區和建立應用程式，可以直接指定這兩個技能。

```bash
npx skills add vikabase/skills --skill vikabase vikabase-app-creator
```

首次連線請參閱[設定指南](https://vikabase.com/SETUP_SKILL.md)。

### Agent Plugins v1（可攜式外掛套件）

儲存庫根目錄遵循 [Agent Plugins Specification v1.0.0](https://agent-plugins.org/)：
`plugin.json` 是可攜式資訊清單，`skills/` 包含 Agent Skills，`mcp.json` 使用標準格式宣告
託管的 Streamable HTTP MCP 服務。任何支援 Agent Plugins 格式的用戶端都可以安裝或載入
此儲存庫根目錄。

Agent Plugins v1 將 OAuth 與憑證管理交給用戶端。現有 Claude Code 與 Codex 外掛仍保留各自的
瀏覽器 OAuth 行為。相容性對照與驗證方式請參閱
[`docs/agent-plugins.md`](./docs/agent-plugins.md)。

### Claude Code 外掛

```bash
claude plugin marketplace add https://github.com/vikabase/skills.git
claude plugin install vikabase@vikabase
claude mcp login plugin:vikabase:vikabase
```

Claude Code 外掛透過瀏覽器 OAuth 連線到 `https://vikabase.com/api/mcp`，內建伺服器名稱為
`plugin:vikabase:vikabase`。安裝與登入後請開始新的對話。完整流程請參閱
[`docs/claude-code-install.md`](./docs/claude-code-install.md)。

### Codex 外掛

```bash
codex plugin marketplace add vikabase/skills
codex plugin add vikabase@vikabase
codex mcp login vikabase
```

Codex 外掛透過瀏覽器 OAuth 連線至 `https://vikabase.com/api/mcp`，無需手動輸入 API 金鑰。

外掛安裝與 MCP 授權是兩個獨立的狀態。瀏覽器顯示 `Authentication complete` 後，
請先確認已儲存的連線，再開始 VikaBase 任務：

```bash
codex mcp list
```

`vikabase` 所在列的 `Auth` 應顯示為 `OAuth`。如果仍顯示 `Not logged in`，請再次執行
`codex mcp login vikabase`，並在該命令仍在執行時，於新開啟的瀏覽器分頁中完成授權。
登入成功後，請開始新的 Codex 任務，讓該任務載入已驗證的工具目錄。

### WorkBuddy 連接器

[連接器原始碼](./workbuddy/)適用於 WorkBuddy 4.24.0 以上版本。若你的連接器市集已提供 VikaBase，可從市集安裝並在瀏覽器中授權。WorkBuddy 在雲端管理 OAuth 權杖。上架需另行審核。

### 豆包工作原生外掛

[`doubao/`](./doubao/) 將 VikaBase MCP 連線與共用的 `vikabase` Skill 打包在一起，使用標準 MCP OAuth。
透過目前豆包工作帳號可用的外掛入口安裝後，再完成瀏覽器授權。安裝與授權是兩個步驟。
[打包與自測指南](./doubao/README.md)說明 ZIP 結構及驗收方法；套件結構已檢查，用戶端安裝與平台審核需要另外驗收。

### 更多用戶端與整合

請在對應目錄中查看設定方式和更新說明。OAuth 驗證和市集上架需分別完成。

| 平台 | 安裝套件與設定說明 |
| --- | --- |
| Gemini CLI | [gemini/](./gemini/) · 擴充套件 |
| Antigravity CLI | [antigravity/](./antigravity/) · 原生資訊清單和 MCP 設定 |
| Cursor | [cursor/](./cursor/) · Agent Plugin |
| Grok Build | [grok/](./grok/) · 原生外掛 |
| Kimi Code / Work | [kimi/](./kimi/) · 匯入前檢查 Work 帳號權限 |
| Kiro | [kiro/](./kiro/) · Agent Plugins |
| Copilot CLI | [copilot/](./copilot/) · 內建外掛市集 |
| Perplexity Computer | [perplexity/](./perplexity/) · 透過 ZIP 或 GitHub 匯入 |
| MiniMax Code | [minimax/](./minimax/) · CLI 技能。MCP 需要另行設定 |
| Base44 | [base44/](./base44/) · 專案整合套件，含 OpenAPI 和同步函式 |
| DeepSeek Harness | [dsh-plugin/](./dsh-plugin/) · 外掛套件 |
| OpenClaw | [openclaw/](./openclaw/) · 外掛資訊清單及入口 |
| 其他整合 | [Junie](./junie/) · [Pi](./pi/) · [Paseo](./paseo/) · [Hermes](./hermes/) |
| 目錄草案 | [OpenHands](./openhands/) · [Agent Zero](./agent-zero/) |

### MCP（任何支援 MCP 的智慧代理）

將 Streamable HTTP 端點設為 `https://vikabase.com/api/mcp`，透過瀏覽器完成 OAuth 授權。自動化作業可從環境變數讀取金鑰，設定請求標頭 `Authorization: Bearer $VIKABASE_API_KEY`。

如果未安裝外掛，也可以直接在 Codex 中新增 MCP 服務。

```bash
codex mcp add vikabase --url https://vikabase.com/api/mcp
codex mcp login vikabase
```

以下四份設定都指向同一個雲端位址。

[Agent Plugins v1](./mcp.json) · [MCP](./.mcp.json) · [Claude Code](./claude/.mcp.json) · [Codex](./plugins/vikabase/.mcp.json)

通用技能 `vikabase` 包含 CLI 和 curl 用法。`vikabase-cli` 預設將憑證保存在 `~/.vikabase-cli/.env`。Claude Code 和 Codex 外掛各自透過 OAuth 建立 MCP 連線。

## 技能

| 技能 | 功能 |
| --- | --- |
| [`vikabase`](./skills/vikabase/SKILL.md) | 透過 HTTP 操作 VikaBase 工作區：列出 Base 和記錄、提出 ChangeRequest，並合併已核准的變更。完整的 CLI / API / MCP 參考。 |
| [`vikabase-ops`](./skills/vikabase-ops/SKILL.md) | 日常營運工作區——建前查重、先看 schema 再寫、附件掛載並做到全文可檢索、稽核與清理——堅持先讀後寫，並核對實際寫入結果。 |
| [`vikabase-app-creator`](./skills/vikabase-app-creator/SKILL.md) | 將產品構想轉換為完整的 VikaBase 工作區應用程式，使用原生資源、受限資料存取和可審核的 AirApp。 |
| [`vikabase-template-creator`](./skills/vikabase-template-creator/SKILL.md) | 將工作區應用程式整理成可重複使用的範本，並在提交前檢查內容。 |
| [`vikabase-app-package-creator`](./skills/vikabase-app-package-creator/SKILL.md) | `vikabase-app-creator` 的別名，用於把現有 AirApp 打包成可安裝的套件。 |
| [`vikabase-package-creator`](./skills/vikabase-package-creator/SKILL.md) | `vikabase-app-creator` 的別名，用於編寫 VikaBase 套件（資訊清單、內容、版本管理）。 |
| [`vikabase-skill-creator`](./skills/vikabase-skill-creator/SKILL.md) | `vikabase-app-creator` 的別名，用於建立 VikaBase Skill 並打包供安裝。 |

> **範本說明**　儲存庫已包含範本建立技能。可安裝的範本目錄及封面產生工具尚未公開。

## 儲存庫結構

這個儲存庫支援上述所有安裝方式：

```
plugin.json                           Agent Plugins v1 可攜式資訊清單
mcp.json                              Agent Plugins v1 託管 MCP 設定
skills/vikabase/SKILL.md              供本機及一般智慧代理使用的標準技能
skills/vikabase-ops/SKILL.md          日常工作區維護
skills/vikabase-app-creator/SKILL.md  VikaBase 工作區和 AirApp 建立指南
skills/vikabase-template-creator/     範本建立與檢查
.claude-plugin/marketplace.json       Claude Code 市集清單
claude/.claude-plugin/plugin.json     Claude Code 外掛清單
claude/.mcp.json                      Claude Code 的託管 OAuth MCP 設定
claude/skills/vikabase/SKILL.md       Claude 專用 MCP 優先連線指南
claude/skills/vikabase-app-creator/   指向共用應用建立技能的符號連結
.agents/plugins/marketplace.json      Codex 市集清單
plugins/vikabase/.codex-plugin/plugin.json   Codex 外掛資訊清單
plugins/vikabase/.mcp.json                   Codex 的託管 OAuth MCP 設定
plugins/vikabase/skills/vikabase/SKILL.md    Codex 要求技能必須位於外掛目錄內
                                             （精選設定檔的 MCP 優先指南）
plugins/vikabase/skills/vikabase-app-creator/SKILL.md
                                             與 VikaBase 相依技能一起封裝的應用程式建立器
plugins/vikabase/assets/                     Codex 隨附的圖示及淺色/深色標誌
workbuddy/                            WorkBuddy 連接器套件（中繼資料 + server-side OAuth 宣告、MCP 設定、產生的 skill）
.mcp.json                             通用用戶端的雲端 MCP 設定
server.json                           MCP Registry 資訊清單 (vikabase.com/api/mcp)
scripts/validate-agent-plugin.mjs     可攜式格式與用戶端外掛相容性驗證
```

> **為什麼需要主機專用技能？** Claude Code 將伺服器命名為 `plugin:vikabase:vikabase`，Codex
> 使用 `vikabase`；兩者都使用託管 OAuth，而不是本機 shell 設定。共用應用建立器會將連線行為
> 委派給對應主機的 MCP 優先技能。

## 驗證發佈中繼資料

維護者需要 Node.js 22 以上版本和 Python 3。驗證會檢查外掛結構和 JSON 重複鍵。使用外掛本身無需安裝 Python。

```bash
node --test scripts/strict-json.test.mjs
node scripts/validate-agent-plugin.mjs
```

## 發佈到 OpenAI Plugin Directory

OpenAI Plugin Directory 和 MCP Registry 是兩個獨立的發佈管道。有關平台提交、網域驗證、
審核人員存取權、測試提示和正式環境冒煙測試，請參閱
[`docs/openai-plugin-submission.md`](./docs/openai-plugin-submission.md)。

## 發佈到官方 MCP Registry

```bash
brew install mcp-publisher
mcp-publisher login dns --domain vikabase.com --private-key "$MCP_PRIVATE_KEY"
mcp-publisher publish
```

只有在發佈 MCP Registry 更新時才遞增 `server.json` 中的 `version`。發佈 GitHub 市集版本時，
請另外遞增 Codex 外掛資訊清單中的版本號。

## 隱私權與支援

雲端 MCP 服務會處理你授權存取的工作區資料。用戶端負責管理 OAuth 憑證。詳情請參閱 [VikaBase 隱私權政策](https://vikabase.com/privacy-policy)。

如遇安裝或連線問題，請[提交 Issue](https://github.com/vikabase/skills/issues)。提交前請移除憑證和工作區中的私人資料。

[MIT License](./LICENSE)
