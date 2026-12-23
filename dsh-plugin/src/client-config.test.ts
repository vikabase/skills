import { afterEach, describe, expect, it, vi } from "vitest";
import {
  VIKABASE_HOST_CONFIG_GLOBAL,
  loadVikaBaseHostConfig,
  readVikaBaseHostConfig,
  resolveVikaBaseClientConfig,
  toVikaBaseClientConfig,
} from "./client-config.js";
import { resolveConfig } from "./config.js";

afterEach(() => vi.unstubAllGlobals());

describe("VikaBase client config bridge", () => {
  it("loads Cloud settings when a plugin is enabled after page boot", async () => {
    vi.stubGlobal(VIKABASE_HOST_CONFIG_GLOBAL, undefined);
    const config = toVikaBaseClientConfig(resolveConfig({ baseUrl: "https://vikabase.com" }));
    const fetchConfig = vi.fn().mockResolvedValue(new Response(JSON.stringify(config)));
    vi.stubGlobal("fetch", fetchConfig);
    await loadVikaBaseHostConfig();
    expect(resolveVikaBaseClientConfig({}).connection.mode).toBe("remote");
    expect(fetchConfig).toHaveBeenCalledWith("/vikabase-api/config", {
      credentials: "same-origin",
      cache: "no-store",
    });
  });
  it("does not silently fall back to local mode when runtime config fails", async () => {
    vi.stubGlobal(VIKABASE_HOST_CONFIG_GLOBAL, undefined);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 404 })));
    await expect(loadVikaBaseHostConfig()).rejects.toThrow("configuration unavailable (404)");
    expect(readVikaBaseHostConfig()).toBeUndefined();
  });
  it("does not publish or fall back to local mode when the runtime response omits baseUrl", async () => {
    vi.stubGlobal(VIKABASE_HOST_CONFIG_GLOBAL, undefined);
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(JSON.stringify({ spaceId: "selected-space" }))),
    );
    await expect(loadVikaBaseHostConfig()).rejects.toThrow("Invalid VikaBase client configuration");
    expect(readVikaBaseHostConfig()).toBeUndefined();
  });
  it("projects only browser-safe settings from the resolved host config", () => {
    const hostConfig = resolveConfig({
      baseUrl: "https://vikabase.com",
      server: {
        command: "secret-launcher",
        env: { PRIVATE_TOKEN: "must-not-reach-browser" },
        cwd: "/private/workspace",
        dataDir: "/private/data",
      },
    });
    const clientConfig = toVikaBaseClientConfig({
      ...hostConfig,
      oauth: { accessToken: "private-oauth-token" },
    } as typeof hostConfig);
    expect(clientConfig).toMatchObject({
      baseUrl: "https://vikabase.com",
      connection: { mode: "remote" },
      server: { manageable: false },
    });
    expect(JSON.stringify(clientConfig)).not.toMatch(
      /secret-launcher|PRIVATE_TOKEN|must-not-reach-browser|private\/workspace|private\/data|private-oauth-token/,
    );
    expect(clientConfig).not.toHaveProperty("mcpUrl");
    expect(clientConfig).not.toHaveProperty("oauth");
  });

  it("reads only an object-shaped host global", () => {
    vi.stubGlobal(VIKABASE_HOST_CONFIG_GLOBAL, { baseUrl: "https://vikabase.com" });
    expect(readVikaBaseHostConfig()).toEqual({ baseUrl: "https://vikabase.com" });
    for (const value of ["https://attacker.example", [], null, undefined]) {
      vi.stubGlobal(VIKABASE_HOST_CONFIG_GLOBAL, value);
      expect(readVikaBaseHostConfig()).toBeUndefined();
    }
  });

  it("lets explicit client input override the bridged host config", () => {
    vi.stubGlobal(VIKABASE_HOST_CONFIG_GLOBAL, { baseUrl: "https://vikabase.com" });
    expect(resolveVikaBaseClientConfig({ baseUrl: "http://localhost:4010" })).toMatchObject({
      baseUrl: "http://localhost:4010",
      connection: { mode: "local" },
    });
  });

  it("restores the Cloud Space and preview settings when DSH passes no client config", () => {
    const host = resolveConfig({
      baseUrl: "https://vikabase.com",
      spaceId: "selected-space",
      serverName: "cloud-vikabase",
      changeRequestIframe: { enabled: false },
      confirmations: { review: false },
      liveRefresh: { pollIntervalMs: 45_000 },
    });
    vi.stubGlobal(VIKABASE_HOST_CONFIG_GLOBAL, toVikaBaseClientConfig(host));
    expect(resolveVikaBaseClientConfig({})).toMatchObject({
      baseUrl: "https://vikabase.com",
      spaceId: "selected-space",
      serverName: "cloud-vikabase",
      connection: { mode: "remote" },
      changeRequestIframe: { enabled: false },
      confirmations: { review: false },
      liveRefresh: { pollIntervalMs: 45_000 },
    });
  });

  it("keeps default local settings when the host bridge is absent", () => {
    vi.stubGlobal(VIKABASE_HOST_CONFIG_GLOBAL, undefined);
    expect(resolveVikaBaseClientConfig({})).toEqual(resolveConfig({}));
  });
});
