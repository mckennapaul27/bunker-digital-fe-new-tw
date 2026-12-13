import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { safeCallbackUrl } from "@/lib/safe-callback";

/** Send an anonymous visitor to login and bring them back to the page they wanted. */
export async function redirectToLogin() {
  const headerList = await headers();
  const pathname = headerList.get("x-pathname") || "/dashboard";
  const search = headerList.get("x-search") || "";
  const destination = safeCallbackUrl(`${pathname}${search}`);
  redirect(`/auth/login?callbackUrl=${encodeURIComponent(destination)}`);
}
