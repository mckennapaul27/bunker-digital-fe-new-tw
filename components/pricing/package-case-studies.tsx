import CaseStudyRevealStatic from "@/components/case-studies/reveal-static";
import { getCaseStudyBySlug } from "@/lib/storyblok";
import type { CaseStudy } from "@/lib/storyblok-types";

const PACKAGE_PROOF: Record<
  string,
  { id: string; heading: string; subheading: string; slugs: string[] }
> = {
  "packages/websites": {
    id: "website-packages",
    heading: "Websites we have designed and built",
    subheading: "Recent websites for small organisations.",
    slugs: [
      "health-healing-festivals-website-migration-stripe-brevo",
      "heyside-fc-website-redesign",
      "pentrich-revolution-group-website-redesign",
    ],
  },
  "packages/google-ads": {
    id: "google-ads-packages",
    heading: "Real results from real businesses",
    subheading: "Selected campaigns that have delivered measurable growth.",
    slugs: [
      "cpw-locksmiths-website-redesign-google-ads-ipswich",
      "eluxe-detailing-valeting-new-website-google-ads",
      "home-and-secure-handyman-security-website-google-ads",
    ],
  },
  "packages/local-seo": {
    id: "local-seo-packages",
    heading: "Examples of local growth in practice",
    subheading:
      "Real businesses that have improved their visibility and enquiries through better local search and tracking.",
    slugs: [
      "dalton-cyber-website-redesign-local-seo-google-ads",
      "bgs-pro-tuning-website-google-ads-bolton",
      "s-hutchison-plasterers-website-redesign-local-seo-glasgow",
    ],
  },
};

function packageKey(fullSlug: string) {
  return fullSlug.replace(/\/$/, "");
}

export default async function PackageCaseStudies({
  fullSlug,
}: {
  fullSlug: string;
}) {
  const config = PACKAGE_PROOF[packageKey(fullSlug)];
  if (!config) return null;

  const loaded = await Promise.all(
    config.slugs.map((slug) => getCaseStudyBySlug(slug)),
  );
  const studies = loaded.filter((study): study is CaseStudy => Boolean(study));
  if (studies.length === 0) return null;

  return (
    <CaseStudyRevealStatic
      idPrefix={config.id}
      studies={studies}
      heading={config.heading}
      subheading={config.subheading}
      showViewAll
    />
  );
}
