import { getServerSession } from "next-auth";
import { authOptions } from "@/app/utils/auth-helpers";
import { redirectToLogin } from "@/lib/auth-redirect";
import DashboardHome from "@/components/dashboard/home-view";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    await redirectToLogin();
  }

  return <DashboardHome />;
}
