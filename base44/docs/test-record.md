# Test record

## What has been run

### 1. Unit tests: `pnpm test` (Node 24, no Base44 account)

32 tests, all passing. They cover: create, update, duplicate event, lost state row, transient and
permanent failure with retry, a write held for review, deletes, unmapped entity, placeholder Base id,
bulk catch-up (`reconcile`), signature check (valid / tampered / missing / wrong secret / unset
secret), write-back and replay, the echo of a write-back, forged webhooks, retry/backoff/Retry-After
in the HTTP client, no body or key in error messages, the OpenAPI subset (3.0.3, ≤ 30 operations,
refs resolve), and the workflow files against Base44's documented authoring rules.

Run `pnpm verify:local` only against an isolated test server. The VikaBase integration has not yet been verified against a live workspace or a live Base44 app.

### Runbook (fill in when run)

Date: ____  Base44 app: ____  Plan: ____  Flavour (Vite / TanStack): ____  VikaBase space: ____

| # | Step | Expected | Result | Screenshot |
| --- | --- | --- | --- | --- |
| 1 | Import the spec ([import guide](import-guide.md)) as slug `vikabase`, Base URL `https://vikabase.com/api/v1`, `Authorization` + `x-busabase-space` headers | Integration lists 11 endpoints | | `01-import-endpoints.png`, `02-import-configure.png` |
| 2 | In the app: `call("vikabase", "get:/bases")` | `success: true`, your Bases | | `03-call-bases.png` |
| 3 | `call("vikabase", "get:/records", { queryParams: { baseId, limit: 5 } })` | Proves Base URL + path joining | | |
| 4 | Create `VikaBaseSyncState`, set secrets, deploy functions (or add routes), create the 3 workflows | Workflows listed as active; functions listed | | `04-workflows.png`, `05-secrets.png` |
| 5 | **Add an Order in Base44** | Within seconds a record with `base44_id` = the Order id appears in the VikaBase Base; run history shows the step succeeded; `VikaBaseSyncState` row `synced` | | `06-b44-order.png`, `07-vikabase-record.png`, `08-run-history.png` |
| 6 | Create the VikaBase webhook rule (Updated Record → Webhook → function URL + secret) and press **Test now** | Delivery log shows `200` (ignored: no Base44 id, for the synthetic record) | | `09-vikabase-webhook-rule.png` |
| 7 | **Change the record's Status in VikaBase** | Delivery log `200`; the Base44 Order's status changes | | `10-vikabase-edit.png`, `11-b44-order-updated.png` |
| 8 | Look at workflow runs after step 7 | One extra run that ends `unchanged` (the echo); no further runs | | |
| 9 | Edit the Order's `total` in Base44 | VikaBase record updates once; no write-back loop | | |
| 10 | Bulk-update two Orders with `updateMany` (or import) | No workflow fires; after the 30-minute schedule (or **Run now** on the retry workflow) both appear in VikaBase | | |
| 11 | Set a wrong `VIKABASE_API_KEY`, edit an Order | Row `failed` with `last_error`; fix the key, run the retry workflow → `synced` | | |
| 12 | Add the VikaBase MCP ([MCP guide](mcp-guide.md)) and ask the AI chat to list your Bases | Bases listed; the published app cannot call it | | `12-mcp-add.png` |

Save screenshots in `docs/screenshots/`.

### Things the first live run must settle

| Question | Why it matters | Result |
| --- | --- | --- |
| Is `https://vikabase.com/api/v1` + `/records` joined correctly? | Spec uses a server URL with a path | |
| Does the importer accept the 3.0.3 YAML / JSON as is? | Importer version support is undocumented | |
| Does the workflow step's `args` / `body` arrive as the request body, with the keys `entity`, `entity_id`, `event_type`? | `handleSyncRequest` returns 400 with `received_keys` if not | |
| Does `entity_name` in the trigger want `Order` (as the SDK spells it) or another form? | Docs examples use both | |
| Does `createClientFromRequest` work on the public webhook call with no Base44 headers? | Docs say use `asServiceRole` for webhooks | |
| Do `filter({ entity, entity_id }, { limit: 1 })`, `$in`, `$lt`, `$gte` and cursor paging behave as the SDK reference says? | State lookups, retry, reconcile | |
| Does the TanStack adapter's `createFileRoute` import path resolve? | Not shown on Base44's page | |

### Differences found live (docs vs reality)

None recorded yet. Add rows here; live behaviour wins over the docs.
