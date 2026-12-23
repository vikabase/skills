// TanStack Start apps only. Copy to src/routes/api/vikabase-webhook.js.
//
// Public endpoint for VikaBase webhooks: https://<your-app-domain>/api/vikabase-webhook
// Authenticated by the HMAC signature only (VIKABASE_WEBHOOK_SECRET); no sign-in middleware,
// because VikaBase is not a Base44 user. Writes use asServiceRole, as Base44 prescribes for webhooks.
// Not yet run on a live Base44 app (docs/test-record.md).

import { secrets } from "base44:runtime";
import { createFileRoute } from "@tanstack/react-router";
import { createDeps } from "@/lib/vikabase-kit/config.ts";
import { handleVikaBaseWebhook } from "@/lib/vikabase-kit/webhook.ts";

export const Route = createFileRoute("/api/vikabase-webhook")({
  server: {
    handlers: {
      POST: async ({ request, context }) => {
        try {
          const rawBody = await request.text(); // the signature covers the exact bytes
          const deps = createDeps(
            context.getBase44().asServiceRole.entities,
            (name) => secrets.get(name),
            {
              needsVikaBase: false,
            },
          );
          const result = await handleVikaBaseWebhook(deps, {
            rawBody,
            signature: request.headers.get("x-busabase-signature"),
            secret: secrets.get("VIKABASE_WEBHOOK_SECRET"),
          });
          return Response.json(result.body, { status: result.status });
        } catch {
          // 5xx makes VikaBase retry (3 attempts). No detail in the body: the caller is unauthenticated.
          return Response.json({ ok: false, error: "internal error" }, { status: 500 });
        }
      },
    },
  },
});
