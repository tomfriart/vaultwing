/**
 * True if `autoCompleteType` includes `token` as a space-separated autocomplete token.
 * Handles compound tokens such as `section-login current-password`.
 *
 * Kept free of imports so that content scripts can use it without bundling background services.
 *
 * @param autoCompleteType - The value of an element's autocomplete attribute.
 * @param token - The token to look for.
 */
export function autoCompleteTypeIncludesToken(
  autoCompleteType: string | null | undefined,
  token: string,
): boolean {
  if (autoCompleteType == null || typeof autoCompleteType !== "string") {
    return false;
  }

  const normalizedToken = token.trim().toLowerCase();
  if (!normalizedToken) {
    return false;
  }

  const parts = autoCompleteType.trim().toLowerCase().split(/\s+/);
  return parts.includes(normalizedToken);
}
