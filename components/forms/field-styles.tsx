import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const formControlClass =
  "h-[52px] w-full rounded-[2px] border border-[#E0D3CA] bg-white px-4 font-body text-base text-[#1A1614] shadow-none placeholder:text-[#9A8F88] focus-visible:border-[#FA7D54] focus-visible:ring-[3px] focus-visible:ring-[#FA7D54]/18 focus-visible:ring-offset-0 md:text-base";

export function FormLabel({
  children,
  required,
  htmlFor,
}: {
  children: ReactNode;
  required?: boolean;
  htmlFor?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="font-heading text-sm font-semibold text-[#1A1614]"
    >
      {children}
      {required ? <span className="text-[#E2643A]"> *</span> : null}
    </label>
  );
}

export function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-sm text-[#E2643A]">{message}</p>;
}

const replyOptions = [
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
  { value: "whatsapp", label: "WhatsApp" },
] as const;

export type ReplyMethod = (typeof replyOptions)[number]["value"];

export function ReplyChoice({
  value,
  onChange,
  name,
  required,
}: {
  value?: string;
  onChange: (value: ReplyMethod) => void;
  name: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="font-heading text-sm font-semibold text-[#1A1614]">
        Best way to reply
        {required ? <span className="text-[#E2643A]"> *</span> : null}
      </span>
      <div className="grid h-[52px] grid-cols-3 gap-1 rounded-[2px] border border-[#E0D3CA] bg-white p-1">
        {replyOptions.map((option) => {
          const selected = value === option.value;
          return (
            <label
              key={option.value}
              className={cn(
                "flex cursor-pointer items-center justify-center rounded-[2px] font-heading text-sm font-semibold",
                selected
                  ? "bg-[#1F1A17] text-[#FFF6F1]"
                  : "text-[#4A4440]",
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={selected}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          );
        })}
      </div>
    </div>
  );
}
