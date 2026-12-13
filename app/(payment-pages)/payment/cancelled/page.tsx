import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/utils/auth-helpers";

export default async function PaymentCancelledPage() {
  const session = await getServerSession(authOptions);
  const destination = "/dashboard?checkout=cancelled";
  if (!session) {
    redirect(`/auth/login?callbackUrl=${encodeURIComponent(destination)}`);
  }
  redirect(destination);
}
