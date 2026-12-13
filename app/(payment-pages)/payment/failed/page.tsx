import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/utils/auth-helpers";

export default async function PaymentFailedPage() {
  const session = await getServerSession(authOptions);
  const destination = "/dashboard?checkout=failed";
  if (!session) {
    redirect(`/auth/login?callbackUrl=${encodeURIComponent(destination)}`);
  }
  redirect(destination);
}
