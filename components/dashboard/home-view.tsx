"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useBilling } from "@/components/dashboard/billing-context";
import { CheckoutNotice } from "@/components/dashboard/checkout-notice";
import {
  DashButton,
  PageHeading,
  PlanCard,
  pendingDetail,
  subscriptionDetail,
} from "@/components/dashboard/plan-rows";

export default function DashboardHome() {
  return (
    <Suspense fallback={<p className="font-body text-sm text-[#6B615B]">Loading your account...</p>}>
      <HomeContent />
    </Suspense>
  );
}

function HomeContent() {
  const billing = useBilling();
  const checkout = useCheckoutStatus();
  const pending = billing.pending[0];
  const active = billing.subscriptions;
  const paymentJustReceived = checkout === "success";

  return (
    <div className="max-w-3xl">
      <PageHeading
        title="Dashboard"
        lede="Your Bunker account, and any subscription still waiting for payment."
      />
      <CheckoutNotice />
      {billing.loading ? <p className="font-body text-sm text-[#6B615B]">Loading your account...</p> : null}
      {billing.error ? (
        <p className="mb-6 rounded-[2px] bg-[#F8E8E4] px-4 py-3 font-body text-sm text-[#8C3A2F]">
          {billing.error}
        </p>
      ) : null}

      {!billing.loading && pending ? (
        <section className="mb-8">
          <h2 className="mb-3 font-heading text-sm font-semibold text-[#1A1614]">
            {paymentJustReceived ? "Confirming payment" : "Payment still to do"}
          </h2>
          <PlanCard
            title={pending.name}
            detail={
              paymentJustReceived
                ? "Payment received. This plan will show as active once Stripe confirms it."
                : `${pendingDetail(pending)}. Your account is ready. Payment is the remaining step.`
            }
            action={
              paymentJustReceived ? (
                <DashButton variant="secondary" onClick={billing.refresh}>
                  Refresh
                </DashButton>
              ) : (
                <DashButton
                  onClick={() => billing.subscribe(pending.id)}
                  disabled={billing.subscribingId === pending.id}
                >
                  {billing.subscribingId === pending.id
                    ? "Continuing..."
                    : "Set up payment"}
                </DashButton>
              )
            }
          />
          {billing.pending.length > 1 ? (
            <p className="mt-3 font-body text-sm text-[#6B615B]">
              <Link href="/dashboard/subscriptions" className="text-[#D2552B] underline">
                View all subscriptions
              </Link>
            </p>
          ) : null}
        </section>
      ) : null}

      {!billing.loading && active.length > 0 ? (
        <section>
          <h2 className="mb-3 font-heading text-sm font-semibold text-[#1A1614]">
            {active.length === 1 ? "Your subscription" : "Your subscriptions"}
          </h2>
          <div className="flex flex-col gap-3">
            {active.map((sub) => (
              <PlanCard
                key={sub.stripeSubscriptionId}
                title={billing.productName(sub.productId)}
                detail={subscriptionDetail(sub, billing.productPrice(sub.productId))}
                status={sub.status}
                action={
                  <DashButton
                    variant="secondary"
                    onClick={billing.manageBilling}
                    disabled={billing.managingBilling}
                  >
                    {billing.managingBilling ? "Opening..." : "Payment method and invoices"}
                  </DashButton>
                }
              />
            ))}
          </div>
        </section>
      ) : null}

      {!billing.loading && !billing.error && !pending && active.length === 0 ? (
        <div className="max-w-lg py-10">
          <h2 className="font-heading text-xl font-bold text-[#1A1614]">
            Nothing to set up
          </h2>
          <p className="mt-3 font-body text-[15px] leading-relaxed text-[#4A4440]">
            When you open a package link, it shows up here so you can finish
            payment.
          </p>
          <div className="mt-6">
            <DashButton href="/contact">Get in contact</DashButton>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function useCheckoutStatus() {
  const searchParams = useSearchParams();
  const checkout = searchParams.get("checkout");
  const legacy = searchParams.get("new_subscription");
  return (
    checkout ||
    (legacy === "success" ? "success" : legacy === "failed" ? "cancelled" : null)
  );
}
