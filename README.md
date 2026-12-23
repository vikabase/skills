# VikaBase Skills & Plugins

**English** | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | [日本語](./README.ja.md)

Connect your agent to [VikaBase](https://vikabase.com) to query records, propose changes and build apps. Choose from seven skills or install a plugin for your client.

## Install

### `skills` (Claude Code, Cursor, Codex and other agents)

```bash
npx skills add vikabase/skills
```

To install just the workspace and app creation skills, use the following command.

```bash
npx skills add vikabase/skills --skill vikabase vikabase-app-creator
```

For the first connection, follow the [setup guide](https://vikabase.com/SETUP_SKILL.md).

### Agent Plugins v1 (portable package)

The repository root follows the [Agent Plugins Specification v1.0.0](https://agent-plugins.org/):
`plugin.json` is the portable manifest, `skills/` contains the Agent Skills, and `mcp.json`
declares the hosted Streamable HTTP MCP server. Install or load this repository root with any
client that supports the Agent Plugins format.

Agent Plugins v1 leaves OAuth and credentials to the client. Existing Claude Code and Codex
packages keep their dedicated browser-OAuth behavior. See
[`docs/agent-plugins.md`](./docs/agent-plugins.md) for the compatibility mapping and validation.

### Claude Code plugin

```bash
claude plugin marketplace add https://github.com/vikabase/skills.git
claude plugin install vikabase@vikabase
claude mcp login plugin:vikabase:vikabase
```

The Claude Code plugin connects to `https://vikabase.com/api/mcp` with browser OAuth. Claude
namespaces its bundled server as `plugin:vikabase:vikabase`. Start a new conversation after install
and login so the authenticated tool catalog is available. See
[`docs/claude-code-install.md`](./docs/claude-code-install.md) for the complete verification and
recovery flow.

Maintainers should also read
[`docs/codex-to-claude-code-port.md`](./docs/codex-to-claude-code-port.md) for the host-by-host
manifest, MCP, OAuth, skill, and validation differences.

### Codex plugin

```bash
codex plugin marketplace add vikabase/skills
codex plugin add vikabase@vikabase
codex mcp login vikabase
```

Codex connects to `https://vikabase.com/api/mcp` using browser OAuth. You can sign in without pasting an API key.

Plugin installation and MCP authorization are separate states. After the browser says
`Authentication complete`, run the following command to check the saved connection.

```bash
codex mcp list
```

The `vikabase` row should show `Auth` as `OAuth`. If it still shows `Not logged in`, run
`codex mcp login vikabase` again and complete the newly opened browser tab while that command is
still running. Start a new Codex task after a successful login so the task loads the authenticated
tool catalog.

### WorkBuddy connector

The [connector package](./workbuddy/) targets WorkBuddy 4.24.0 or later. If VikaBase is available in your connector marketplace, install it there and authorize it in the browser. WorkBuddy manages OAuth in the cloud. Marketplace review is separate.

### Doubao Work native plugin

The [`doubao/`](./doubao/) package bundles the VikaBase MCP connection and the shared
`vikabase` skill. It uses standard MCP OAuth: install through the plugin entry available
in your Doubao Work account and complete browser consent. Installation and authorization
are separate steps. See the [package guide](./doubao/README.md) for the ZIP layout and
acceptance checklist. Package validation is complete; native-client installation and
platform approval must be recorded separately.

### More native platforms

Check each directory for setup and updates. OAuth verification and marketplace approval are separate steps.

| Platform | Package and setup |
| --- | --- |
| Gemini CLI | [gemini/](./gemini/) · Extension archive |
| Antigravity CLI | [antigravity/](./antigravity/) · Native manifest and MCP settings |
| Cursor | [cursor/](./cursor/) · Agent Plugin |
| Grok Build | [grok/](./grok/) · Native plugin |
| Kimi Code / Work | [kimi/](./kimi/) · Check Work account permissions before import |
| Kiro | [kiro/](./kiro/) · Agent Plugins |
| Copilot CLI | [copilot/](./copilot/) · Bundled marketplace |
| Perplexity Computer | [perplexity/](./perplexity/) · Import via ZIP or GitHub |
| MiniMax Code | [minimax/](./minimax/) · CLI skill. MCP requires separate provider setup |
| Base44 | [base44/](./base44/) · Project integration kit with OpenAPI and sync functions |
| DeepSeek Harness | [dsh-plugin/](./dsh-plugin/) · Plugin package |
| OpenClaw | [openclaw/](./openclaw/) · Plugin manifest and entry point |
| Other integrations | [Junie](./junie/) · [Pi](./pi/) · [Paseo](./paseo/) · [Hermes](./hermes/) |
| Catalog drafts | [OpenHands](./openhands/) · [Agent Zero](./agent-zero/) |

### MCP (any MCP-capable agent)

Use `https://vikabase.com/api/mcp` as the Streamable HTTP endpoint. Sign in with browser OAuth. For headless automation, set the request header `Authorization: Bearer $VIKABASE_API_KEY` using a key from your environment.

To connect Codex directly without the plugin, use the following command.

```bash
codex mcp add vikabase --url https://vikabase.com/api/mcp
codex mcp login vikabase
```

All four configurations point to the hosted endpoint.

[Agent Plugins v1](./mcp.json) · [MCP](./.mcp.json) · [Claude Code](./claude/.mcp.json) · [Codex](./plugins/vikabase/.mcp.json)

The `vikabase` skill covers CLI and curl usage. The default `vikabase-cli` credentials file is `~/.vikabase-cli/.env`. Claude Code and Codex use their own MCP sessions with OAuth.

## Skills

| Skill | What it does |
| --- | --- |
| [`vikabase`](./skills/vikabase/SKILL.md) | Drive a VikaBase workspace over HTTP: list Bases/records, propose ChangeRequests, and merge approved ones. The full CLI / API / MCP reference. |
| [`vikabase-ops`](./skills/vikabase-ops/SKILL.md) | Check for duplicates, inspect schemas, index attachments, audit records and verify changes after writing. |
| [`vikabase-app-creator`](./skills/vikabase-app-creator/SKILL.md) | Turn a product idea into a complete VikaBase workspace app with native resources, bounded data access, and a reviewable AirApp. |
| [`vikabase-template-creator`](./skills/vikabase-template-creator/SKILL.md) | Prepare a reusable workspace template and validate it before submission. |
| [`vikabase-app-package-creator`](./skills/vikabase-app-package-creator/SKILL.md) | Alias of `vikabase-app-creator` for packaging an existing AirApp into an installable package. |
| [`vikabase-package-creator`](./skills/vikabase-package-creator/SKILL.md) | Alias of `vikabase-app-creator` for authoring a VikaBase package (manifest, contents, versioning). |
| [`vikabase-skill-creator`](./skills/vikabase-skill-creator/SKILL.md) | Alias of `vikabase-app-creator` for creating a VikaBase Skill and packaging it for installation. |

> **Templates.** The template creation skill is included. The separate template catalog and cover renderer are pending publication.

## Repo layout

The files below connect the shared skills to each client.

```
plugin.json                           Agent Plugins v1 portable manifest
mcp.json                              Agent Plugins v1 hosted MCP profile
skills/vikabase/SKILL.md              canonical local/general-purpose skill
skills/vikabase-ops/SKILL.md          day-to-day workspace operator entry point
skills/vikabase-app-creator/SKILL.md  guided VikaBase workspace and AirApp creator
skills/vikabase-template-creator/     template creation and validation
skills/vikabase-app-package-creator/  AirApp packaging
skills/vikabase-package-creator/      package authoring
skills/vikabase-skill-creator/        skill authoring
.claude-plugin/marketplace.json       Claude Code marketplace listing
claude/.claude-plugin/plugin.json     Claude Code plugin manifest
claude/.mcp.json                      hosted OAuth MCP profile for Claude Code
claude/skills/vikabase/SKILL.md       Claude-specific MCP-first connection guidance
claude/skills/vikabase-app-creator/   symlink to the shared app creator skill
.agents/plugins/marketplace.json      Codex marketplace listing
plugins/vikabase/.codex-plugin/plugin.json   Codex plugin manifest
plugins/vikabase/.mcp.json                   hosted OAuth MCP profile for Codex
plugins/vikabase/skills/vikabase/SKILL.md    Codex needs the skill INSIDE the plugin dir
                                             (MCP-first guidance for the curated profile)
plugins/vikabase/skills/vikabase-app-creator/SKILL.md
                                             app creator bundled beside its VikaBase dependency
plugins/vikabase/assets/                     icons and light/dark logos bundled with Codex
workbuddy/connector-meta.json         WorkBuddy connector metadata + server-side OAuth declaration
workbuddy/mcp.json                    hosted MCP server for WorkBuddy
workbuddy/skills/vikabase/SKILL.md    WorkBuddy-specific MCP-first guidance (same shared body)
.mcp.json                             hosted MCP profile for general clients
server.json                           MCP Registry manifest (vikabase.com/api/mcp)
scripts/validate-agent-plugin.mjs     portable and client-package conformance guard
```

> **Why host-specific VikaBase skills?** The plugin packages use hosted OAuth and MCP tools instead
> of local shell configuration. Claude Code additionally namespaces the server as
> `plugin:vikabase:vikabase`, while Codex uses `vikabase`. The shared `vikabase-app-creator` skill
> delegates connection, API, and ChangeRequest behavior to the host-specific MCP-first dependency.

## Validate release metadata

Maintainer validation uses Node.js 22+ and Python 3:

```bash
node --test scripts/strict-json.test.mjs
node scripts/validate-agent-plugin.mjs
```

The release guard checks original JSON text for duplicate object keys, including escaped and
nested names that `JSON.parse` would silently overwrite. Missing Python fails validation closed.
Python is needed only by these publishing checks; it is not bundled into a plugin or required
to run one.

## Publish to the OpenAI Plugin Directory

The OpenAI Plugin Directory and the MCP Registry are separate release channels. Use
[`docs/openai-plugin-submission.md`](./docs/openai-plugin-submission.md) for the Platform submission,
domain verification, reviewer access, test prompts, and production smoke checks.

## Publish to the official MCP Registry

```bash
brew install mcp-publisher
mcp-publisher login dns --domain vikabase.com --private-key "$MCP_PRIVATE_KEY"
mcp-publisher publish
```

Bump `version` in `server.json` only when publishing an MCP Registry update. Bump the Codex plugin
manifest independently for GitHub marketplace releases.

## Privacy and support

The hosted MCP service processes workspace data you authorize. Your client manages the OAuth credentials. See the [VikaBase Privacy Policy](https://vikabase.com/privacy-policy).

For help with installation or connection issues, [open an issue](https://github.com/vikabase/skills/issues). Remove credentials and private workspace data before posting.

[MIT License](./LICENSE)
