"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSession } from "next-auth/react";
import { signIn } from "next-auth/react";
import { ArrowRight, Check } from "lucide-react";
import * as z from "zod";
import FAQWrapper from "@/components/faqs/wrapper";
import { FieldError, FormLabel, formControlClass } from "@/components/forms/field-styles";
import { HOSTING_FAQ } from "@/components/subscriptions/hosting-content";
import { serverUrl } from "@/config";
import { clearRememberedProductId, rememberProductId } from "@/lib/product-intent";
import { cn } from "@/lib/utils";

const formSchema = z
  .object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FormValues = z.infer<typeof formSchema>;

export type SignedInVisitor = {
  email: string;
  firstName?: string;
};

type SubscriptionSignupProps = {
  slug: string;
  title: string;
  intro: string;
  formIntro: string;
  amount: string;
  currency: string;
  productId: string;
  included: string[];
  showFaq: boolean;
  signedIn: SignedInVisitor | null;
};

function priceParts(amount: string, currency: string) {
  const code = currency.toUpperCase();
  const symbol = code === "USD" ? "$" : code === "EUR" ? "€" : "£";
  const cleaned = amount.replace(/[^0-9.]/g, "");
  const numeric = Number(cleaned);
  const value = Number.isFinite(numeric)
    ? Number.isInteger(numeric)
      ? String(numeric)
      : numeric.toFixed(2)
    : amount || "0";
  return { symbol, value };
}

export default function SubscriptionSignup({
  slug,
  title,
  intro,
  formIntro,
  amount,
  currency,
  productId,
  included,
  showFaq,
  signedIn,
}: SubscriptionSignupProps) {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const price = priceParts(amount, currency);
  const email = session?.user?.email || signedIn?.email || "";
  const isSignedIn = Boolean(email);
  const loginHref = `/auth/login?callbackUrl=${encodeURIComponent(`/subscriptions/${slug}`)}`;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    if (productId) rememberProductId(productId);
  }, [productId]);

  useEffect(() => {
    if (!productId || !session?.accessToken) return;
    let cancelled = false;

    const saveProduct = async () => {
      try {
        const res = await fetch(
          `${serverUrl}/api/api-users/add-stripe-product-default`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session.accessToken}`,
            },
            body: JSON.stringify({ productId }),
          }
        );
        if (res.ok && !cancelled) clearRememberedProductId();
      } catch {
        // Leave localStorage in place so the dashboard can retry.
      }
    };

    void saveProduct();
    return () => {
      cancelled = true;
    };
  }, [productId, session?.accessToken]);

  const onRegister = async (values: FormValues) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `${serverUrl}/api/api-users/register-and-subscribe`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...values, productId }),
        }
      );
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Something went wrong with registration.");
      }

      const signInResult = await signIn("credentials", {
        redirect: false,
        email: values.email.trim(),
        password: values.password,
      });

      if (signInResult?.error || !signInResult?.ok) {
        throw new Error(
          "Your account was created, but sign-in failed. Sign in to finish payment."
        );
      }

      if (!data.url) {
        throw new Error("Could not retrieve the payment link.");
      }

      window.location.assign(data.url);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An unexpected error occurred.");
      setLoading(false);
    }
  };

  const onContinue = async () => {
    if (!session?.accessToken || !productId) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${serverUrl}/api/api-subscriptions/add-new`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.accessToken}`,
        },
        body: JSON.stringify({ productId }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.message || "Could not start payment.");
      }
      window.location.assign(data.url);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An unexpected error occurred.");
      setLoading(false);
    }
  };

  const busy = isSubmitting || loading;
  const paymentReady = Boolean(productId) && status !== "loading" && Boolean(session?.accessToken);

  return (
    <>
      <section className="relative overflow-hidden bg-[#1A1614] pb-[100px] text-[#FFF6F1] lg:pb-[200px]">
        <Image
          src="/pricing/bunker-mark.svg"
          alt=""
          width={260}
          height={246}
          aria-hidden="true"
          className="pointer-events-none absolute top-[60px] -right-[90px] w-[260px] opacity-[0.05] xl:hidden"
        />
        <Image
          src="/pricing/bunker-mark.svg"
          alt=""
          width={460}
          height={434}
          aria-hidden="true"
          className="pointer-events-none absolute top-10 -right-[100px] hidden w-[460px] opacity-[0.05] xl:block"
        />
        <div className="relative container mx-auto flex flex-col gap-3.5 px-5 pt-7 xl:grid xl:grid-cols-[minmax(0,1fr)_380px] xl:items-end xl:gap-24 xl:px-12 xl:pt-20">
          <div className="flex max-w-[600px] flex-col gap-3.5 xl:gap-5">
            <h1 className="font-heading text-[2rem] leading-[1.1] font-bold tracking-[-0.02em] xl:text-[3.5rem] xl:leading-[1.06] xl:tracking-[-0.025em]">
              {title}
            </h1>
            {intro ? (
              <p className="font-body text-base leading-[1.6] text-[#D9CFC9] xl:text-[19px]">
                {intro}
              </p>
            ) : null}
          </div>
          <div className="pt-4 xl:pt-0">
            <p className="flex items-baseline gap-2">
              <span className="font-heading text-[2.75rem] leading-none font-bold tracking-[-0.02em] text-[#FA7D54] xl:text-[4rem] xl:tracking-[-0.03em]">
                {price.symbol}
                {price.value}
              </span>
              <span className="font-body text-[15px] text-[#E6DCD6] xl:text-[17px]">
                per month
              </span>
            </p>
          </div>
        </div>
      </section>

      <div className="relative z-10 flex flex-col bg-[#FFF6F1]">
        <div className="container mx-auto -mt-[60px] grid grid-cols-1 items-start gap-7 px-4 pb-8 lg:-mt-[130px] xl:grid-cols-[minmax(0,1fr)_400px] xl:gap-8 xl:px-12 xl:pb-28">
          <div className="rounded-[2px] bg-white shadow-[0_30px_60px_-30px_rgba(31,26,23,0.45)] xl:shadow-[0_40px_80px_-40px_rgba(31,26,23,0.45)]">
            {isSignedIn ? (
              <SignedInCard
                email={email}
                priceLabel={`${price.symbol}${price.value}`}
                error={error}
                busy={busy}
                ready={paymentReady}
                missingProduct={!productId}
                onContinue={onContinue}
              />
            ) : (
              <form onSubmit={handleSubmit(onRegister)}>
                <div className="flex flex-col gap-[18px] px-5 py-7 xl:gap-8 xl:px-16 xl:pt-14 xl:pb-12">
                  <div className="flex flex-col gap-2.5">
                    <h2 className="font-heading text-[23px] leading-[1.2] font-bold text-[#1A1614] xl:text-[28px]">
                      Create your account
                    </h2>
                    <p className="font-body text-[15px] leading-[1.6] text-[#4A4440]">
                      {formIntro}
                    </p>
                    <p className="font-body text-[15px] leading-[1.6] text-[#4A4440]">
                      Already have an account?{" "}
                      <Link
                        href={loginHref}
                        className="font-semibold text-[#D2552B] underline"
                      >
                        Sign in
                      </Link>
                    </p>
                  </div>
                  <div className="flex flex-col gap-[22px]">
                    <Field
                      id="firstName"
                      label="First name"
                      autoComplete="given-name"
                      error={errors.firstName?.message}
                      registration={register("firstName")}
                    />
                    <Field
                      id="lastName"
                      label="Last name"
                      autoComplete="family-name"
                      error={errors.lastName?.message}
                      registration={register("lastName")}
                    />
                    <Field
                      id="email"
                      label="Email"
                      type="email"
                      autoComplete="email"
                      error={errors.email?.message}
                      registration={register("email")}
                    />
                    <Field
                      id="password"
                      label="Password"
                      type="password"
                      autoComplete="new-password"
                      error={errors.password?.message}
                      registration={register("password")}
                    />
                    <Field
                      id="confirmPassword"
                      label="Confirm password"
                      type="password"
                      autoComplete="new-password"
                      error={errors.confirmPassword?.message}
                      registration={register("confirmPassword")}
                    />
                  </div>
                  {error ? <FormAlert message={error} loginHref={loginHref} /> : null}
                </div>
                <div className="flex flex-col gap-4 border-t border-[#F0E2D9] px-5 py-6 xl:flex-row xl:items-center xl:justify-between xl:px-16">
                  <p className="order-2 text-center font-body text-[13px] leading-normal text-[#6B615B] xl:order-1 xl:text-left xl:text-sm">
                    By registering you agree to our{" "}
                    <Link
                      href="/legal/privacy-policy"
                      className="text-[#D2552B] underline"
                    >
                      privacy policy
                    </Link>
                    .
                  </p>
                  <button
                    type="submit"
                    disabled={busy || !productId}
                    className="order-1 inline-flex h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-[2px] bg-[#FA7D54] font-heading text-base font-semibold text-[#1F1A17] transition-colors hover:bg-[#FF946F] disabled:cursor-not-allowed disabled:opacity-60 xl:order-2 xl:h-[60px] xl:w-auto xl:px-7"
                  >
                    {busy ? "Registering..." : "Register and set up"}
                    {busy ? null : (
                      <ArrowRight
                        className="hidden size-[18px] xl:block"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          <aside className="overflow-hidden rounded-[2px] border border-[#F0E2D9] bg-white shadow-[0_30px_60px_-30px_rgba(31,26,23,0.45)] xl:shadow-[0_40px_80px_-40px_rgba(31,26,23,0.45)]">
            <div className="relative overflow-hidden bg-[#1F1A17] px-[18px] py-4 text-[#FFF6F1] xl:px-7 xl:py-6">
              <Image
                src="/pricing/bunker-mark.svg"
                alt=""
                width={140}
                height={132}
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 hidden w-[140px] opacity-[0.09] xl:block"
              />
              <h2 className="relative font-heading text-[17px] font-bold xl:text-xl">
                What&apos;s included
              </h2>
            </div>
            {included.length > 0 ? (
              <ul className="px-[18px] py-1 xl:px-7 xl:py-2">
                {included.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 border-b border-[#F5EDE8] py-[11px] font-body text-sm leading-snug text-[#1A1614] xl:gap-3 xl:py-[13px] xl:text-[15px]"
                  >
                    <Check
                      className="size-3.5 shrink-0 text-[#D2552B] xl:size-4"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="flex items-baseline justify-between px-[18px] pt-3 pb-[18px] xl:px-7 xl:pt-[18px] xl:pb-[26px]">
              <span className="font-heading text-sm font-semibold xl:text-[15px]">
                Monthly price
              </span>
              <span className="font-heading text-[26px] leading-none font-bold tracking-[-0.02em] text-[#D2552B] xl:text-4xl">
                {price.symbol}
                {price.value}
                <span className="ml-1.5 font-body text-[13px] font-medium tracking-normal text-[#6B615B] xl:text-sm">
                  per month
                </span>
              </span>
            </div>
          </aside>
        </div>
      </div>

      {showFaq ? (
        <FAQWrapper
          faqs={HOSTING_FAQ}
          heading="Frequently asked questions"
          subheading="Answers to common questions about our hosting and maintenance subscription."
          overline=""
          contactNote="Speak to Paul directly. No call centres, no account handlers."
          ctaHref="/contact"
        />
      ) : null}
    </>
  );
}

function Field({
  id,
  label,
  type = "text",
  autoComplete,
  error,
  registration,
}: {
  id: string;
  label: string;
  type?: string;
  autoComplete: string;
  error?: string;
  registration: UseFormRegisterReturn;
}) {
  return (
    <div className="flex flex-col gap-2">
      <FormLabel htmlFor={id} required>
        {label}
      </FormLabel>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        required
        aria-invalid={error ? "true" : "false"}
        className={cn(formControlClass, "outline-none", error && "border-[#C45C4A]")}
        {...registration}
      />
      <FieldError message={error} />
    </div>
  );
}

function FormAlert({ message, loginHref }: { message: string; loginHref: string }) {
  const alreadyRegistered = /already registered/i.test(message);
  return (
    <div className="rounded-[2px] bg-[#F8E8E4] px-4 py-3 font-body text-sm text-[#8C3A2F]">
      <p>{message}</p>
      {alreadyRegistered ? (
        <p className="mt-2">
          <Link href={loginHref} className="font-semibold underline">
            Sign in to continue
          </Link>
        </p>
      ) : null}
    </div>
  );
}

function SignedInCard({
  email,
  priceLabel,
  error,
  busy,
  ready,
  missingProduct,
  onContinue,
}: {
  email: string;
  priceLabel: string;
  error: string | null;
  busy: boolean;
  ready: boolean;
  missingProduct: boolean;
  onContinue: () => void;
}) {
  return (
    <div className="flex flex-col gap-6 px-5 py-7 xl:px-16 xl:py-14">
      <div className="flex flex-col gap-2.5">
        <h2 className="font-heading text-[23px] leading-[1.2] font-bold text-[#1A1614] xl:text-[28px]">
          Set up your payment
        </h2>
        <p className="font-body text-[15px] leading-[1.6] text-[#4A4440]">
          You&apos;re signed in as {email}. Your account is ready. Continue to
          pay {priceLabel} per month.
        </p>
      </div>
      {missingProduct ? (
        <FormAlert
          message="This package is missing a product. Get in contact and we will send you the right link."
          loginHref="/contact"
        />
      ) : null}
      {error ? <FormAlert message={error} loginHref="/dashboard" /> : null}
      <button
        type="button"
        onClick={onContinue}
        disabled={busy || !ready || missingProduct}
        className="inline-flex h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-[2px] bg-[#FA7D54] font-heading text-base font-semibold text-[#1F1A17] transition-colors hover:bg-[#FF946F] disabled:cursor-not-allowed disabled:opacity-60 xl:h-[60px] xl:w-auto xl:self-start xl:px-7"
      >
        {busy ? "Continuing..." : "Continue to payment"}
        {busy ? null : <ArrowRight className="size-[18px]" aria-hidden="true" />}
      </button>
      <p className="font-body text-sm text-[#6B615B]">
        <Link href="/dashboard" className="text-[#D2552B] underline">
          Go to your account
        </Link>{" "}
        if you want to finish this later.
      </p>
    </div>
  );
}
