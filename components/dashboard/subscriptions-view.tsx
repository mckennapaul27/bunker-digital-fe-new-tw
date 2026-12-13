"use client";

import Link from "next/link";
import { useBilling } from "@/components/dashboard/billing-context";
import { CheckoutNotice } from "@/components/dashboard/checkout-notice";
import {
  DashButton,
  PageHeading,
  PlanCard,
  pendingDetail,
  subscriptionDetail,
} from "@/components/dashboard/plan-rows";

export default function SubscriptionsView() {
  const billing = useBilling();

  return (
    <div className="max-w-3xl">
      <PageHeading
        title="Subscriptions"
        lede="Plans that are active, and any package still waiting for payment."
      />
      <CheckoutNotice />
      {billing.loading ? (
        <p className="font-body text-sm text-[#6B615B]">Loading subscriptions...</p>
      ) : null}
      {billing.error ? (
        <p className="mb-6 rounded-[2px] bg-[#F8E8E4] px-4 py-3 font-body text-sm text-[#8C3A2F]">
          {billing.error}
        </p>
      ) : null}

      {!billing.loading ? (
        <div className="flex flex-col gap-10">
          <section>
            <h2 className="mb-3 font-heading text-sm font-semibold text-[#1A1614]">
              Active
            </h2>
            {billing.subscriptions.length > 0 ? (
              <div className="flex flex-col gap-3">
                {billing.subscriptions.map((sub) => (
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
                        {billing.managingBilling
                          ? "Opening..."
                          : "Payment method and invoices"}
                      </DashButton>
                    }
                  />
                ))}
              </div>
            ) : (
              <p className="font-body text-sm text-[#6B615B]">
                No active subscription yet.
              </p>
            )}
          </section>

          <section>
            <h2 className="mb-3 font-heading text-sm font-semibold text-[#1A1614]">
              Ready to set up
            </h2>
            {billing.pending.length > 0 ? (
              <div className="flex flex-col gap-3">
                {billing.pending.map((product) => (
                  <PlanCard
                    key={product.id}
                    title={product.name}
                    detail={pendingDetail(product)}
                    action={
                      <DashButton
                        onClick={() => billing.subscribe(product.id)}
                        disabled={billing.subscribingId === product.id}
                      >
                        {billing.subscribingId === product.id
                          ? "Continuing..."
                          : "Continue to payment"}
                      </DashButton>
                    }
                  />
                ))}
              </div>
            ) : (
              <p className="font-body text-sm text-[#6B615B]">
                Nothing else is waiting.{" "}
                <Link href="/contact" className="text-[#D2552B] underline">
                  Get in contact
                </Link>{" "}
                if you were expecting a package.
              </p>
            )}
          </section>
        </div>
      ) : null}
    </div>
  );
}
