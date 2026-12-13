/** Allow only same-site relative paths as post-login destinations. */
export function safeCallbackUrl(
  value: string | null | undefined,
  fallback = "/dashboard"
) {
  if (!value) return fallback;
  if (!value.startsWith("/") || value.startsWith("//")) return fallback;
  if (value.includes("\\") || value.includes("\n") || value.includes("\r")) {
    return fallback;
  }
  return value;
}
