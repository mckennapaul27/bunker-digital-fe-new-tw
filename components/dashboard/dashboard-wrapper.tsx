"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { Menu, X } from "lucide-react";
import { BillingProvider } from "@/components/dashboard/billing-context";
import { cn } from "@/lib/utils";

const menuItems = [
  { title: "Dashboard", href: "/dashboard" },
  { title: "Subscriptions", href: "/dashboard/subscriptions" },
  { title: "Account", href: "/dashboard/settings" },
];

export default function DashboardWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BillingProvider>
      <Shell>{children}</Shell>
    </BillingProvider>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();
  const name =
    session?.user?.firstName || session?.user?.email?.split("@")[0] || "Account";

  return (
    <div className="flex min-h-screen bg-[#FFF6F1]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[212px] flex-col border-r border-[#EADBD1] bg-white xl:flex">
        <Brand />
        <Nav pathname={pathname} />
        <AccountFooter name={name} />
      </aside>

      <div className="flex min-h-screen min-w-0 flex-1 flex-col xl:pl-[212px]">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-[#EADBD1] bg-white px-4 xl:hidden">
          <Link href="/dashboard" className="flex items-center">
            <Image
              src="/bunker-digital-logo-dark.svg"
              alt="Bunker Digital"
              width={140}
              height={22}
              className="h-[22px] w-auto"
            />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid size-11 place-items-center text-[#1A1614]"
          >
            <Menu className="size-5" />
            <span className="sr-only">Open menu</span>
          </button>
        </header>

        {open ? (
          <div className="fixed inset-0 z-40 xl:hidden">
            <button
              type="button"
              aria-label="Close menu"
              className="absolute inset-0 bg-[#1A1614]/40"
              onClick={() => setOpen(false)}
            />
            <div className="relative flex h-full w-[240px] flex-col bg-white">
              <div className="flex items-center justify-between border-b border-[#EADBD1] px-2">
                <Brand />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="grid size-11 place-items-center"
                >
                  <X className="size-5" />
                  <span className="sr-only">Close menu</span>
                </button>
              </div>
              <Nav pathname={pathname} onNavigate={() => setOpen(false)} />
              <AccountFooter name={name} />
            </div>
          </div>
        ) : null}

        <div className="px-5 py-8 xl:px-10 xl:py-10">{children}</div>
      </div>
    </div>
  );
}

function Brand() {
  return (
    <Link href="/dashboard" className="flex items-center px-5 py-5">
      <Image
        src="/bunker-digital-logo-dark.svg"
        alt="Bunker Digital"
        width={148}
        height={24}
        className="h-6 w-auto"
      />
    </Link>
  );
}

function Nav({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <nav className="flex flex-1 flex-col gap-1 px-3">
      {menuItems.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "rounded-[2px] px-3 py-2 font-heading text-sm font-semibold transition-colors",
              active
                ? "bg-[#1F1A17] text-[#FFF6F1]"
                : "text-[#4A4440] hover:bg-[#FFF6F1] hover:text-[#1A1614]"
            )}
            aria-current={active ? "page" : undefined}
          >
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
}

function AccountFooter({ name }: { name: string }) {
  return (
    <div className="border-t border-[#EADBD1] px-5 py-4">
      <p className="truncate font-heading text-sm font-semibold text-[#1A1614]">
        {name}
      </p>
      <button
        type="button"
        onClick={() => signOut({ callbackUrl: "/auth/login" })}
        className="mt-1 cursor-pointer font-body text-sm text-[#6B615B] hover:text-[#1A1614]"
      >
        Log out
      </button>
    </div>
  );
}
