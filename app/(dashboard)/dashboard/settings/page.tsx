import { getServerSession } from "next-auth";
import { authOptions } from "@/app/utils/auth-helpers";
import { redirectToLogin } from "@/lib/auth-redirect";

export default async function SettingsPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    await redirectToLogin();
    return null;
  }

  const user = session.user;

  return (
    <div className="max-w-3xl">
      <h1 className="font-heading text-[1.75rem] leading-[1.15] font-bold tracking-[-0.02em] text-[#1A1614] xl:text-[2rem]">
        Account
      </h1>
      <p className="mt-2 max-w-xl font-body text-[15px] leading-relaxed text-[#4A4440]">
        The name and email on your Bunker account.
      </p>
      <dl className="mt-8 divide-y divide-[#F0E2D9] rounded-[2px] border border-[#F0E2D9] bg-white">
        <AccountRow label="First name" value={user.firstName || "—"} />
        <AccountRow label="Last name" value={user.lastName || "—"} />
        <AccountRow label="Email" value={user.email || "—"} />
      </dl>
    </div>
  );
}

function AccountRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 px-5 py-4 sm:grid-cols-[160px_minmax(0,1fr)] sm:items-center">
      <dt className="font-heading text-sm font-semibold text-[#6B615B]">{label}</dt>
      <dd className="font-body text-[15px] text-[#1A1614]">{value}</dd>
    </div>
  );
}
