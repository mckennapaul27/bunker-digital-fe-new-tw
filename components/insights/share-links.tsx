import type { ReactNode } from "react";
import { Link2 } from "lucide-react";

const buttonClass =
  "grid place-items-center rounded-[2px] border border-[#EADBD1] text-[#1F1A17] transition-colors duration-200 hover:border-[#FA7D54] hover:bg-[#FA7D54]";

export function shareItemClass(layout: "row" | "grid") {
  return layout === "grid" ? `h-12 ${buttonClass}` : `size-11 ${buttonClass}`;
}

export default function ShareLinks({
  url,
  title,
  layout,
  copy,
}: {
  url: string;
  title: string;
  layout: "row" | "grid";
  copy?: ReactNode;
}) {
  const encoded = encodeURIComponent(url);
  const links = [
    {
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`,
      label: "Share on LinkedIn",
      icon: "/social-icons/icon-linkedin-original.svg",
    },
    {
      href: `https://twitter.com/intent/tweet?url=${encoded}&text=${encodeURIComponent(title)}`,
      label: "Share on X",
      icon: "/social-icons/icon-x-twitter-original.svg",
    },
    {
      href: `https://www.facebook.com/sharer/sharer.php?u=${encoded}`,
      label: "Share on Facebook",
      icon: "/social-icons/icon-facebook-original.svg",
    },
  ];
  const itemClass = shareItemClass(layout);

  return (
    <div
      className={
        layout === "grid" ? "grid grid-cols-4 gap-2" : "flex gap-2"
      }
    >
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          className={itemClass}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={link.icon} alt="" className="size-[18px]" />
        </a>
      ))}
      {copy ?? (
        <span className={itemClass} aria-hidden="true">
          <Link2 className="size-[18px]" />
        </span>
      )}
    </div>
  );
}
