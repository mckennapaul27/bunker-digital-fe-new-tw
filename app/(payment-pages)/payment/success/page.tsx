import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/utils/auth-helpers";

export default async function PaymentSuccessPage() {
  const session = await getServerSession(authOptions);
  const destination = "/dashboard?checkout=success";
  if (!session) {
    redirect(`/auth/login?callbackUrl=${encodeURIComponent(destination)}`);
  }
  redirect(destination);
}
