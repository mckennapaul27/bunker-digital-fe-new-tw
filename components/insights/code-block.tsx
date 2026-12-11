"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { jetbrains } from "./font";

export default function InsightCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className={`${jetbrains.variable} overflow-hidden rounded-[2px] bg-[#1F1A17]`}>
      <div className="flex items-center justify-between border-b border-[#FFF6F1]/10 px-4 py-2.5 text-xs text-[#B8ADA6]">
        <span>Code</span>
        <button
          type="button"
          className="inline-flex items-center gap-1.5"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 2000);
            } catch {
              setCopied(false);
            }
          }}
        >
          {copied ? (
            <Check className="size-3.5" aria-hidden="true" />
          ) : (
            <Copy className="size-3.5" aria-hidden="true" />
          )}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="px-4 py-3.5 font-[family-name:var(--font-jetbrains),ui-monospace,monospace] text-xs leading-[1.6] whitespace-pre-wrap break-all text-[#FFB59A] lg:py-[18px] lg:text-sm">
        {code}
      </pre>
    </div>
  );
}
