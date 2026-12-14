import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, Star } from "lucide-react";
import WhatsAppIcon from "@/components/icons/whatsapp";
import NavbarDesktop from "@/components/layout/navbar-desktop";
import NavbarTouchWrapper from "@/components/layout/navbar-touch/wrapper";
import DiscussProjectForm from "@/components/forms/discuss-project";
import { siteContacts } from "@/lib/site";

const OG_IMAGE_URL =
  "https://a.storyblok.com/f/288302830974942/1200x630/f1eb2b2497/bunker-digital-office_og.png";

const nextSteps = [
  {
    title: "We review your details",
    description: "We look over what you have sent and get back to you.",
  },
  {
    title: "Initial conversation",
    description: "A call to talk through your requirements.",
  },
  {
    title: "Proposal",
    description: "A clear scope and price for the work.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const title = "Discuss Your Website, Google Ads or Local SEO Project";
  const description =
    "Answer a few short questions about your website, ads or local SEO project and we'll come back with a clear, tailored proposal.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE_URL],
    },
  };
}

export default function DiscussProjectPage() {
  return (
    <>
      <div className="hidden xl:block">
        <NavbarDesktop />
      </div>
      <div className="xl:hidden">
        <NavbarTouchWrapper />
      </div>
      <section className="relative overflow-hidden bg-[#1A1614] pb-[100px] text-[#FFF6F1] lg:pb-[200px]">
        <Image
          src="/pricing/bunker-mark.svg"
          alt=""
          width={260}
          height={246}
          aria-hidden="true"
          className="pointer-events-none absolute top-[60px] -right-[90px] w-[260px] opacity-[0.05] lg:hidden"
        />
        <Image
          src="/pricing/bunker-mark.svg"
          alt=""
          width={460}
          height={434}
          aria-hidden="true"
          className="pointer-events-none absolute top-10 -right-[100px] hidden w-[460px] opacity-[0.04] lg:block"
        />
        <div className="relative container mx-auto flex flex-col gap-4 px-6 pt-7 lg:grid lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end lg:gap-24 lg:pt-[72px] xl:px-12">
          <div className="flex flex-col gap-4 lg:gap-[26px]">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2.5 font-heading text-[13px] font-medium text-[#B8ADA6] lg:text-sm">
                <li>
                  <Link href="/" className="hover:text-[#FFF6F1]">Home</Link>
                </li>
                <li aria-hidden="true" className="text-[#5E544E]">/</li>
                <li>
                  <span aria-current="page" className="font-semibold text-[#FA7D54]">
                    Discuss your project
                  </span>
                </li>
              </ol>
            </nav>
            <h1 className="font-heading text-[2rem] leading-[1.12] font-bold tracking-[-0.025em] text-balance lg:text-[3.75rem] lg:leading-[1.08] lg:tracking-[-0.03em]">
              Tell us what you&apos;re planning
            </h1>
          </div>
          <p className="font-body text-base leading-[1.6] text-[#D9CFC9] lg:text-[19px]">
            Answer a few short questions about your project and we&apos;ll get back to you with a tailored proposal.
          </p>
        </div>
      </section>
      <div className="relative z-10 flex flex-col bg-[#FFF6F1]">
        <div className="container mx-auto -mt-[60px] grid grid-cols-1 gap-4 px-6 pb-10 lg:-mt-[130px] lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start lg:gap-8 lg:pb-[120px] xl:px-12">
          <div className="overflow-hidden rounded-[2px] bg-white shadow-[0_30px_60px_-30px_rgba(31,26,23,0.45)] lg:shadow-[0_40px_80px_-40px_rgba(31,26,23,0.45)]">
            <DiscussProjectForm />
          </div>
          <aside className="flex flex-col gap-4 lg:gap-5">
            <div className="flex flex-col gap-[22px] rounded-[2px] bg-[#1F1A17] px-5 py-6 text-[#FFF6F1] shadow-[0_30px_60px_-30px_rgba(31,26,23,0.45)] lg:p-8 lg:shadow-[0_40px_80px_-40px_rgba(31,26,23,0.45)]">
              <p className="font-heading text-[13px] font-semibold tracking-[0.14em] text-[#B8ADA6] uppercase">
                What happens next
              </p>
              <ol className="flex flex-col gap-[22px]">
                {nextSteps.map((step, index) => (
                  <li key={step.title} className="grid grid-cols-[28px_minmax(0,1fr)] gap-3.5 lg:grid-cols-[32px_minmax(0,1fr)]">
                    <span className="grid size-7 place-items-center rounded-full border border-[#FA7D54]/50 font-heading text-[13px] font-bold text-[#FA7D54] lg:size-8">
                      {index + 1}
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="font-heading text-base font-semibold">{step.title}</span>
                      <span className="font-body text-sm leading-[1.55] text-[#D9CFC9]">{step.description}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <figure className="flex flex-col gap-3 rounded-[2px] bg-white px-5 py-[22px] lg:px-8 lg:py-7">
              <div className="flex gap-0.5 text-[#FFD401]" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} className="size-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="font-heading text-base leading-normal font-medium text-[#1A1614]">
                I would definitely recommend others to use Bunker Digital and we will certainly be continuing to work with them in the future.
              </blockquote>
              <figcaption className="font-body text-[13px] text-[#6B615B]">
                <span className="font-bold text-[#1A1614]">Jordan</span>
                {" · "}
                Unearthed.land
              </figcaption>
            </figure>
            <div className="flex flex-col gap-2.5 px-1">
              <p className="font-body text-sm text-[#6B615B]">Rather talk it through?</p>
              <div className="flex flex-col gap-2">
                <a
                  href={siteContacts[0].href}
                  className="inline-flex items-center gap-2.5 font-heading text-[15px] font-semibold text-[#1A1614] transition-colors hover:text-[#E2643A]"
                >
                  <span className="grid size-4 shrink-0 place-items-center text-[#E2643A]">
                    <Phone className="size-4" aria-hidden="true" />
                  </span>
                  {siteContacts[0].value}
                </a>
                <a
                  href={siteContacts[1].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${siteContacts[1].value}`}
                  className="inline-flex items-center gap-2.5 font-heading text-[15px] font-semibold text-[#1A1614] transition-colors hover:text-[#E2643A]"
                >
                  <span className="grid size-4 shrink-0 place-items-center text-[#E2643A]">
                    <WhatsAppIcon className="size-4" />
                  </span>
                  {siteContacts[1].value}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
