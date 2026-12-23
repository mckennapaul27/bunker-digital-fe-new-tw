"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import toast, { Toaster } from "react-hot-toast";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import Link from "next/link";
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
  page?: string;
  [key: string]: unknown;
}

type WindowWithDataLayer = Window & {
  dataLayer: GTMEvent[];
};

declare const window: WindowWithDataLayer;

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  message: z.string().min(1, "Message is required"),
  preferredContact: z.enum(["email", "phone", "whatsapp"], {
    message: "Choose the best way to reply",
  }),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const blocked = useSpamBlockedModal();
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const preferredContact = watch("preferredContact");

  const onSubmit = async (values: FormValues) => {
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
          formType: "contact",
          recaptchaToken,
        }),
      });

      const data = await res.json();
      if (showIfBlocked(data, blocked.show)) {
        setRecaptchaToken(null);
        recaptchaRef.current?.reset();
        return;
      }

      if (!res.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      toast.success("Message sent successfully! We'll get back to you soon.");
      reset();
      setRecaptchaToken(null);
      recaptchaRef.current?.reset();
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "contactFormSubmission" });
    } catch (e: unknown) {
      const errorMessage =
        e instanceof Error ? e.message : "An unexpected error occurred.";
      toast.error(errorMessage);
      setRecaptchaToken(null);
      recaptchaRef.current?.reset();
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-y-[22px] lg:grid-cols-2 lg:gap-x-6">
        <div className="flex flex-col gap-2">
          <FormLabel htmlFor="name" required>
            Name
          </FormLabel>
          <Input id="name" placeholder="Your name" className={formControlClass} {...register("name")} aria-invalid={errors.name ? "true" : "false"} />
          <FieldError message={errors.name?.message} />
        </div>
        <div className="flex flex-col gap-2">
          <FormLabel htmlFor="email" required>
            Email
          </FormLabel>
          <Input id="email" type="email" placeholder="you@business.co.uk" className={formControlClass} {...register("email")} aria-invalid={errors.email ? "true" : "false"} />
          <FieldError message={errors.email?.message} />
        </div>
        <div className="flex flex-col gap-2">
          <FormLabel htmlFor="phone">Phone</FormLabel>
          <Input id="phone" type="tel" placeholder="Optional" className={formControlClass} {...register("phone")} />
        </div>
        <div className="flex flex-col gap-2">
          <ReplyChoice
            name="preferredContact"
            required
            value={preferredContact}
            onChange={(value: ReplyMethod) =>
              setValue("preferredContact", value, { shouldValidate: true })
            }
          />
          <FieldError message={errors.preferredContact?.message} />
        </div>
        <div className="flex flex-col gap-2 lg:col-span-2">
          <FormLabel htmlFor="message" required>
            Message
          </FormLabel>
          <Textarea
            id="message"
            rows={5}
            placeholder="How can we help?"
            className={`${formControlClass} h-auto min-h-[140px] py-3.5 leading-normal`}
            {...register("message")}
            aria-invalid={errors.message ? "true" : "false"}
          />
          <FieldError message={errors.message?.message} />
        </div>
        <div className="lg:col-span-2">
          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
            onChange={setRecaptchaToken}
          />
        </div>
        <div className="flex flex-col gap-4 pt-1.5 lg:col-span-2 lg:flex-row lg:items-center lg:justify-between">
          <p className="order-2 text-center font-body text-[13px] leading-normal text-[#6B615B] lg:order-1 lg:text-left lg:text-sm">
            We never share your details. See our{" "}
            <Link href="/legal/privacy-policy" className="text-[#E2643A]">
              privacy policy
            </Link>
            .
          </p>
          <Button type="submit" size="lg" disabled={isSubmitting || loading} className="order-1 h-14 w-full lg:order-2 lg:h-[60px] lg:w-auto">
            {isSubmitting || loading ? "Sending..." : "Send message"}
            <Send aria-hidden="true" />
          </Button>
        </div>
      </form>
      <Toaster position="bottom-center" />
      <SpamBlockedModal open={blocked.open} message={blocked.message} onClose={blocked.close} />
    </>
  );
}
