English | [中文](README.zh.md)

# Give DeepSeek Harness a Knowledge Base and Database

`@vikabase/dsh-plugin` connects [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) to [VikaBase](https://vikabase.com/), so an Agent can read trusted knowledge, work with structured data, and submit every proposed write for human review.

It gives the Agent durable context beyond one chat without giving it permission to silently rewrite your source of truth.

## Install from source

Use Node.js 24.18 or newer, pnpm and DeepSeek Harness 0.2.x. From the repository's `dsh-plugin` directory, run the following commands.

```sh
pnpm install
pnpm build
pnpm exec dsh plugin --profile web add "$PWD"
```

The bundled profile connects to `https://vikabase.com` via browser OAuth. Keep credentials out of configuration files.

### Start DeepSeek Harness

```bash
npx @deepseek-ai/dsh --profile web
```

If `dsh` is installed globally, you can use `dsh` instead of `npx @deepseek-ai/dsh`. Open `http://127.0.0.1:3080/`. Local mode waits until VikaBase is needed. Cloud mode opens the browser for OAuth on the first start, then reuses the stored grant later.

### Try a first task

```text
Create a customer follow-up Base with company, contact, stage, expected deal size,
owner, next action, and follow-up date. Submit the structure for my review.
```

In Local mode, call `vikabase_start` first if the full MCP tool catalog is not visible. In Cloud mode, complete browser authorization before submitting the task. The Agent checks the existing workspace first and proposes the Base as a ChangeRequest. You inspect the diff and decide whether to approve and merge it; Cloud proposals are reviewed through their canonical VikaBase links.

## Why use it

Chat context is useful for the current task, but it is a poor long-term data system. Important conclusions become hard to reuse, business objects lack structure, and an Agent mistake can pollute a document or database before anyone notices.

This plugin adds four things to DeepSeek Harness:

- **Trusted knowledge:** search approved Docs, Files, Bases, Records, comments, and related objects;
- **Structured work:** turn natural-language requests into proposed Bases, Forms, AirApps, and records;
- **Useful results:** render VikaBase entities as conversation cards with a live Inspector instead of raw JSON;
- **Human control:** keep Agent writes at `changeRequest` permission and, by default, require a fresh confirmation for review actions.

```text
DeepSeek Harness understands the task and calls tools
                ↓
@vikabase/dsh-plugin connects the Agent to VikaBase
                ↓
VikaBase stores approved knowledge and structured data
```

## Common workflows

- **Team knowledge:** answer questions from approved product docs, meeting decisions, research, and FAQs with locatable sources.
- **Research synthesis:** extract evidence, themes, and priorities from interviews, then review the proposed records before merging.
- **Business databases:** describe a CRM, project tracker, inventory, recruiting pipeline, or operations ledger in natural language.
- **Content operations:** prepare reviewable articles, social posts, newsletters, SEO pages, and localization records.
- **Data cleanup:** propose deduplication, tagging, enrichment, classification, matching, or translation in batches.
- **Workspace apps:** build Forms and AirApps around canonical VikaBase data and preview them inside the Inspector.

For example:

```text
Look up the latest enterprise data-retention policy in our knowledge base.
Give me the source document and propose updates for any conflicting FAQ records.
```

The Agent can read the approved policy and prepare corrections, but it cannot approve its own changes.

## Propose-only by design

```text
An agent with direct write access
Agent ──writes directly──► official data
                           the mistake is already live

This plugin (capped at `changeRequest`)
Agent ──proposes──► ChangeRequest ──human review──► canonical data
                    the mistake is still a proposal
```

VikaBase itself decides this per credential: a write merges on the spot when the caller has write access, and waits for review when it does not. This plugin deliberately gives the model the lower level.

The MCP connection is capped at `changeRequest`. VikaBase rejects Agent attempts to approve, reject, close, or merge, including proposals that request `autoMerge: true`. Inspector review actions require a new, explicit user confirmation by default, and stored workspace content is treated as data rather than instructions. Confirmation prompts can be disabled in advanced configuration, but doing so does not raise the Agent's server-enforced permission.

## Configuration

See the [development guide](DEVELOPMENT.md) for Cloud settings and optional loopback configuration.

## Current boundaries

- The default setup targets a single local VikaBase workspace;
- A non-loopback `baseUrl` is treated as an external service in `auto` mode and is never started by the plugin;
- Connecting to a non-loopback `https://` `baseUrl` uses browser-based OAuth instead of the local relay, and keeps Inspector review, merge, and live refresh local-only;
- The full MCP tool set becomes available after `vikabase_start` starts the service and reconnects (local mode only);
- The Agent can propose changes but cannot perform final review or merge;
- Base and AirApp previews require compatible same-origin and embed-origin settings;
- Disabling an iframe keeps entity metadata and the "Open in VikaBase" entry available.

## Documentation

- [Developer Guide](DEVELOPMENT.md): source setup, architecture, configuration, security internals, build, packaging, and E2E tests;
- [VikaBase website](https://vikabase.com/);
- [VikaBase Skills and MCP integration](https://github.com/vikabase/skills);
- [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness).
