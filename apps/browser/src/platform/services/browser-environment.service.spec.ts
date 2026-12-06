import { mock } from "jest-mock-extended";
import { firstValueFrom } from "rxjs";

import { Region } from "@bitwarden/common/platform/abstractions/environment.service";
import { LogService } from "@bitwarden/common/platform/abstractions/log.service";
import {
  EnvironmentUrls,
  GLOBAL_ENVIRONMENT_KEY,
} from "@bitwarden/common/platform/services/default-environment.service";
import { FakeStateProvider, mockAccountServiceWith } from "@bitwarden/common/spec";
import { UserId } from "@bitwarden/common/types/guid";

import { BrowserEnvironmentService } from "./browser-environment.service";
import { hasServerUrls, SelfHostedOnlyEnvironment } from "./self-hosted-only-environment";

describe("BrowserEnvironmentService", () => {
  let stateProvider: FakeStateProvider;
  let sut: BrowserEnvironmentService;

  beforeEach(() => {
    const accountService = mockAccountServiceWith("00000000-0000-1000-a000-000000000001" as UserId);
    accountService.activeAccountSubject.next(null);
    stateProvider = new FakeStateProvider(accountService);
    sut = new BrowserEnvironmentService(mock<LogService>(), stateProvider, accountService);
  });

  const setGlobalState = (region: Region | null, urls: Partial<EnvironmentUrls> | null) => {
    stateProvider.global.getFake(GLOBAL_ENVIRONMENT_KEY).stateSubject.next({
      region,
      urls: urls == null ? null : Object.assign(new EnvironmentUrls(), urls),
    });
  };

  it("offers no cloud regions", () => {
    expect(sut.availableRegions()).toEqual([]);
  });

  it("does not resolve to Bitwarden's cloud when no server is set", async () => {
    setGlobalState(null, null);

    const env = await firstValueFrom(sut.environment$);

    expect(env.getRegion()).toBe(Region.SelfHosted);
    expect(env.isCloud()).toBe(false);
    expect(env.getApiUrl()).toBe("");
    expect(env.getIdentityUrl()).toBe("");
    expect(env.getWebVaultUrl()).toBe("");
    expect(env.getHostname()).toBe("");
    expect((env as SelfHostedOnlyEnvironment).isConfigured()).toBe(false);
  });

  it.each([Region.US, Region.EU])(
    "treats a stored %s cloud region as a server that is not set up",
    async (region) => {
      setGlobalState(region, null);

      const env = await firstValueFrom(sut.environment$);

      expect(env.getRegion()).toBe(Region.SelfHosted);
      expect(env.getApiUrl()).toBe("");
      expect(JSON.stringify(env.getUrls())).not.toContain("bitwarden");
    },
  );

  it("uses the self-hosted server's URLs", async () => {
    setGlobalState(Region.SelfHosted, { base: "https://vault.example.com" });

    const env = await firstValueFrom(sut.environment$);

    expect(env.getApiUrl()).toBe("https://vault.example.com/api");
    expect(env.getIdentityUrl()).toBe("https://vault.example.com/identity");
    expect(env.getWebVaultUrl()).toBe("https://vault.example.com");
    expect(env.getHostname()).toBe("vault.example.com");
    expect((env as SelfHostedOnlyEnvironment).isConfigured()).toBe(true);
  });

  it("stores a self-hosted server that the dialog saves", async () => {
    await sut.setEnvironment(Region.SelfHosted, { base: "https://vault.example.com" });

    const env = await firstValueFrom(sut.environment$);

    expect(env.getApiUrl()).toBe("https://vault.example.com/api");
  });

  it("stores no server when asked for a cloud region", async () => {
    await sut.setEnvironment(Region.EU);

    const env = await firstValueFrom(sut.environment$);

    expect(env.getApiUrl()).toBe("");
  });
});

describe("SelfHostedOnlyEnvironment", () => {
  it("derives unset URLs from the web vault URL", () => {
    const env = new SelfHostedOnlyEnvironment({ webVault: "https://vault.example.com" });

    expect(env.getApiUrl()).toBe("https://vault.example.com/api");
    expect(env.getNotificationsUrl()).toBe("https://vault.example.com/notifications");
  });

  it("never falls back to Bitwarden's cloud for a URL it cannot derive", () => {
    const env = new SelfHostedOnlyEnvironment({ api: "https://api.example.com" });

    expect(env.getApiUrl()).toBe("https://api.example.com");
    expect(env.getIdentityUrl()).toBe("");
    expect(env.getIconsUrl()).toBe("");
    expect(env.getWebVaultUrl()).toBe("");
  });
});

describe("hasServerUrls", () => {
  it.each([null, undefined, {}, { base: "" }, { keyConnector: "https://kc.example.com" }])(
    "is false for %p",
    (urls) => {
      expect(hasServerUrls(urls)).toBe(false);
    },
  );

  it("is true when a server URL is set", () => {
    expect(hasServerUrls({ identity: "https://id.example.com" })).toBe(true);
  });
});
