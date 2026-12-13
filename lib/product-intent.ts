/** Package page the visitor was sent to, kept until it is saved on their account. */
export const PRODUCT_ID_STORAGE_KEY = "productId";

export function rememberProductId(productId: string) {
  if (typeof window === "undefined" || !productId) return;
  localStorage.setItem(PRODUCT_ID_STORAGE_KEY, productId);
}

export function readRememberedProductId() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(PRODUCT_ID_STORAGE_KEY);
}

export function clearRememberedProductId() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(PRODUCT_ID_STORAGE_KEY);
}
