# VikaBase for Base44

Connect a [Base44](https://base44.com) app to [VikaBase](https://vikabase.com) in both directions:
new and changed Base44 records land in a VikaBase Base, and edits made in VikaBase are written back
to the Base44 entity.

Base44 has no third-party connector catalog, so this kit uses the three mechanisms Base44 gives you
yourself. They are separate; use any of them.

| You want | Use | Where it runs |
| --- | --- | --- |
| Your app's code to read and write VikaBase records through a safe, shared credential | [Custom integration](docs/import-guide.md) + [`openapi/vikabase-openapi-subset.yaml`](openapi/vikabase-openapi-subset.yaml) | Base44 proxies the call; the key never reaches the browser |
| Automatic two-way sync of entities such as Orders and Customers | [Backend functions + workflows](#two-way-sync) in [`base44/`](base44) | Base44 backend (Deno) |
| Base44's AI chat to read your VikaBase Bases while it builds your app | [VikaBase MCP](docs/mcp-guide.md) | **Build time only**, not in the published app |

> Docs referenced here were read on 2026-11-18. Every Base44 and VikaBase call this kit makes is
> listed with its source page in [docs/doc-verification.md](docs/doc-verification.md), including what
> is **not** supported.

## What you need

- **Base44 Builder plan or higher.** Workspace integrations, workflows and custom MCP connections all
  require it. Only workspace **owners and admins** can create an integration; anyone in the workspace
  can then use it.
- A VikaBase space and an **API key** with `write` level (Account → API Keys). `write` makes changes
  merge immediately. A `changeRequest` key also works, but every change then waits in the VikaBase
  Inbox for a reviewer and Base44 shows it as `pending_review` until someone approves it.
- The [Base44 CLI](https://docs.base44.com/developers/references/cli/commands/create) for the
  backend-function route (`npm i -g base44`, then `base44 login`).

## Which kind of app do I have?

Base44 workflow steps call different things depending on the app, so pick the right folder first.
Per Base44's skill docs: a project with `src/routes/__root.*` and `src/routeTree.gen.ts` is
**TanStack Start** (the default for apps built in the Base44 editor today); otherwise it is a **Vite
SPA** (React Router) or a native mobile app.

| App | Server code is | Workflow step | Use |
| --- | --- | --- | --- |
| Vite SPA, mobile | backend functions (`base44/functions/…`) | `invoke_backend_function` | [`base44/`](base44) |
| TanStack Start | server routes (`src/routes/api/…`) | `invoke_server_route` | [`base44/shared`](base44/shared) + [`tanstack/`](tanstack) |

Everything below applies to both. Where it differs, the TanStack line is marked **TanStack:**. See the [test record](docs/test-record.md) for validation steps and coverage.


## Two-way sync

```
Base44 entity (Order)
   │  create / update
   ▼
workflow "VikaBase Sync - Orders"  ──►  function sync-to-vikabase  ──►  VikaBase Base
                                                                            │  record.updated
Base44 entity ◄──  function receive-vikabase-webhook  ◄──  signed webhook ──┘
```

### 1. Prepare VikaBase

1. Create a Base per entity. Recommended layout for **Orders** (slugs matter, names do not):

   | Field slug | Type | Notes |
   | --- | --- | --- |
   | `base44_id` | text | Holds the Base44 record id. The dedupe key. Required for write-back. |
   | `order_number` | text | |
   | `customer` | text | |
   | `status` | select | choices `new`, `paid`, `shipped`, `cancelled` |
   | `total` | number | |
   | `currency` | text | |
   | `notes` | longtext | |

   **Customers**: `base44_id`, `name`, `email`, `company`, `phone`, `notes` (all text/email/longtext).
2. Copy each Base id (`GET /api/v1/bases`, or the Base's URL).
3. Create the API key.

### 2. Edit the mapping

Open [`base44/shared/mappings.ts`](base44/shared/mappings.ts). Replace the two `REPLACE_WITH_…`
Base ids, and rename fields so each Base44 field points at the VikaBase slug you created. Add entries
for other entities the same way. `writeBack` lists the Base44 fields a VikaBase edit may overwrite;
leave it out for one-way sync. Without a code change you can instead set the `VIKABASE_MAPPINGS`
secret to a JSON array of the same shape.

Select and date values are passed through unchanged, so make the Base44 value match the VikaBase
choice name (`paid`) or date format.

### 3. Add the project files

Copy the contents of [`base44/`](base44) into your app's `base44/` directory
(`base44/functions`, `base44/shared`, `base44/entities/VikaBaseSyncState.jsonc`). Do **not** copy the
`*.example.jsonc` entities unless you need example Order/Customer entities.

**TanStack:** copy `base44/shared/` to `src/lib/vikabase-kit/`, `tanstack/src/routes/api/*.js` to
`src/routes/api/`, and `base44/entities/VikaBaseSyncState.jsonc` as above. Skip `base44/functions`.

### 4. Set the secrets

```bash
base44 secrets set VIKABASE_API_KEY=bb_… VIKABASE_WEBHOOK_SECRET=<a long random string>
# optional
base44 secrets set VIKABASE_SPACE_ID=<space id> VIKABASE_BASE_URL=https://your-vikabase.example
```

| Secret | Required | Purpose |
| --- | --- | --- |
| `VIKABASE_API_KEY` | yes | VikaBase API key used by `sync-to-vikabase` |
| `VIKABASE_WEBHOOK_SECRET` | yes | Shared secret that signs webhooks from VikaBase; `receive-vikabase-webhook` refuses to run without it |
| `VIKABASE_SPACE_ID` | if the key spans several spaces | Sent as `x-busabase-space` |
| `VIKABASE_BASE_URL` | self-hosted only | Defaults to `https://vikabase.com` |
| `VIKABASE_MAPPINGS` | no | JSON replacing `mappings.ts` |

Or add them on the app dashboard's **Secrets** page. A new value reaches deployed functions at once, but a published app may keep the old one until you publish again. Secrets never go in code, in the workflows, or
in the frontend; the functions read them with `secrets.get()` inside the handler.

### 5. Deploy safely

```bash
base44 entities push        # only if you have ALL your entities locally, see warning
base44 functions deploy sync-to-vikabase receive-vikabase-webhook   # Vite apps
```

**TanStack:** server routes deploy with your app's code (publish), not with `functions deploy`.

> **`entities push` and `deploy` are full syncs.** Per Base44's docs, entities missing from your
> local `base44/entities/` are *removed from the app's schema* (existing data stays, but the entity
> stops being reachable). If you built your entities in the Base44 editor and your local folder does
> not hold all of them, do not run either command. Create the `VikaBaseSyncState` entity by pasting
> the contents of `VikaBaseSyncState.jsonc` into the AI chat ("create this entity exactly") instead.
> `functions deploy <names>` is safe: functions are never pruned unless you pass `--force`.
> A deployed function reads secrets from the app, so set them (step 4) before the first sync.

### 6. Create the workflows

New Base44 apps use **workflows**; the older `function.jsonc` "automations" can no longer be created
(and an app that has workflows cannot deploy them at all, HTTP 409). The workflow files in
[`base44/workflows/`](base44/workflows) (TanStack: [`tanstack/base44/workflows/`](tanstack/base44/workflows)) are the exact definitions to use. Two ways to get them in:

- **AI chat (works for everyone):** Dashboard → Workflows → Create workflow, then paste:

  > Create a workflow that triggers when an Order is created or updated and runs the backend
  > function `sync-to-vikabase` (TanStack: calls the server route `POST /api/vikabase-sync` with the same fields as the JSON body) with args `entity: "Order"`, `entity_id` from the trigger's entity id
  > and `event_type` from the trigger's event type. Do the same for Customer. Then create a scheduled
  > workflow every 30 minutes that runs `sync-to-vikabase` with `{"mode":"retry"}` and then with
  > `{"mode":"reconcile","since_minutes":90}`.

- **Files:** in a project where the AI/CLI sandbox writes `base44/workflows/<Name>.jsonc`, drop the
  three files of your flavour in; per Base44's skill docs, writing the file creates and activates the workflow.
  `base44 deploy` does not list workflows among the resources it pushes, so do not rely on it.

Change `entity_name`/`entity` if your entities are not called `Order` and `Customer`.

### 7. Point VikaBase at the receiver

In VikaBase: space menu → **Settings → Webhooks → New rule**: event **Updated Record**, scope it to
the Base, action **Webhook**, URL `https://<your-app-domain>/functions/receive-vikabase-webhook` (your published app's domain; **TanStack:** `https://<your-app-domain>/api/vikabase-webhook`),
secret = the value you gave `VIKABASE_WEBHOOK_SECRET`. Use **Test now** to see a delivery.
(The same rule can be created with `POST /api/v1/webhooks`; the body is in the VikaBase OpenAPI.)

## How it behaves

**Idempotent.** A Base44 record is recognised in VikaBase by its id in the `base44_id` field, and a
create carries `idempotencyKey = base44:<Entity>:<id>`. Retries, double-fired events and even a lost
state row never make a second VikaBase record. Unchanged content (same content hash as the last
sync) makes no VikaBase call at all.

**Failures are kept, not lost.** A failed push is stored on the record's `VikaBaseSyncState` row
(`status: failed`, `attempts`, `last_error`) and the function returns HTTP 200, so a VikaBase outage
does not show up as repeated workflow failures (Base44's API lists `consecutive_failures` as a reason
it may switch a workflow off itself). The scheduled workflow retries rows up to 10 times; after that
the row waits for you. Transient HTTP errors (429, 5xx, network) are also retried inside one call
with backoff. Structured logs (ids and statuses only, never record contents or secrets) are in the
function logs: `base44 logs --function sync-to-vikabase --env prod` (the default is the preview deployment).

**No ping-pong.** A VikaBase edit → Base44 write fires the sync workflow again. The receiver stores
the new content hash *before* writing, so that run sees "unchanged" and stops. A Base44 edit that
reaches VikaBase triggers a webhook, which the receiver ignores because Base44 already has the value.

**Webhook security.** VikaBase signs the raw body with HMAC-SHA256 (hex, `X-Busabase-Signature`).
The receiver compares in constant time and refuses unsigned requests. VikaBase's scheme has no
timestamp, so a captured request can be replayed; that is harmless here because applying the same
change twice is a no-op. The sync function checks it is being called by an app admin (a workflow
step), because a function URL is public.

## Limits, and what to do about them

| Limit | Effect | What this kit does |
| --- | --- | --- |
| Entity workflows fire only for **single-record** create/update/delete through the entities API. `bulkCreate`, `bulkUpdate`, `updateMany`, imports, restores do **not** fire them. | Bulk-written records never reach VikaBase on their own. | The 30-minute schedule runs `mode: "reconcile"`, which re-checks records updated in the last 90 minutes. After a big import, raise `since_minutes` in the retry workflow (for example `1440`) and press **Run now** on it (a scheduled workflow can be run on demand), then lower it again. Or write records one at a time. |
| Recurring workflows run at most every 5 minutes and use credits (about 1 per 10 steps). | The 30-minute schedule is ~290 credits/month. | Lengthen the cron if needed. |
| A function runs at most 5 minutes, 128 MB, 10,000 outgoing requests. | Huge catch-ups stop early. | `reconcile` has a 500-record / 150-second budget and reports `truncated: true`; run again. |
| VikaBase waits 5 s per webhook delivery and retries 3 times. | Slow receivers get duplicate deliveries. | The receiver is idempotent and does little work. |
| Deletes | Not synced either way. | VikaBase keeps history; archive on the VikaBase side by hand. |
| Records created in VikaBase | **Not** created in Base44 (no Base44 id). Only edits of records that came from Base44 are written back. | By design for v0.1. |
| Files / attachments | Not synced. The Custom integration cannot upload (see the import guide). | Out of scope. |

## Development

```bash
cd base44 && pnpm install
pnpm typecheck
pnpm test           # unit tests, Node only, no Base44 account
pnpm build:spec     # regenerate openapi/ from vikabase.com
VIKABASE_URL=http://127.0.0.1:15561 pnpm verify:local   # against a real VikaBase
```

`base44/shared/` never imports `base44:runtime` or `npm:@base44/sdk`; only the two `entry.ts` files
do, which is what makes the logic testable without a Base44 account.

## License

MIT
