import { setupLazyAutofillInjection } from "./lazy-autofill-injection";

describe("setupLazyAutofillInjection", () => {
  let requestInjection: jest.Mock;

  const subFrame = () => ({ self: window, top: {}, document }) as unknown as Window;
  const flushMutations = () => new Promise((resolve) => setTimeout(resolve, 0));

  beforeEach(() => {
    requestInjection = jest.fn();
    document.body.innerHTML = "";
  });

  it("requests the scripts right away in the top-level page", () => {
    setupLazyAutofillInjection(window, requestInjection);

    expect(requestInjection).toHaveBeenCalledTimes(1);
  });

  it("does not request the scripts for a sub-frame without fields", async () => {
    document.body.innerHTML = '<div><img src="ad.png"><input type="hidden" name="t"></div>';

    setupLazyAutofillInjection(subFrame(), requestInjection);
    document.body.appendChild(document.createElement("p"));
    await flushMutations();

    expect(requestInjection).not.toHaveBeenCalled();
  });

  it.each([
    ["an input", '<form><input type="password"></form>'],
    ["a text area", "<textarea></textarea>"],
    ["a custom element", "<login-form></login-form>"],
  ])("requests the scripts for a sub-frame that already holds %s", (_label, html) => {
    document.body.innerHTML = html;

    setupLazyAutofillInjection(subFrame(), requestInjection);

    expect(requestInjection).toHaveBeenCalledTimes(1);
  });

  it("requests the scripts for a sub-frame that holds a shadow host", () => {
    document.body.appendChild(document.createElement("div")).attachShadow({ mode: "open" });

    setupLazyAutofillInjection(subFrame(), requestInjection);

    expect(requestInjection).toHaveBeenCalledTimes(1);
  });

  it("requests the scripts once a field is added to a sub-frame", async () => {
    setupLazyAutofillInjection(subFrame(), requestInjection);

    const wrapper = document.createElement("div");
    wrapper.innerHTML = '<input type="email">';
    document.body.appendChild(wrapper);
    await flushMutations();

    expect(requestInjection).toHaveBeenCalledTimes(1);
  });

  it("requests the scripts once something in a sub-frame takes the focus", () => {
    setupLazyAutofillInjection(subFrame(), requestInjection);

    document.dispatchEvent(new FocusEvent("focusin"));

    expect(requestInjection).toHaveBeenCalledTimes(1);
  });

  it("requests the scripts only once", async () => {
    setupLazyAutofillInjection(subFrame(), requestInjection);

    document.body.innerHTML = "<input>";
    await flushMutations();
    document.body.appendChild(document.createElement("textarea"));
    document.dispatchEvent(new FocusEvent("focusin"));
    await flushMutations();

    expect(requestInjection).toHaveBeenCalledTimes(1);
  });
});
