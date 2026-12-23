import { createVikaBaseClient } from "./vikabase-client.ts";
import { loadMappings } from "./mappings.ts";
import type { VikaBaseApi, EntityMap, JsonObject, Logger, SyncDeps } from "./types.ts";

export type SecretReader = (name: string) => string | undefined;

/** One JSON line per event, ids and statuses only: no record contents, never a secret. */
export const jsonLogger: Logger = {
  info: (event, data) => console.log(JSON.stringify({ level: "info", event, ...data })),
  error: (event, data) => console.error(JSON.stringify({ level: "error", event, ...data })),
};

const missingVikaBase: VikaBaseApi = {
  findRecordBySource: () => Promise.reject(new Error("VikaBase client is not configured")),
  createRecord: () => Promise.reject(new Error("VikaBase client is not configured")),
  updateRecord: () => Promise.reject(new Error("VikaBase client is not configured")),
};

/**
 * Secrets (app Secrets page, or `base44 secrets set`):
 *   VIKABASE_API_KEY         required to call VikaBase (sync function)
 *   VIKABASE_SPACE_ID        optional; target space when the key spans several
 *   VIKABASE_BASE_URL        optional; defaults to https://vikabase.com (set for self-hosted)
 *   VIKABASE_WEBHOOK_SECRET  required by the webhook receiver
 *   VIKABASE_MAPPINGS        optional JSON array replacing shared/mappings.ts
 */
export const createDeps = (
  entities: EntityMap,
  getSecret: SecretReader,
  options: { needsVikaBase: boolean },
): SyncDeps => {
  let vikabase = missingVikaBase;
  if (options.needsVikaBase) {
    const apiKey = getSecret("VIKABASE_API_KEY");
    if (!apiKey) throw new Error("Secret VIKABASE_API_KEY is not set");
    vikabase = createVikaBaseClient({
      baseUrl: getSecret("VIKABASE_BASE_URL") || "https://vikabase.com",
      apiKey,
      spaceId: getSecret("VIKABASE_SPACE_ID") || undefined,
    });
  }
  return {
    entities,
    vikabase,
    mappings: loadMappings(getSecret("VIKABASE_MAPPINGS")),
    log: jsonLogger,
  };
};

export const asObject = (value: unknown): JsonObject =>
  value && typeof value === "object" && !Array.isArray(value) ? (value as JsonObject) : {};
