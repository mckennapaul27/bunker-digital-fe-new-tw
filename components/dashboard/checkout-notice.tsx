"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useBilling } from "@/components/dashboard/billing-context";

export function CheckoutNotice() {
  return (
    <Suspense fallback={null}>
      <Notice />
    </Suspense>
  );
}

function Notice() {
  const searchParams = useSearchParams();
  const { refresh } = useBilling();
  const checkout = searchParams.get("checkout");
  const legacy = searchParams.get("new_subscription");
  const status =
    checkout ||
    (legacy === "success" ? "success" : legacy === "failed" ? "cancelled" : null);

  useEffect(() => {
    if (status !== "success") return;
    const timer = window.setTimeout(() => refresh(), 2500);
    return () => window.clearTimeout(timer);
  }, [status, refresh]);

  if (status === "success") {
    return (
      <NoticeBox>
        Payment received. Your subscription will show here shortly. Refresh
        this page if it does not appear in a moment.
      </NoticeBox>
    );
  }

  if (status === "cancelled") {
    return (
      <NoticeBox>
        Payment was cancelled. Your account is ready, and you can set up
        payment whenever you want to start.
      </NoticeBox>
    );
  }

  if (status === "failed") {
    return (
      <NoticeBox>
        The payment did not go through. Your account is ready, and you can try
        again below.
      </NoticeBox>
    );
  }

  return null;
}

function NoticeBox({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-6 rounded-[2px] border border-[#F0E2D9] bg-white px-4 py-3 font-body text-sm leading-relaxed text-[#4A4440]">
      {children}
    </p>
  );
}
