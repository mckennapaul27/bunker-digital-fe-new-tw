import { Mail, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/icons/whatsapp";
import { renderStoryblokRichText } from "@/lib/storyblok-richtext";
import type { LegalBlock, LegalSection } from "@/lib/legal-document";
import { siteContacts } from "@/lib/site";
import { cn } from "@/lib/utils";

const contactIcons = {
  email: Mail,
  phone: Phone,
  whatsapp: WhatsAppIcon,
} as const;

const contactLabels = {
  email: "Email",
  phone: "Telephone",
  whatsapp: "WhatsApp",
} as const;

function ContactCards() {
  const contacts = ["email", "phone", "whatsapp"] as const;

  return (
    <div className="grid gap-2.5 lg:grid-cols-3">
      {contacts.map((id) => {
        const contact = siteContacts.find((item) => item.id === id);
        if (!contact) return null;
        const Icon = contactIcons[id];
        return (
          <a
            key={id}
            href={contact.href}
            className="flex min-h-[52px] items-center gap-3 rounded-[2px] border border-[#F0E2D9] px-3.5 text-[#1A1614] transition-colors duration-200 hover:border-[#FA7D54] lg:min-h-0 lg:flex-col lg:items-start lg:gap-2 lg:p-[18px]"
          >
            <Icon aria-hidden="true" className="size-[18px] shrink-0 text-[#D2552B] lg:size-5" />
            <span className="hidden font-body text-[13px] text-[#6B615B] lg:block">
              {contactLabels[id]}
            </span>
            <span className="font-heading text-sm font-semibold break-words lg:text-[15px]">
              {contact.value}
            </span>
          </a>
        );
      })}
    </div>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (block.type === "contact") return <ContactCards />;
  if (block.type === "h3") {
    return (
      <h3 className="mt-2 flex gap-2.5 font-heading text-base leading-snug font-semibold text-[#1A1614] lg:text-lg">
        <span className="font-medium text-[#8A7F78]">{block.number}</span>
        {block.text}
      </h3>
    );
  }

  return renderStoryblokRichText({
    content: { type: "doc", content: [block.node] },
    variant: "legal",
  });
}

export default function LegalArticle({ sections }: { sections: LegalSection[] }) {
  return (
    <article className="flex max-w-[740px] flex-col">
      {sections.map((section, index) => (
        <section
          key={section.id}
          className={cn(
            "flex flex-col gap-4 py-7 lg:gap-[18px] lg:py-10",
            index > 0 && "border-t border-[#F0E2D9]",
          )}
        >
          <div className="flex items-baseline gap-3 lg:gap-4">
            <span className="min-w-6 font-heading text-sm font-bold text-[#D2552B] lg:min-w-7 lg:text-[15px]">
              {section.number}
            </span>
            <h2
              id={section.id}
              className="scroll-mt-28 font-heading text-[21px] leading-[1.25] font-bold tracking-[-0.01em] text-[#1A1614] lg:text-[28px]"
            >
              {section.title}
            </h2>
          </div>
          <div className="flex flex-col gap-4 lg:pl-11">
            {section.blocks.map((block, blockIndex) => (
              <Block key={`${section.id}-${blockIndex}`} block={block} />
            ))}
          </div>
        </section>
      ))}
    </article>
  );
}
