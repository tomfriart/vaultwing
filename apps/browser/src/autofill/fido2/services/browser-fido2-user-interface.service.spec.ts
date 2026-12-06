import { mock } from "jest-mock-extended";
import { Subject } from "rxjs";

import { AuthService } from "@bitwarden/common/auth/abstractions/auth.service";
import { AuthenticationStatus } from "@bitwarden/common/auth/enums/authentication-status";

import { flushPromises } from "../../../autofill/spec/testing-utils";
import { BrowserApi } from "../../../platform/browser/browser-api";
// FIXME (PM-22628): Popup imports are forbidden in background
// eslint-disable-next-line no-restricted-imports
import { openFido2Popout } from "../../../vault/popup/utils/vault-popout-window";

import {
  BrowserFido2Message,
  BrowserFido2ParentWindowReference,
  BrowserFido2UserInterfaceService,
  didRequestOpenPopout,
} from "./browser-fido2-user-interface.service";

jest.mock("../../../vault/popup/utils/vault-popout-window", () => ({
  openFido2Popout: jest.fn(),
  closeFido2Popout: jest.fn(),
}));

describe("BrowserFido2UserInterfaceService", () => {
  let messages$: Subject<BrowserFido2Message>;
  let authService: ReturnType<typeof mock<AuthService>>;
  let tab: BrowserFido2ParentWindowReference;
  let service: BrowserFido2UserInterfaceService;

  beforeEach(() => {
    messages$ = new Subject();
    jest.spyOn(BrowserApi, "messageListener$").mockReturnValue(messages$);
    jest.spyOn(BrowserApi, "sendMessage").mockImplementation();
    jest.spyOn(BrowserApi, "tabSendMessageData").mockResolvedValue();
    jest.mocked(openFido2Popout).mockResolvedValue(789);
    authService = mock<AuthService>();
    tab = { ...mock<chrome.tabs.Tab>({ id: 123, windowId: 456 }), requestFrameUrl: undefined };
    service = new BrowserFido2UserInterfaceService(authService);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe("didRequestOpenPopout", () => {
    it("is false for a request whose session never opened the popout", async () => {
      authService.getAuthStatus.mockResolvedValue(AuthenticationStatus.Unlocked);
      const session = await service.newSession(false, tab);

      await session.ensureUnlockedVault();

      expect(openFido2Popout).not.toHaveBeenCalled();
      expect(didRequestOpenPopout(tab)).toBe(false);
    });

    it("is true once the request's session opens the popout", async () => {
      authService.getAuthStatus.mockResolvedValue(AuthenticationStatus.Locked);
      const session = await service.newSession(false, tab);

      void session.ensureUnlockedVault();
      await flushPromises();

      expect(openFido2Popout).toHaveBeenCalled();
      expect(didRequestOpenPopout(tab)).toBe(true);
    });

    it("does not carry over to another request from the same tab", async () => {
      authService.getAuthStatus.mockResolvedValue(AuthenticationStatus.Locked);
      const session = await service.newSession(false, tab);
      void session.ensureUnlockedVault();
      await flushPromises();

      const nextRequestTab: BrowserFido2ParentWindowReference = { ...tab };

      expect(didRequestOpenPopout(tab)).toBe(true);
      expect(didRequestOpenPopout(nextRequestTab)).toBe(false);
    });
  });
});
