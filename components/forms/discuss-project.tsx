"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import toast, { Toaster } from "react-hot-toast";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useRef, useState, type FormEvent } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { cn } from "@/lib/utils";
import {
  showIfBlocked,
  SpamBlockedModal,
  useSpamBlockedModal,
} from "@/components/SpamBlockedModal";
import {
  FieldError,
  FormLabel,
  formControlClass,
  ReplyChoice,
  type ReplyMethod,
} from "@/components/forms/field-styles";

interface GTMEvent {
  event: string;
  [key: string]: unknown;
}

type WindowWithDataLayer = Window & {
  dataLayer: GTMEvent[];
};

declare const window: WindowWithDataLayer;

const services = [
  { value: "Custom website", detail: "New site or redesign" },
  { value: "Website management", detail: "Hosting, updates, changes" },
  { value: "Google Ads", detail: "Paid search campaigns" },
  { value: "Bing Ads", detail: "Microsoft Advertising" },
  { value: "Local SEO", detail: "Search, maps and Google Business" },
  { value: "Custom software", detail: "Portals, booking, automations" },
  { value: "Managed IT", detail: "Email, devices, security" },
] as const;

const budgets = [
  { value: "under-1k", label: "Under £1k" },
  { value: "1k-2.5k", label: "£1k – £2.5k" },
  { value: "2.5k-5k", label: "£2.5k – £5k" },
  { value: "5k-plus", label: "£5k +" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

const startTimes = [
  "As soon as possible",
  "Within 1 to 3 months",
  "3+ months",
  "Just exploring",
] as const;

const sources = [
  "Google search",
  "Bing",
  "AI Overview",
  "ChatGPT",
  "Gemini",
  "Claude",
  "Recommendation",
  "Bark",
  "Social media",
  "Other",
] as const;

const steps = ["Your needs", "Budget and timing", "Your details"] as const;

const formSchema = z.object({
  services: z.array(z.string()).min(1, "Pick at least one"),
  budget: z.enum(["under-1k", "1k-2.5k", "2.5k-5k", "5k-plus", "not-sure"], {
    message: "Choose a budget range",
  }),
  startTime: z.string().optional(),
  name: z.string().min(1, "Name is required"),
  companyName: z.string().min(1, "Company is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  message: z.string().optional(),
  howDidYouFindUs: z.string().optional(),
  preferredContact: z.enum(["email", "phone", "whatsapp"]).optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function DiscussProjectForm() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const blocked = useSpamBlockedModal();
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { services: [] },
  });

  const selectedServices = watch("services") || [];
  const budget = watch("budget");
  const startTime = watch("startTime");
  const preferredContact = watch("preferredContact");
  const budgetLabel = budgets.find((item) => item.value === budget)?.label;

  const focusHeading = () => {
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const goTo = (next: number) => {
    setStep(next);
    focusHeading();
  };

  const validateStep = async (index: number) => {
    if (index === 0) return trigger("services");
    if (index === 1) return trigger("budget");
    return true;
  };

  const continueStep = async () => {
    const valid = await validateStep(step);
    if (!valid || step >= 2) return;
    goTo(step + 1);
  };

  const openStep = async (index: number) => {
    if (index === step) return;
    if (index < step) {
      goTo(index);
      return;
    }
    const valid = await validateStep(step);
    if (valid && index === step + 1) goTo(index);
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step < 2) {
      await continueStep();
      return;
    }
    await handleSubmit(async (values) => {
      if (!recaptchaToken) {
        toast.error("Please complete the reCAPTCHA verification.");
        return;
      }
      setLoading(true);
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...values,
            formType: "discuss-project",
            recaptchaToken,
          }),
        });
        const data = await res.json();
        if (showIfBlocked(data, blocked.show)) {
          setRecaptchaToken(null);
          recaptchaRef.current?.reset();
          return;
        }
        if (!res.ok) throw new Error(data.message || "Something went wrong.");
        toast.success("Message sent successfully! We'll get back to you soon.");
        reset({ services: [] });
        setStep(0);
        setRecaptchaToken(null);
        recaptchaRef.current?.reset();
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "projectFormSubmission" });
      } catch (e: unknown) {
        toast.error(
          e instanceof Error ? e.message : "An unexpected error occurred.",
        );
        setRecaptchaToken(null);
        recaptchaRef.current?.reset();
      } finally {
        setLoading(false);
      }
    })(event);
  };

  const summary =
    step === 0
      ? `${selectedServices.length} selected`
      : step === 1
        ? `${selectedServices.length} ${selectedServices.length === 1 ? "service" : "services"}${budgetLabel ? ` · ${budgetLabel}` : ""}`
        : "Step 3 of 3";

  return (
    <>
      <noscript>
        <style>{`.discuss-inactive{display:flex !important}.discuss-no-js{display:inline-flex !important}`}</style>
      </noscript>
      <form onSubmit={onSubmit} className="flex flex-col">
        <div className="px-5 pt-5 lg:hidden">
          <div className="flex items-center justify-between gap-4">
            <p className="font-heading text-[15px] font-semibold text-[#1A1614]">
              {steps[step]}
            </p>
            <p className="text-[13px] text-[#6B615B]" aria-live="polite">
              Step {step + 1} of 3
            </p>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1" aria-hidden="true">
            {steps.map((label, index) => (
              <span
                key={label}
                className={cn(
                  "h-1 rounded-full",
                  index <= step ? "bg-[#FA7D54]" : "bg-[#F0E2D9]",
                )}
              />
            ))}
          </div>
        </div>
        <div
          className="hidden border-b border-[#F0E2D9] lg:grid lg:grid-cols-3"
          role="tablist"
          aria-label="Form steps"
        >
          {steps.map((label, index) => {
            const active = index === step;
            const done = index < step;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => openStep(index)}
                className="relative flex items-center gap-3 px-8 py-6 text-left"
              >
                <span
                  className={cn(
                    "grid size-[30px] place-items-center rounded-full font-heading text-[13px] font-bold",
                    active || done
                      ? "bg-[#FA7D54] text-[#1F1A17]"
                      : "bg-[#F0E2D9] text-[#6B615B]",
                  )}
                >
                  {index + 1}
                </span>
                <span
                  className={cn(
                    "font-heading text-[15px] font-semibold",
                    active || done ? "text-[#1A1614]" : "text-[#6B615B]",
                  )}
                >
                  {label}
                </span>
                <span
                  className={cn(
                    "absolute inset-x-0 -bottom-px h-[3px]",
                    active
                      ? "bg-[#FA7D54]"
                      : done
                        ? "bg-[#F7C3B0]"
                        : "bg-transparent",
                  )}
                />
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-6 px-5 py-6 lg:min-h-[420px] lg:gap-8 lg:px-14 lg:py-12">
          <fieldset
            className={cn(
              "flex flex-col gap-6",
              step === 0 ? "" : "discuss-inactive hidden",
            )}
          >
            <legend className="flex flex-col gap-1.5">
              <h2
                ref={step === 0 ? headingRef : undefined}
                tabIndex={-1}
                className="font-heading text-[21px] font-bold tracking-[-0.015em] text-[#1A1614] outline-none lg:text-[26px]"
              >
                What do you need help with?
              </h2>
              <span className="text-[15px] text-[#6B615B] mb-4">
                Pick as many as you like.
              </span>
            </legend>
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {services.map((service) => {
                const checked = selectedServices.includes(service.value);
                return (
                  <label
                    key={service.value}
                    className={cn(
                      "flex min-h-14 cursor-pointer items-center gap-3.5 rounded-[2px] border px-4 py-3.5 lg:min-h-16 lg:px-[18px]",
                      checked
                        ? "border-[#FA7D54] bg-[#FFF6F1]"
                        : "border-[#E0D3CA] bg-white",
                    )}
                  >
                    <input
                      type="checkbox"
                      value={service.value}
                      className="sr-only"
                      {...register("services")}
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid size-[22px] shrink-0 place-items-center rounded-[2px] border-[1.5px]",
                        checked
                          ? "border-[#FA7D54] bg-[#FA7D54] text-white"
                          : "border-[#C9BBB1] bg-white",
                      )}
                    >
                      {checked ? <Check className="size-3.5" /> : null}
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <span className="font-heading text-[15px] font-semibold text-[#1A1614]">
                        {service.value}
                      </span>
                      <span className="text-[13px] text-[#6B615B]">
                        {service.detail}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
            <FieldError message={errors.services?.message} />
          </fieldset>

          <fieldset
            className={cn(
              "flex flex-col gap-8",
              step === 1 ? "" : "discuss-inactive hidden",
            )}
          >
            <legend className="flex flex-col gap-1.5">
              <h2
                ref={step === 1 ? headingRef : undefined}
                tabIndex={-1}
                className="font-heading text-[21px] font-bold tracking-[-0.015em] text-[#1A1614] outline-none lg:text-[26px]"
              >
                Roughly what&apos;s your budget?
              </h2>
              <span className="text-[15px] text-[#6B615B] mb-4">
                This helps us understand your needs. It isn&apos;t a commitment.
              </span>
            </legend>
            <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-5">
              {budgets.map((item) => {
                const selected = budget === item.value;
                return (
                  <label
                    key={item.value}
                    className={cn(
                      "flex h-[52px] cursor-pointer items-center justify-center rounded-[2px] border px-3 text-center font-heading text-[15px] font-semibold lg:h-16",
                      selected
                        ? "border-[#FA7D54] bg-[#FFF6F1] text-[#1A1614]"
                        : "border-[#E0D3CA] bg-white text-[#1A1614]",
                    )}
                  >
                    <input
                      type="radio"
                      value={item.value}
                      className="sr-only"
                      {...register("budget")}
                    />
                    {item.label}
                  </label>
                );
              })}
            </div>
            <FieldError message={errors.budget?.message} />
            <div className="flex flex-col gap-4">
              <h3 className="font-heading text-lg font-bold text-[#1A1614]">
                When would you like to start?
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {startTimes.map((time) => {
                  const selected = startTime === time;
                  return (
                    <label
                      key={time}
                      className={cn(
                        "flex h-11 cursor-pointer items-center rounded-none border px-[18px] font-heading text-sm font-semibold",
                        selected
                          ? "border-[#1F1A17] bg-[#1F1A17] text-[#FFF6F1]"
                          : "border-[#E0D3CA] bg-white text-[#1A1614]",
                      )}
                    >
                      <input
                        type="radio"
                        value={time}
                        className="sr-only"
                        {...register("startTime")}
                      />
                      {time}
                    </label>
                  );
                })}
              </div>
            </div>
          </fieldset>

          <fieldset
            className={cn(
              "flex flex-col gap-[22px]",
              step === 2 ? "" : "discuss-inactive hidden",
            )}
          >
            <legend>
              <h2
                ref={step === 2 ? headingRef : undefined}
                tabIndex={-1}
                className="font-heading text-[21px] font-bold tracking-[-0.015em] text-[#1A1614] outline-none lg:text-[26px] mb-4"
              >
                Submit your project details
              </h2>
            </legend>
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-x-6">
              <div className="flex flex-col gap-2">
                <FormLabel htmlFor="project-name" required>
                  Name
                </FormLabel>
                <Input
                  id="project-name"
                  className={formControlClass}
                  {...register("name")}
                  aria-invalid={errors.name ? "true" : "false"}
                />
                <FieldError message={errors.name?.message} />
              </div>
              <div className="flex flex-col gap-2">
                <FormLabel htmlFor="companyName" required>
                  Company
                </FormLabel>
                <Input
                  id="companyName"
                  className={formControlClass}
                  {...register("companyName")}
                  aria-invalid={errors.companyName ? "true" : "false"}
                />
                <FieldError message={errors.companyName?.message} />
              </div>
              <div className="flex flex-col gap-2">
                <FormLabel htmlFor="project-email" required>
                  Email
                </FormLabel>
                <Input
                  id="project-email"
                  type="email"
                  className={formControlClass}
                  {...register("email")}
                  aria-invalid={errors.email ? "true" : "false"}
                />
                <FieldError message={errors.email?.message} />
              </div>
              <div className="flex flex-col gap-2">
                <FormLabel htmlFor="project-phone">Phone</FormLabel>
                <Input
                  id="project-phone"
                  type="tel"
                  className={formControlClass}
                  {...register("phone")}
                />
              </div>
              <div className="flex flex-col gap-2 lg:col-span-2">
                <FormLabel htmlFor="project-message">
                  Anything else we should know?
                </FormLabel>
                <Textarea
                  id="project-message"
                  rows={3}
                  placeholder="Current website, goals, deadlines…"
                  className={`${formControlClass} h-auto min-h-[96px] py-3.5`}
                  {...register("message")}
                />
              </div>
              <div className="flex flex-col gap-2">
                <FormLabel htmlFor="howDidYouFindUs">
                  How did you find us?
                </FormLabel>
                <select
                  id="howDidYouFindUs"
                  className={formControlClass}
                  {...register("howDidYouFindUs")}
                >
                  <option value="">Select…</option>
                  {sources.map((source) => (
                    <option key={source} value={source}>
                      {source}
                    </option>
                  ))}
                </select>
              </div>
              <ReplyChoice
                name="preferredContact"
                value={preferredContact}
                onChange={(value: ReplyMethod) =>
                  setValue("preferredContact", value)
                }
              />
            </div>
            <ReCAPTCHA
              ref={recaptchaRef}
              sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
              onChange={setRecaptchaToken}
            />
          </fieldset>
        </div>

        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 border-t border-[#F0E2D9] px-5 py-4 lg:flex lg:justify-between lg:px-14 lg:py-6">
          <button
            type="button"
            onClick={() => step > 0 && goTo(step - 1)}
            disabled={step === 0}
            aria-label="Back"
            className="grid size-14 place-items-center rounded-[2px] border border-[#E0D3CA] text-[#1A1614] transition-colors hover:border-[#FA7D54] hover:text-[#E2643A] disabled:border-[#E0D3CA] disabled:text-[#C9BBB1] disabled:hover:border-[#E0D3CA] disabled:hover:text-[#C9BBB1] lg:flex lg:h-[52px] lg:w-auto lg:items-center lg:border-0 lg:bg-transparent lg:px-1 lg:font-heading lg:text-[15px] lg:font-semibold lg:hover:border-0 cursor-pointer"
          >
            <ArrowLeft className="size-5 lg:hidden" aria-hidden="true" />
            <span className="hidden lg:inline">Back</span>
          </button>
          <p
            className="hidden text-sm text-[#6B615B] lg:block"
            aria-live="polite"
          >
            {summary}
          </p>
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting || loading}
            className="h-14 w-full lg:h-14 lg:w-auto"
          >
            {isSubmitting || loading
              ? "Sending..."
              : step < 2
                ? "Continue"
                : "Send project details"}
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </form>
      <Toaster position="bottom-center" />
      <SpamBlockedModal
        open={blocked.open}
        message={blocked.message}
        onClose={blocked.close}
      />
    </>
  );
}
