# VikaBase Skills

Install the workspace and app creation skills with the Skills CLI.

```sh
npx skills add vikabase/skills --skill vikabase vikabase-app-creator
```

To select from all seven skills, run `npx skills add vikabase/skills`. The separate template catalog and its cover renderer are pending publication.

Read the [connection guide](https://vikabase.com/SETUP_SKILL.md) before signing in. VikaBase CLI keeps local settings and credentials under `~/.vikabase-cli/`.

| Skill | Purpose |
| --- | --- |
| [vikabase](skills/vikabase/SKILL.md) | Connect to a workspace and work with its data. |
| [vikabase-ops](skills/vikabase-ops/SKILL.md) | Operate an existing workspace. |
| [vikabase-app-creator](skills/vikabase-app-creator/SKILL.md) | Build and maintain an app. |
| [vikabase-template-creator](skills/vikabase-template-creator/SKILL.md) | Check a template before submitting it to the catalog. |
| [vikabase-skill-creator](skills/vikabase-skill-creator/SKILL.md) | Write the instructions shipped with an app. |
| [vikabase-package-creator](skills/vikabase-package-creator/SKILL.md) | Prepare an installable package. |
| [vikabase-app-package-creator](skills/vikabase-app-package-creator/SKILL.md) | Package an app with its resources. |

## Client integrations

For hosted MCP, connect to `https://vikabase.com/api/mcp` and authorize your own account.
[Claude Code](docs/claude-code-install.md) and [Codex](plugins/vikabase/) use separate plugin directories.
See the [Agent Plugins guide](docs/agent-plugins.md) for the portable manifests.

- [Antigravity](antigravity/), [Copilot](copilot/), [Cursor](cursor/), [Gemini](gemini/), [Grok](grok/), [Kimi](kimi/), [Kiro](kiro/) and [Perplexity](perplexity/)
- [Doubao](doubao/), [WorkBuddy](workbuddy/), [MiniMax](minimax/) and [OpenClaw](openclaw/)
- [Agent Zero](agent-zero/), [Hermes](hermes/), [Junie](junie/), [OpenHands](openhands/), [Paseo](paseo/) and [Pi](pi/)
- [Base44 integration kit](base44/) and [DeepSeek Harness plugin](dsh-plugin/)

These are source packages, setup guides and catalog drafts. Each client has its own installation and approval process. See its directory before installing.

See [LICENSE](LICENSE) for the MIT license and original copyright notice.
