# VikaBase 技能与插件

[English](./README.md) | **简体中文** | [繁體中文](./README.zh-TW.md) | [日本語](./README.ja.md)

让智能体连接 [VikaBase](https://vikabase.com)，查询记录、提交变更请求或搭建工作区应用。你可以按任务选择 7 个技能中的一个或多个，也可以安装所用客户端的插件。

## 安装

### `skills`（Claude Code、Cursor、Codex 等，持续更新）

```bash
npx skills add vikabase/skills
```

只需要操作工作区和创建应用时，可以直接指定这两个技能。

```bash
npx skills add vikabase/skills --skill vikabase vikabase-app-creator
```

首次连接请参阅[配置指南](https://vikabase.com/SETUP_SKILL.md)。

### Agent Plugins v1（可移植插件包）

仓库根目录遵循 [Agent Plugins Specification v1.0.0](https://agent-plugins.org/)：
`plugin.json` 是可移植清单，`skills/` 包含 Agent Skills，`mcp.json` 使用标准格式声明
托管的 Streamable HTTP MCP 服务。任何支持 Agent Plugins 格式的客户端都可以安装或加载
此仓库根目录。

Agent Plugins v1 将 OAuth 和凭据管理交给客户端。现有 Claude Code 与 Codex 插件仍保留各自的
浏览器 OAuth 行为。兼容性映射与验证方式请参阅
[`docs/agent-plugins.md`](./docs/agent-plugins.md)。

### Claude Code 插件

```bash
claude plugin marketplace add https://github.com/vikabase/skills.git
claude plugin install vikabase@vikabase
claude mcp login plugin:vikabase:vikabase
```

Claude Code 插件通过浏览器 OAuth 连接 `https://vikabase.com/api/mcp`，内置服务器名称为
`plugin:vikabase:vikabase`。安装和登录后请开始新会话。完整流程请参阅
[`docs/claude-code-install.md`](./docs/claude-code-install.md)。

### Codex 插件

```bash
codex plugin marketplace add vikabase/skills
codex plugin add vikabase@vikabase
codex mcp login vikabase
```

Codex 插件通过浏览器 OAuth 连接 `https://vikabase.com/api/mcp`，无需手动输入 API 密钥。

插件安装与 MCP 授权是两个独立的状态。浏览器显示 `Authentication complete` 后，
请用以下命令检查登录状态。

```bash
codex mcp list
```

`vikabase` 所在行的 `Auth` 应显示为 `OAuth`。如果仍显示 `Not logged in`，请再次运行
`codex mcp login vikabase`，并在该命令仍在运行时，在新打开的浏览器标签页中完成授权。
登录成功后，请开始一个新的 Codex 任务，以便该任务加载已经过身份验证的工具目录。

### WorkBuddy 连接器

[连接器源码](./workbuddy/)适用于 WorkBuddy 4.24.0 及以上版本。若你的连接器市场已提供 VikaBase，可从市场安装并在浏览器中授权。WorkBuddy 在云端管理 OAuth 令牌。上架需另行审核。

### 豆包工作原生插件

[`doubao/`](./doubao/) 将 VikaBase MCP 连接与共享 `vikabase` Skill 打包在一起，使用标准 MCP OAuth。
通过当前豆包工作账号可用的插件入口安装后，再完成浏览器授权。安装与授权是两个步骤。
[打包与自测指南](./doubao/README.md)说明 ZIP 结构和验收方法；包结构已校验，客户端安装与平台审核需要单独验收。

### 更多客户端与集成

请在对应目录中查看接入方式和更新说明。OAuth 验证和市场上架需分别完成。

| 平台 | 安装包与接入说明 |
| --- | --- |
| Gemini CLI | [gemini/](./gemini/) · 扩展包 |
| Antigravity CLI | [antigravity/](./antigravity/) · 原生清单和 MCP 配置 |
| Cursor | [cursor/](./cursor/) · Agent Plugin |
| Grok Build | [grok/](./grok/) · 原生插件 |
| Kimi Code / Work | [kimi/](./kimi/) · 导入前检查 Work 账号权限 |
| Kiro | [kiro/](./kiro/) · Agent Plugins |
| Copilot CLI | [copilot/](./copilot/) · 内置插件市场 |
| Perplexity Computer | [perplexity/](./perplexity/) · 通过 ZIP 或 GitHub 导入 |
| MiniMax Code | [minimax/](./minimax/) · CLI 技能。MCP 需要另行接入 |
| Base44 | [base44/](./base44/) · 项目集成包，含 OpenAPI 和同步函数 |
| DeepSeek Harness | [dsh-plugin/](./dsh-plugin/) · 插件包 |
| OpenClaw | [openclaw/](./openclaw/) · 插件清单及入口 |
| 其他集成 | [Junie](./junie/) · [Pi](./pi/) · [Paseo](./paseo/) · [Hermes](./hermes/) |
| 目录草案 | [OpenHands](./openhands/) · [Agent Zero](./agent-zero/) |

### MCP（任何支持 MCP 的智能体）

将 Streamable HTTP 端点设为 `https://vikabase.com/api/mcp`，通过浏览器完成 OAuth 授权。自动化任务可从环境变量读取密钥，设置请求头 `Authorization: Bearer $VIKABASE_API_KEY`。

如果未安装插件，也可以直接在 Codex 中添加 MCP 服务。

```bash
codex mcp add vikabase --url https://vikabase.com/api/mcp
codex mcp login vikabase
```

以下四份配置都指向同一个云端地址。

[Agent Plugins v1](./mcp.json) · [MCP](./.mcp.json) · [Claude Code](./claude/.mcp.json) · [Codex](./plugins/vikabase/.mcp.json)

通用技能 `vikabase` 包含 CLI 和 curl 用法。`vikabase-cli` 默认将凭证保存在 `~/.vikabase-cli/.env`。Claude Code 和 Codex 插件各自通过 OAuth 建立 MCP 会话。

## 技能

| 技能 | 功能 |
| --- | --- |
| [`vikabase`](./skills/vikabase/SKILL.md) | 通过 HTTP 操作 VikaBase 工作区：列出 Base 和记录、提出 ChangeRequest，并合并已获批准的变更。完整的 CLI / API / MCP 参考。 |
| [`vikabase-ops`](./skills/vikabase-ops/SKILL.md) | 维护工作区。创建前查重、核对表结构、为附件建立全文索引、审计和清理数据。每次写入后核对结果。 |
| [`vikabase-app-creator`](./skills/vikabase-app-creator/SKILL.md) | 将产品构想转化为完整的 VikaBase 工作区应用，使用原生资源、受限数据访问和可审核的 AirApp。 |
| [`vikabase-template-creator`](./skills/vikabase-template-creator/SKILL.md) | 将工作区应用整理成可复用的模板，并在提交前检查内容。 |
| [`vikabase-app-package-creator`](./skills/vikabase-app-package-creator/SKILL.md) | `vikabase-app-creator` 的别名，用于把现有 AirApp 打包成可安装的包。 |
| [`vikabase-package-creator`](./skills/vikabase-package-creator/SKILL.md) | `vikabase-app-creator` 的别名，用于编写 VikaBase 包（清单、内容、版本管理）。 |
| [`vikabase-skill-creator`](./skills/vikabase-skill-creator/SKILL.md) | `vikabase-app-creator` 的别名，用于创建 VikaBase Skill 并打包供安装。 |

> **模板说明**　仓库已包含模板创建技能。可安装的模板目录及封面生成工具尚未公开。

## 仓库结构

下表列出各客户端使用的清单、技能和连接配置。

```
plugin.json                           Agent Plugins v1 可移植清单
mcp.json                              Agent Plugins v1 托管 MCP 配置
skills/vikabase/SKILL.md              面向本地及通用智能体的规范技能
skills/vikabase-ops/SKILL.md          日常工作区维护
skills/vikabase-app-creator/SKILL.md  VikaBase 工作区和 AirApp 创建指南
skills/vikabase-template-creator/     模板创建与检查
.claude-plugin/marketplace.json       Claude Code 市场列表
claude/.claude-plugin/plugin.json     Claude Code 插件清单
claude/.mcp.json                      Claude Code 的托管 OAuth MCP 配置
claude/skills/vikabase/SKILL.md       Claude 专用 MCP 优先连接指南
claude/skills/vikabase-app-creator/   指向共享应用创建器技能的符号链接
.agents/plugins/marketplace.json      Codex 市场列表
plugins/vikabase/.codex-plugin/plugin.json   Codex 插件清单
plugins/vikabase/.mcp.json                   Codex 的托管 OAuth MCP 配置
plugins/vikabase/skills/vikabase/SKILL.md    Codex 要求技能必须位于插件目录内
                                             （针对精选配置的 MCP 优先指南）
plugins/vikabase/skills/vikabase-app-creator/SKILL.md
                                             与 VikaBase 依赖一起打包的应用创建器
plugins/vikabase/assets/                     Codex 随附的图标及浅色/深色徽标
workbuddy/                            WorkBuddy 连接器包（元信息 + server-side OAuth 声明、MCP 配置、生成的 skill）
.mcp.json                             通用客户端的云端 MCP 配置
server.json                           MCP Registry 清单 (vikabase.com/api/mcp)
scripts/validate-agent-plugin.mjs     可移植格式与客户端插件兼容性校验
```

> **为什么需要主机专用技能？** Claude Code 将服务器命名为 `plugin:vikabase:vikabase`，Codex
> 使用 `vikabase`；两者都使用托管 OAuth，而不是本地 shell 配置。共享应用创建器会把连接行为
> 委托给对应主机的 MCP 优先技能。

## 校验发布元数据

维护者需要 Node.js 22 或更高版本和 Python 3。校验会检查插件结构和 JSON 重复键。使用插件本身无需安装 Python。

```bash
node --test scripts/strict-json.test.mjs
node scripts/validate-agent-plugin.mjs
```

## 发布到 OpenAI Plugin Directory

OpenAI Plugin Directory 和 MCP Registry 是两个独立的发布渠道。有关平台提交、域名验证、
审核人员访问权限、测试提示词和生产环境冒烟测试，请参阅
[`docs/openai-plugin-submission.md`](./docs/openai-plugin-submission.md)。

## 发布到官方 MCP Registry

```bash
brew install mcp-publisher
mcp-publisher login dns --domain vikabase.com --private-key "$MCP_PRIVATE_KEY"
mcp-publisher publish
```

仅在发布 MCP Registry 更新时才递增 `server.json` 中的 `version`。GitHub 市场版本发布时，
请单独递增 Codex 插件清单中的版本号。

## 隐私与支持

云端 MCP 服务会处理你授权访问的工作区数据。客户端负责管理 OAuth 凭证。详情请参阅 [VikaBase 隐私政策](https://vikabase.com/privacy-policy)。

如遇安装或连接问题，请[提交 Issue](https://github.com/vikabase/skills/issues)。提交前请移除凭证和工作区中的私有数据。

[MIT License](./LICENSE)
