import NavbarDesktop from "@/components/layout/navbar-desktop";
import NavbarTouchWrapper from "@/components/layout/navbar-touch/wrapper";
import { ProofBadges } from "@/components/testimonials/shared";
import TestimonialsGridWrapper from "@/components/testimonials/grid-wrapper";
import { getTestimonials } from "@/lib/storyblok";
import type {
  TestimonialComponent,
  StoryblokComponent,
} from "@/lib/storyblok-types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Testimonials from Google Reviews and Bark Hires",
  description:
    "We have a 5 star reputation on Google and Bark, with over 30 verified hires and reviews from recent client projects too.",
  openGraph: {
    title: "Client Testimonials from Google Reviews and Bark Hires",
    description:
      "We have a 5 star reputation on Google and Bark, with over 30 verified hires and reviews from recent client projects too.",
    images: [
      {
        url: "https://a.storyblok.com/f/288302830974942/1200x630/f1eb2b2497/bunker-digital-office_og.png",
        width: 1200,
        height: 630,
        alt: "Bunker Digital",
      },
    ],
  },
};

export default async function TestimonialsPage() {
  const testimonialsData = await getTestimonials();
  const testimonials =
    testimonialsData?.content?.blocks?.filter(
      (item: StoryblokComponent): item is TestimonialComponent =>
        item.component === "testimonial",
    ) || [];

  return (
    <>
      <div className="hidden xl:block">
        <NavbarDesktop />
      </div>
      <div className="xl:hidden">
        <NavbarTouchWrapper />
      </div>
      <section className="relative z-50 bg-white py-16 lg:py-20 xl:py-28">
        <div className="container mx-auto flex flex-col gap-6 px-6 lg:gap-12 xl:px-12">
          <div className="flex max-w-[960px] flex-col gap-3.5 lg:gap-5">
            {/* <p className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.14em] text-[#1A1614] uppercase lg:gap-2.5 lg:text-sm">
              <span
                aria-hidden="true"
                className="size-[7px] rounded-full bg-[#FA7D54] lg:size-2"
              />
              Client Testimonials
            </p> */}
            <h1 className="font-heading text-[1.75rem] leading-[1.2] font-bold tracking-[-0.02em] text-balance text-[#1A1614] lg:text-[3.25rem] lg:leading-[1.12]">
              We have a 5 star reputation on Bark and Google with over 30+
              verified hires on Bark
            </h1>
          </div>

          <ProofBadges />

          {testimonials.length === 0 ? (
            <p className="font-body text-[#6B615B]">No testimonials found.</p>
          ) : (
            <TestimonialsGridWrapper testimonials={testimonials} />
          )}
        </div>
      </section>
    </>
  );
}
