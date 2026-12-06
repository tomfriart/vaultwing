/**
 * Elements the autofill scripts can act on. Hidden inputs are left out, since nothing is ever
 * filled into them.
 */
const FIELD_SELECTOR = 'input:not([type="hidden"]), textarea, select';

/**
 * Indicates whether an element may hold a field the autofill scripts care about: it is a field,
 * contains one, or is a custom element or shadow host whose fields a plain query cannot see.
 */
function mayHoldField(element: Element): boolean {
  if (element.matches(FIELD_SELECTOR) || isPossibleFieldHost(element)) {
    return true;
  }

  if (element.querySelector(FIELD_SELECTOR) !== null) {
    return true;
  }

  const descendants = element.getElementsByTagName("*");
  for (let index = 0; index < descendants.length; index++) {
    if (isPossibleFieldHost(descendants[index])) {
      return true;
    }
  }

  return false;
}

function isPossibleFieldHost(element: Element): boolean {
  return element.localName.includes("-") || element.shadowRoot != null;
}

/**
 * Requests the autofill scripts for this frame only once the frame could use them.
 *
 * The top-level page asks right away: the inline menu and the save-login notification are drawn
 * there, whatever frame the field is in. A sub-frame asks once it holds a field, or anything that
 * may hide one in a shadow root, or once something in it takes the focus. Ad, tracking and media
 * frames usually hold none, so they no longer load and run the full autofill scripts.
 *
 * @param win - The frame's window.
 * @param requestInjection - Asks the background to inject the autofill scripts into this frame.
 */
export function setupLazyAutofillInjection(win: Window, requestInjection: () => void): void {
  if (win.self === win.top) {
    requestInjection();
    return;
  }

  const doc = win.document;
  let requested = false;

  const request = () => {
    if (requested) {
      return;
    }
    requested = true;
    observer.disconnect();
    doc.removeEventListener("focusin", request, true);
    doc.removeEventListener("DOMContentLoaded", checkDocument);
    requestInjection();
  };

  const checkDocument = () => {
    if (doc.documentElement && mayHoldField(doc.documentElement)) {
      request();
    }
  };

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE && mayHoldField(node as Element)) {
          request();
          return;
        }
      }
    }
  });

  observer.observe(doc, { childList: true, subtree: true });
  doc.addEventListener("focusin", request, true);
  doc.addEventListener("DOMContentLoaded", checkDocument);
  checkDocument();
}
