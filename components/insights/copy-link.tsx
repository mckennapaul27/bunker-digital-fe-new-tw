"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

export default function CopyLink({
  url,
  className,
}: {
  url: string;
  className: string;
}) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      aria-label={copied ? "Link copied" : "Copy link"}
      className={className}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2000);
        } catch {
          setCopied(false);
        }
      }}
    >
      {copied ? (
        <Check className="size-[18px]" aria-hidden="true" />
      ) : (
        <Link2 className="size-[18px]" aria-hidden="true" />
      )}
    </button>
  );
}
