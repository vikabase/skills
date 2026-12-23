import { describe, expect, it } from "vitest";
import { describeMissingLiveE2EEnv, resolveLiveE2EEnv } from "./live-env.js";

const fullEnv = {
  VIKABASE_DSH_E2E_API_KEY: "sk-test",
  VIKABASE_DSH_E2E_BASE_URL: "https://example.invalid/v1",
  VIKABASE_DSH_E2E_MODEL_ID: "example/model-1",
  VIKABASE_DSH_E2E_SKILLS_DIR: "/tmp/skills",
};

describe("resolveLiveE2EEnv", () => {
  it("resolves a config from the four required neutral variables", () => {
    const result = resolveLiveE2EEnv(fullEnv);
    expect(result.ok).toBe(true);
    expect(result.config).toEqual({
      apiKey: "sk-test",
      baseUrl: "https://example.invalid/v1",
      modelId: "example/model-1",
      providerId: "vikabase-dsh-e2e",
      skillsDir: "/tmp/skills",
    });
    expect(result.missing).toEqual([]);
  });

  it("uses the explicit provider id when VIKABASE_DSH_E2E_PROVIDER_ID is set", () => {
    const result = resolveLiveE2EEnv({
      ...fullEnv,
      VIKABASE_DSH_E2E_PROVIDER_ID: "my-custom-provider",
    });
    expect(result.ok).toBe(true);
    expect(result.config?.providerId).toBe("my-custom-provider");
  });

  it("reports every missing required variable and does not return a config", () => {
    const result = resolveLiveE2EEnv({});
    expect(result.ok).toBe(false);
    expect(result.config).toBeUndefined();
    expect(result.missing).toEqual([
      "VIKABASE_DSH_E2E_API_KEY",
      "VIKABASE_DSH_E2E_BASE_URL",
      "VIKABASE_DSH_E2E_MODEL_ID",
      "VIKABASE_DSH_E2E_SKILLS_DIR",
    ]);
  });

  it("treats a blank string the same as unset", () => {
    const result = resolveLiveE2EEnv({ ...fullEnv, VIKABASE_DSH_E2E_API_KEY: "   " });
    expect(result.ok).toBe(false);
    expect(result.missing).toEqual(["VIKABASE_DSH_E2E_API_KEY"]);
  });

  it("never treats the optional provider id as required", () => {
    const result = resolveLiveE2EEnv(fullEnv);
    expect(result.missing).not.toContain("VIKABASE_DSH_E2E_PROVIDER_ID");
  });
});

describe("describeMissingLiveE2EEnv", () => {
  it("formats one indented line per missing variable name", () => {
    expect(
      describeMissingLiveE2EEnv(["VIKABASE_DSH_E2E_API_KEY", "VIKABASE_DSH_E2E_BASE_URL"]),
    ).toEqual([
      "  - VIKABASE_DSH_E2E_API_KEY is not set",
      "  - VIKABASE_DSH_E2E_BASE_URL is not set",
    ]);
  });

  it("returns an empty array when nothing is missing", () => {
    expect(describeMissingLiveE2EEnv([])).toEqual([]);
  });
});
