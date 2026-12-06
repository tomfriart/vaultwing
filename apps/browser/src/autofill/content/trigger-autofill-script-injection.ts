import { setupLazyAutofillInjection } from "./lazy-autofill-injection";

(function () {
  setupLazyAutofillInjection(globalThis.window, () => {
    void chrome.runtime.sendMessage({ command: "triggerAutofillScriptInjection" });
  });
})();
