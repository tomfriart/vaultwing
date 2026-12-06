import { Urls } from "@bitwarden/common/platform/abstractions/environment.service";
import { SelfHostedEnvironment } from "@bitwarden/common/platform/services/default-environment.service";

/**
 * A self-hosted environment that never falls back to Bitwarden's cloud. A URL that is not set,
 * and cannot be derived from the base or web vault URL, resolves to an empty string rather than
 * to the bitwarden.com default, so the extension only ever talks to the user's own server.
 *
 * With no URLs at all it stands for a server that has not been set up yet.
 */
export class SelfHostedOnlyEnvironment extends SelfHostedEnvironment {
  constructor(private readonly serverUrls: Urls = {}) {
    super(serverUrls);
  }

  /**
   * Indicates whether any server URL is set.
   */
  isConfigured(): boolean {
    return hasServerUrls(this.serverUrls);
  }

  getWebVaultUrl() {
    return this.resolveUrl("webVault", "");
  }

  getApiUrl() {
    return this.resolveUrl("api", "/api");
  }

  getEventsUrl() {
    return this.resolveUrl("events", "/events");
  }

  getIconsUrl() {
    return this.resolveUrl("icons", "/icons");
  }

  getIdentityUrl() {
    return this.resolveUrl("identity", "/identity");
  }

  getNotificationsUrl() {
    return this.resolveUrl("notifications", "/notifications");
  }

  getHostname() {
    return this.getWebVaultUrl() ? super.getHostname() : "";
  }

  private resolveUrl(key: keyof Urls, baseSuffix: string): string {
    const url = this.serverUrls[key];
    if (url) {
      return url;
    }

    const base = this.serverUrls.base || this.serverUrls.webVault;
    return base ? base + baseSuffix : "";
  }
}

/**
 * Indicates whether any of the URLs that locate a server is set.
 *
 * @param urls - The URLs to check.
 */
export function hasServerUrls(urls: Urls | null | undefined): boolean {
  if (urls == null) {
    return false;
  }

  return [
    urls.base,
    urls.webVault,
    urls.api,
    urls.identity,
    urls.icons,
    urls.notifications,
    urls.events,
  ].some((url) => url != null && url !== "");
}
