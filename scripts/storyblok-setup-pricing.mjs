/**
 * Creates the pricing content types and seeds the catalogue as unpublished drafts.
 *
 * Re-running creates missing components and stories only. It does not overwrite
 * an existing story, so later edits in Storyblok stay put.
 *
 * Usage: node scripts/storyblok-setup-pricing.mjs
 */
import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";

const SPACE_ID = "288302830974942";
const API = `https://mapi.storyblok.com/v1/spaces/${SPACE_ID}`;

function loadEnv(path) {
  const env = {};
  for (const line of readFileSync(path, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
    const index = trimmed.indexOf("=");
    env[trimmed.slice(0, index)] = trimmed.slice(index + 1);
  }
  return env;
}

const env = loadEnv(".env.local");
const token = env.STORYBLOK_PERSONAL_TOKEN;
if (!token) {
  console.error("STORYBLOK_PERSONAL_TOKEN is missing from .env.local");
  process.exit(1);
}

const headers = {
  Authorization: token,
  "Content-Type": "application/json",
};

function uid() {
  return randomUUID();
}

function text(pos) {
  return { type: "text", pos };
}

function textarea(pos) {
  return { type: "textarea", pos };
}

function number(pos) {
  return { type: "number", pos };
}

function boolean(pos) {
  return { type: "boolean", pos };
}

function choice(pos, options) {
  return {
    type: "option",
    pos,
    options: options.map((option) => ({ name: option[0], value: option[1] })),
  };
}

function storyOptions(pos, contentType) {
  return {
    type: "options",
    pos,
    source: "internal_stories",
    filter_content_type: [contentType],
    use_uuid: true,
  };
}

function storyOption(pos, contentType) {
  return {
    type: "option",
    pos,
    source: "internal_stories",
    filter_content_type: [contentType],
    use_uuid: true,
  };
}

const components = [
  {
    name: "pricing_service",
    display_name: "Pricing service",
    is_root: true,
    is_nestable: false,
    schema: {
      service_id: text(0),
      display_name: text(1),
      headline: {
        ...text(2),
        description: "Short line for the pricing card, such as Get your business online.",
      },
      summary: {
        ...textarea(3),
        description: "Overview paragraph shown on the pricing card.",
      },
      ideal_for: {
        ...textarea(4),
        description: "One audience per line. Shown as the Ideal for list on pricing cards.",
      },
      positioning: textarea(5),
      family: choice(6, [
        ["Website", "website"],
        ["Hosting", "hosting"],
        ["Advertising setup", "ads_setup"],
        ["Advertising management", "ads_management"],
        ["Local SEO", "local_seo"],
        ["Google Business Profile", "gbp"],
        ["Business email", "email"],
      ]),
      billing_type: choice(7, [
        ["One-off", "one_off"],
        ["Monthly", "monthly"],
        ["Custom quotation", "custom"],
      ]),
      price_gbp: number(8),
      price_qualifier: choice(9, [
        ["From", "from"],
        ["Exact", "exact"],
        ["Custom quotation", "custom"],
      ]),
      price_context: text(10),
      allowance: text(11),
      features: {
        type: "bloks",
        pos: 12,
        restrict_type: "",
        restrict_components: true,
        component_whitelist: ["pricing_feature_value"],
        description:
          "Shared features for this package. Leave a row's label empty to show a tick. Enter a label to show that text instead, such as Up to 8 or Foundational. Leave a feature off the list to show it as not included.",
      },
      conditions: textarea(13),
      detail_path: text(14),
      meta_title: text(15),
      meta_description: textarea(16),
    },
  },
  {
    name: "pricing_feature_value",
    display_name: "Pricing feature",
    is_root: false,
    is_nestable: true,
    schema: {
      feature: {
        type: "option",
        pos: 0,
        source: "internal",
        datasource_slug: "pricing-features",
        use_uuid: false,
        description: "Feature from the shared Pricing features list.",
      },
      label: {
        type: "text",
        pos: 1,
        description: "Leave empty for a tick. Otherwise the comparison cell shows this text.",
      },
    },
  },
  {
    name: "pricing_cards",
    display_name: "Pricing cards",
    is_root: false,
    is_nestable: true,
    schema: {
      heading: text(0),
      introduction: textarea(1),
      services: storyOptions(2, "pricing_service"),
    },
  },
  {
    name: "package_overview",
    display_name: "Package overview",
    is_root: true,
    is_nestable: false,
    schema: {
      display_name: text(0),
      introduction: textarea(1),
      services: storyOptions(2, "pricing_service"),
      show_detail_links: boolean(3),
      secondary_heading: text(4),
      secondary_introduction: textarea(5),
      secondary_services: storyOptions(6, "pricing_service"),
      flagships: storyOptions(7, "pricing_flagship"),
      meta_title: text(8),
      meta_description: textarea(9),
    },
  },
  {
    name: "package_detail",
    display_name: "Package detail",
    is_root: true,
    is_nestable: false,
    schema: {
      service: storyOption(0, "pricing_service"),
    },
  },
  {
    name: "pricing_flagship",
    display_name: "Flagship package",
    is_root: true,
    is_nestable: false,
    schema: {
      package_id: text(0),
      display_name: text(1),
      headline: {
        ...text(2),
        description: "Short line for the flagship card.",
      },
      summary: {
        ...textarea(3),
        description: "Overview paragraph shown on the flagship card.",
      },
      ideal_for: {
        ...textarea(4),
        description: "One audience per line. Shown as the Ideal for list.",
      },
      positioning: textarea(5),
      audience: textarea(6),
      price_gbp: number(7),
      price_qualifier: choice(8, [["From", "from"]]),
      included_services: storyOptions(9, "pricing_service"),
      included_note: textarea(10),
      optional_services: storyOptions(11, "pricing_service"),
      optional_note: textarea(12),
      features: {
        type: "bloks",
        pos: 13,
        restrict_type: "",
        restrict_components: true,
        component_whitelist: ["pricing_feature_value"],
        description: "Comparison rows for the flagship overview. An empty label is a tick.",
      },
      meta_title: text(14),
      meta_description: textarea(15),
    },
  },
];

function lines(items) {
  return items.join("\n");
}

const websiteExclusions = {
  starter: lines([
    "Content management system",
    "Google Analytics, Search Console and conversion tracking",
    "Existing website migration, URL mapping and redirects",
    "Blog, case studies and advanced content collections",
    "Comprehensive keyword research, competitor research and location page strategy",
    "Business email, Google Business Profile setup and hosting, unless selected separately",
  ]),
  essential: lines([
    "Advanced CMS collections, blog and dedicated case study structures",
    "Core keyword research, competitor research and a service or location page strategy",
    "Complex infrastructure or email migrations",
    "Advertising setup, ongoing SEO, business email, Google Business Profile and hosting, unless selected separately",
  ]),
  professional: lines([
    "Comprehensive keyword clustering, competitor research and a full service and location strategy",
    "AI Search Optimisation (AEO & GEO) as a full research programme",
    "Ecommerce, booking systems, custom software and unusually large migrations",
    "Hosting, Google Business Profile, paid advertising and ongoing SEO, unless included in a selected flagship package",
  ]),
  leadGeneration: lines([
    "Google Ads or Microsoft Ads campaign setup, management and advertising spend",
    "Meta Ads or ChatGPT Ads management",
    "Guaranteed rankings, AI citations, leads or revenue",
    "Hosting, unless the optional Professional Hosting plan is selected",
  ]),
};

const googleAdsManagementOverview = {
  headline: "Make your advertising budget work harder.",
  summary:
    "Proactive Google Ads management focused on generating relevant enquiries, reducing wasted advertising spend and continually improving campaign performance through data-driven optimisation.",
  ideal_for: lines([
    "Businesses looking to generate more enquiries",
    "Businesses wasting money on underperforming campaigns",
    "Businesses without the time or expertise to manage Google Ads",
    "Businesses looking to improve their return on advertising spend",
  ]),
  positioning: "Make your advertising budget work harder.",
};

const services = [
  {
    id: "starter-website",
    name: "Starter Website",
    family: "website",
    billing_type: "one_off",
    price_gbp: "250",
    price_qualifier: "from",
    allowance: "Up to 5 pages",
    detail_path: "/packages/websites/starter",
    headline: "Get your business online.",
    summary:
      "A simple, professional website for businesses looking to establish an online presence, showcase their services and make it easy for customers to get in touch.",
    ideal_for: lines([
      "Sole traders and start-ups",
      "Businesses with a limited budget",
      "Businesses requiring a simple online presence",
      "Businesses without an existing website",
    ]),
    positioning: "Get your business online.",
    inclusions: lines([
      "Professional design branded to the business, using established layouts",
      "Up to five simple pages, or a single page where that is the better fit",
      "Mobile-responsive layouts and performance optimisation",
      "Content writing for services, about information and calls to action",
      "Enquiry form and contact links",
      "Basic on-page SEO, technical SEO foundations and business structured data",
      "Domain connection, and SSL when Bunker Digital hosts the site",
    ]),
    exclusions: websiteExclusions.starter,
    conditions:
      "Guide price for a typical straightforward site. Hosting is optional at £15/month. Domain renewal is separate.",
    meta_title: "Starter Website | From £250 | Bunker Digital",
    meta_description:
      "A professional starter website for a new or small business. Up to 5 pages, from £250. Content, contact forms and SEO foundations included.",
  },
  {
    id: "essential-business-website",
    name: "Essential Business Website",
    family: "website",
    billing_type: "one_off",
    price_gbp: "595",
    price_qualifier: "from",
    allowance: "Up to 10 pages",
    detail_path: "/packages/websites/essential",
    headline: "Establish a strong online presence.",
    summary:
      "A professional, high-performance website for businesses looking to showcase their services, establish credibility and manage their own website content.",
    ideal_for: lines([
      "Small and growing businesses",
      "Businesses replacing a DIY or AI-generated website",
      "Businesses offering multiple services",
      "Businesses with straightforward website requirements",
    ]),
    positioning: "Establish a strong online presence.",
    inclusions: lines([
      "Everything applicable in Starter, with a larger page allowance",
      "Up to ten typical business pages, including individual service pages",
      "Standard CMS so the business can edit agreed text, imagery and service details",
      "Testimonials and straightforward galleries where suitable",
      "Google Analytics, Search Console and enquiry conversion tracking",
      "Straightforward migration, URL mapping and redirects when replacing an existing site",
    ]),
    exclusions: websiteExclusions.essential,
    conditions:
      "Guide price for a typical professional presence. Optional Professional Hosting is £25/month. This is not a full search-acquisition strategy.",
    meta_title: "Essential Business Website | From £595 | Bunker Digital",
    meta_description:
      "A professional business website with a CMS, analytics and enquiry tracking. Up to 10 pages, from £595.",
  },
  {
    id: "professional-business-website",
    name: "Professional Business Website",
    family: "website",
    billing_type: "one_off",
    price_gbp: "995",
    price_qualifier: "from",
    allowance: "Up to 25 pages",
    detail_path: "/packages/websites/professional",
    headline: "Showcase your expertise and build credibility.",
    summary:
      "A comprehensive, bespoke website for established businesses requiring greater design flexibility, advanced functionality, content management and enhanced SEO.",
    ideal_for: lines([
      "Established businesses",
      "Businesses replacing outdated or larger websites",
      "Businesses with extensive portfolios or case studies",
      "Businesses requiring more advanced functionality",
    ]),
    positioning: "Showcase your expertise and build credibility.",
    inclusions: lines([
      "Everything applicable in Essential, with a larger and more flexible scope",
      "Up to 25 pages and a more bespoke design",
      "More comprehensive migration, URL review and redirects",
      "Enhanced SEO foundations and initial keyword research for core services",
      "Advanced CMS collections, blog or insights, and case study or portfolio structures where relevant",
      "Enhanced structured data, analytics, Search Console and conversion tracking",
    ]),
    exclusions: websiteExclusions.professional,
    conditions:
      "Guide price for a typical professional business site. A 25-page site is not 25 individually researched SEO landing pages. Optional hosting is £25/month.",
    meta_title: "Professional Business Website | From £995 | Bunker Digital",
    meta_description:
      "A more bespoke business website with advanced content management and enhanced SEO foundations. Up to 25 pages, from £995.",
  },
  {
    id: "lead-generation-website",
    name: "Lead Generation Website",
    family: "website",
    billing_type: "one_off",
    price_gbp: "1495",
    price_qualifier: "from",
    allowance: "Up to 75 pages",
    detail_path: "/packages/websites/lead-generation",
    headline: "Turn your website into a customer acquisition channel.",
    summary:
      "A research-led, conversion-focused website designed to attract more customers and generate enquiries through organic search, AI search and paid advertising.",
    ideal_for: lines([
      "Businesses looking to generate more enquiries",
      "Businesses targeting multiple services and locations",
      "Businesses investing in SEO and paid advertising",
      "Businesses looking to outperform local competitors",
    ]),
    positioning: "Turn your website into a customer acquisition channel.",
    inclusions: lines([
      "All applicable Professional features, plus the research and architecture below",
      "Up to 75 pages justified by the research, including service and location pages",
      "Keyword research, competitor research, clustering and mapping",
      "Service and location page strategy based on real coverage and search demand",
      "SEO-focused content, strategic internal linking and conversion-focused layouts",
      "AI Search Optimisation (AEO & GEO) research and implementation",
      "A structure ready for paid traffic from relevant advertising platforms",
    ]),
    exclusions: websiteExclusions.leadGeneration,
    conditions:
      "The page allowance is a maximum, not a target. Pages are not created just to use the allowance. Campaign setup and ad spend are separate services.",
    meta_title: "Lead Generation Website | From £1,495 | Bunker Digital",
    meta_description:
      "A research-led website for organic search, AI search and paid advertising. Service and location strategy included. From £1,495.",
  },
  {
    id: "essential-hosting",
    name: "Essential Hosting & Maintenance",
    family: "hosting",
    billing_type: "monthly",
    price_gbp: "15",
    price_qualifier: "exact",
    allowance: "Static sites, typically up to 5 pages",
    headline: "Keep your website running smoothly.",
    summary:
      "Reliable, secure website hosting and ongoing maintenance for smaller business websites, with a dedicated point of contact and support whenever you need help managing your online presence.",
    ideal_for: lines([
      "Small businesses and sole traders",
      "Businesses with straightforward websites",
      "Businesses requiring occasional content updates",
      "Business owners who want hassle-free website management",
    ]),
    positioning: "Keep your website running smoothly.",
    inclusions: lines([
      "High-performance managed hosting and a global CDN",
      "SSL, provider-supported DDoS protection and website DNS",
      "Availability and performance monitoring",
      "Security, software and framework maintenance, plus recovery support",
      "A dedicated point of contact and ongoing technical support",
      "Reasonable minor content amendments, such as contact details, hours, text and images",
      "No long-term contract",
    ]),
    exclusions: lines([
      "New pages, substantial rewrites and new functionality",
      "CMS support, which is not required on a static Starter site",
      "Ongoing SEO, advertising management, business email and domain renewal",
    ]),
    conditions:
      "Optional. A website package does not require this plan. Fair usage applies. Monitoring and recovery claims must match the process actually in place.",
    meta_title: "Essential Hosting & Maintenance | £15/month | Bunker Digital",
    meta_description:
      "Optional managed hosting for a smaller static website. £15 a month, with a direct point of contact and reasonable content amendments.",
  },
  {
    id: "professional-hosting",
    name: "Professional Hosting & Maintenance",
    family: "hosting",
    billing_type: "monthly",
    price_gbp: "25",
    price_qualifier: "exact",
    allowance: "Multi-page and CMS business sites",
    headline: "Leave the technical side of your website to us.",
    summary:
      "Comprehensive hosting, maintenance and ongoing support for larger business websites, helping you keep your website secure, up to date and performing at its best without having to manage the technical infrastructure yourself.",
    ideal_for: lines([
      "Established and growing businesses",
      "Businesses with larger or more complex websites",
      "Businesses using a content management system",
      "Businesses requiring regular content and layout amendments",
    ]),
    positioning: "Leave the technical side of your website to us.",
    inclusions: lines([
      "Everything in Essential Hosting & Maintenance",
      "Support for larger website structures and dynamic content",
      "CMS management and help using the existing CMS",
      "Broader content amendments and minor page or layout adjustments",
      "Help adding or updating content in existing sections and collections",
    ]),
    exclusions: lines([
      "New pages, substantial redesigns and new functionality, which are quoted separately",
      "Ongoing SEO, Google Business Profile management and advertising management",
      "Business email administration and domain renewal",
    ]),
    conditions:
      "Optional, with no long-term contract. Amendments are subject to fair usage. Exceptionally complex hosting is quoted separately.",
    meta_title: "Professional Hosting & Maintenance | £25/month | Bunker Digital",
    meta_description:
      "Optional managed hosting for a CMS or multi-page business website. £25 a month, including CMS support and broader content amendments.",
  },
  {
    id: "standard-campaign-setup",
    name: "Google Ads Campaign Setup",
    family: "ads_setup",
    billing_type: "one_off",
    price_gbp: "250",
    price_qualifier: "exact",
    headline: "Get your advertising off to the right start.",
    summary:
      "A professionally researched, structured and configured Google Ads account designed to reach the right customers, make effective use of your advertising budget and accurately measure the enquiries your campaigns generate.",
    ideal_for: lines([
      "Businesses advertising on Google for the first time",
      "Businesses with an existing, suitable website",
      "Businesses with underperforming advertising campaigns",
      "Businesses looking for a more structured advertising strategy",
    ]),
    positioning: "Get your advertising off to the right start.",
    inclusions: lines([
      "Website and existing account assessment",
      "Keyword and competitor research, campaign strategy and negative keywords",
      "Geographical targeting, budget and bidding setup",
      "Campaign and ad group build, advert copy and supported assets",
      "Conversion tracking setup and launch checks for the agreed enquiry actions",
    ]),
    exclusions: lines([
      "Advertising spend, which is paid to Google or Microsoft",
      "Ongoing management, unless that subscription is selected",
      "Dedicated advertising landing pages, which are a separate setup",
      "Unlimited account restructuring or every possible campaign type",
    ]),
    conditions:
      "The number of campaigns and the tracking scope are confirmed in the quotation. A straightforward account takeover may have this fee reduced or waived.",
    meta_title: "Google and Microsoft Ads Setup | £250 | Bunker Digital",
    meta_description:
      "Standard campaign setup for Google Ads or Microsoft Ads, including research, build and conversion tracking. £250.",
  },
  {
    id: "campaign-setup-with-landing-pages",
    name: "Google Ads Setup with Dedicated Landing Pages",
    family: "ads_setup",
    billing_type: "one_off",
    price_gbp: "395",
    price_qualifier: "from",
    headline: "Generate more enquiries without rebuilding your website.",
    summary:
      "A complete Google Ads setup combined with professionally designed, conversion-focused landing pages, giving your advertising campaigns a strong foundation without the need to replace your existing website.",
    ideal_for: lines([
      "Businesses with websites unsuitable for paid advertising",
      "Businesses not ready to invest in a new website",
      "Businesses promoting specific services or offers",
      "Businesses looking to improve advertising conversion rates",
    ]),
    positioning: "Generate more enquiries without rebuilding your website.",
    inclusions: lines([
      "Everything in Standard Campaign Setup",
      "Dedicated landing page design, content and service-specific destinations",
      "Mobile-responsive, conversion-focused layouts, forms and contact options",
      "Landing page conversion tracking and testing",
      "Hosting and reasonable landing page amendments while advertising management stays active",
    ]),
    exclusions: lines([
      "A full business website, CMS or ongoing SEO programme",
      "A separate £15 or £25 hosting plan for these landing pages",
      "Advertising spend and ongoing management, unless management is selected",
    ]),
    conditions:
      "There is no fixed public page allowance. The number of landing pages is confirmed in the quotation. Hosting of those pages continues only while management is active.",
    meta_title: "Ads Setup with Landing Pages | From £395 | Bunker Digital",
    meta_description:
      "Google or Microsoft Ads setup with dedicated landing pages. From £395. Landing page hosting is included while management stays active.",
  },
  {
    id: "additional-platform-setup",
    name: "Additional Advertising Platform Setup",
    family: "ads_setup",
    billing_type: "one_off",
    price_gbp: "100",
    price_qualifier: "from",
    headline: "Reach more customers across multiple advertising platforms.",
    summary:
      "Expand your existing advertising strategy onto an additional platform, making use of established keyword research, campaign data and landing pages to reach new audiences and generate additional enquiries.",
    ideal_for: lines([
      "Businesses already advertising on Google or Microsoft",
      "Businesses looking to diversify their advertising",
      "Businesses with successful existing campaigns",
      "Businesses looking to reach a wider customer base",
    ]),
    positioning: "Reach more customers across multiple advertising platforms.",
    inclusions: lines([
      "Assessment of the second platform and any existing account",
      "Adapted keyword research, campaign structure and advert copy",
      "Platform-specific settings, targeting, assets, budget and bidding",
      "Conversion measurement setup and a check of imported campaigns",
    ]),
    exclusions: lines([
      "A substantially different or complex second campaign, which is quoted individually",
      "Advertising spend and the monthly management fee",
    ]),
    conditions:
      "The starting price applies when existing research and assets can be reused.",
    meta_title: "Additional Ads Platform Setup | From £100 | Bunker Digital",
    meta_description:
      "Add Microsoft Ads or Google Ads as a second platform. From £100 when the existing campaign work can be reused.",
  },
  ...[
    ["ads-management-500", "Ads management, up to £500", "125", "Up to £500"],
    ["ads-management-1000", "Ads management, up to £1,000", "200", "£501 to £1,000"],
    ["ads-management-10000", "Ads management, up to £10,000", "450", "£1,001 to £10,000"],
    ["ads-management-over-10000", "Ads management, above £10,000", "650", "Over £10,000"],
  ].map(([id, name, price, context]) => ({
    id,
    name,
    family: "ads_management",
    billing_type: "monthly",
    price_gbp: price,
    price_qualifier: "exact",
    price_context: context,
    ...googleAdsManagementOverview,
    inclusions: lines([
      "Ongoing campaign, keyword, bid, budget and location optimisation",
      "Search term and negative keyword reviews",
      "Advert and landing page reviews, including amendments to Bunker Digital landing pages while management is active",
      "Conversion tracking checks",
      "Monthly performance reporting and a direct point of contact",
    ]),
    exclusions: lines([
      "Advertising spend",
      "A second full management fee when a second platform is added",
      "Unlimited website development or new landing pages beyond the agreed setup",
      "Guaranteed enquiry volumes, costs or return on ad spend",
    ]),
    conditions:
      "No long-term contract. The band is based on monthly advertising spend. A second managed platform adds from £75/month.",
    meta_title: `Ads Management | £${price}/month | Bunker Digital`,
    meta_description: `Monthly Google or Microsoft Ads management for ${context.toLowerCase()}. £${price} a month, excluding ad spend.`,
  })),
  {
    id: "additional-platform-management",
    name: "Multi-Platform Advertising Management",
    family: "ads_management",
    billing_type: "monthly",
    price_gbp: "75",
    price_qualifier: "from",
    price_context: "In addition to the standard management fee",
    headline: "Expand your reach with a joined-up advertising strategy.",
    summary:
      "Coordinated advertising management across Google and Microsoft, bringing your campaigns, performance data and optimisation strategies together to make more effective use of your overall advertising budget.",
    ideal_for: lines([
      "Businesses advertising across multiple platforms",
      "Businesses looking to scale successful campaigns",
      "Businesses wanting to reduce reliance on a single platform",
      "Businesses looking for consistent advertising management",
    ]),
    positioning: "Expand your reach with a joined-up advertising strategy.",
    inclusions: lines([
      "Ongoing management of the second platform alongside the primary one",
      "The same style of optimisation, tracking checks and monthly reporting",
    ]),
    exclusions: lines([
      "The base management fee, which is still charged from the combined spend",
      "Advertising spend and the one-off setup fee",
    ]),
    conditions:
      "A complex second platform can be priced above £75. Examples at the starting fee: £400 plus £100 spend is £200/month all in, before ad spend.",
    meta_title: "Additional Platform Management | From £75/month | Bunker Digital",
    meta_description:
      "Manage a second ads platform from £75 a month on top of the combined-spend management fee.",
  },
  {
    id: "microsoft-ads-management",
    name: "Microsoft Ads Management",
    family: "ads_management",
    billing_type: "monthly",
    price_gbp: "125",
    price_qualifier: "from",
    price_context: "Same spend bands as Google Ads management",
    overview_only: true,
    headline: "Connect with customers beyond Google.",
    summary:
      "Professionally managed Microsoft advertising campaigns designed to reach additional customers across the Microsoft Advertising network, helping your business diversify its advertising and uncover new opportunities for generating enquiries.",
    ideal_for: lines([
      "Businesses looking to reach additional customers",
      "Businesses seeking alternatives to Google Ads",
      "Businesses looking to diversify their lead generation",
      "Businesses wanting to expand their paid search strategy",
    ]),
    positioning: "Connect with customers beyond Google.",
    conditions:
      "Uses the same monthly spend bands as Google Ads management. It is not an extra fee when Google Ads is already managed. Managing both platforms uses the additional platform fee.",
    meta_title: "Microsoft Ads Management | From £125/month | Bunker Digital",
    meta_description:
      "Microsoft Ads management from £125 a month, using the same spend bands as Google Ads. Advertising spend is separate.",
  },
  {
    id: "local-seo-essentials",
    name: "Local SEO Essentials",
    family: "local_seo",
    billing_type: "monthly",
    price_gbp: "150",
    price_qualifier: "exact",
    allowance: "Up to 2 new pages and 4 existing page improvements",
    price_context: "4 Google Business Profile posts",
    headline: "Strengthen your existing local search presence.",
    summary:
      "Ongoing local SEO management for businesses looking to maintain and improve their visibility in search results, optimise existing website content and build a stronger presence on Google Search and Google Maps.",
    ideal_for: lines([
      "Small businesses targeting their local area",
      "Businesses with established SEO foundations",
      "Businesses looking to improve existing search rankings",
      "Businesses wanting affordable, ongoing SEO support",
    ]),
    positioning: "Strengthen your existing local search presence.",
    inclusions: lines([
      "Monthly strategic review, ranking and Search Console monitoring, and a performance report",
      "Up to two new pages or articles and up to four existing page improvements",
      "Metadata, internal linking and foundational AI search improvements where they are the right work",
      "One Google Business Profile, four posts, review responses and profile updates",
      "A direct point of contact",
    ]),
    exclusions: lines([
      "Proactive geographical expansion and ongoing competitor research",
      "Local citation management as a standard deliverable",
      "Hosting, paid listings and work to rebuild an unsuitable website",
    ]),
    conditions:
      "Allowances are maximums, not quotas, and unused work does not roll over. The website must pass a suitability assessment before the subscription starts.",
    meta_title: "Local SEO Essentials | £150/month | Bunker Digital",
    meta_description:
      "Ongoing local SEO, website improvements and Google Business Profile management. £150 a month.",
  },
  {
    id: "local-seo-growth",
    name: "Local SEO Growth",
    family: "local_seo",
    billing_type: "monthly",
    price_gbp: "300",
    price_qualifier: "exact",
    allowance: "Up to 8 new pages and 8 existing page improvements",
    price_context: "4 Google Business Profile posts",
    headline: "Grow your visibility and generate more organic enquiries.",
    summary:
      "A proactive local SEO strategy for businesses looking to reach more customers, improve existing rankings and uncover new search opportunities through ongoing research, content creation and website optimisation.",
    ideal_for: lines([
      "Businesses looking to generate more organic enquiries",
      "Businesses targeting multiple services and locations",
      "Businesses looking to improve their competitive position",
      "Businesses wanting to reduce reliance on paid advertising",
    ]),
    positioning: "Grow your visibility and generate more organic enquiries.",
    inclusions: lines([
      "All Essentials activity, at the Growth allowances",
      "Up to eight new pages or articles and up to eight existing page improvements",
      "Ongoing keyword and competitor research",
      "Service and location pages, articles and geographical expansion where the business genuinely covers the area",
      "Local citation management and ongoing AI Search Optimisation",
      "One Google Business Profile and four posts a month",
    ]),
    exclusions: lines([
      "Advanced content-gap analysis, conversion rate projects and backlink acquisition",
      "Paid directory listings and a website rebuild",
      "Additional business profiles, which are quoted separately",
    ]),
    conditions:
      "The Growth allowances replace the Essentials allowances. They are maximums. Website suitability is required.",
    meta_title: "Local SEO Growth | £300/month | Bunker Digital",
    meta_description:
      "Proactive local SEO with more research, content and location coverage. £300 a month.",
  },
  {
    id: "local-seo-advanced",
    name: "Local SEO Advanced",
    family: "local_seo",
    billing_type: "monthly",
    price_gbp: "500",
    price_qualifier: "exact",
    allowance: "Up to 20 new pages and 20 existing page improvements",
    price_context: "8 Google Business Profile posts",
    headline: "Expand your reach and accelerate organic growth.",
    summary:
      "A comprehensive local SEO strategy for ambitious businesses looking to compete in more challenging markets, expand into new geographical areas and maximise their visibility across traditional and AI-powered search platforms.",
    ideal_for: lines([
      "Businesses operating in competitive industries",
      "Businesses targeting wider geographical areas",
      "Businesses looking to expand into new markets",
      "Businesses investing in long-term organic growth",
    ]),
    positioning: "Expand your reach and accelerate organic growth.",
    inclusions: lines([
      "All Growth activity, at the Advanced allowances",
      "Up to twenty new pages or articles and up to twenty existing page improvements",
      "Content-gap analysis, wider geographical strategy and advanced AI Search Optimisation",
      "Conversion improvements within the agreed scope",
      "AI search visibility monitoring where it can be measured reliably",
      "Local backlink opportunity research, without paid or guaranteed links",
      "One Google Business Profile and eight posts a month",
    ]),
    exclusions: lines([
      "Unlimited content or custom development",
      "Paid backlinks, paid directories and remediation of an unsuitable site",
      "Guaranteed rankings, AI citations, traffic or revenue",
    ]),
    conditions:
      "Twenty pages is a ceiling, not a monthly quota. Major development is quoted separately. Website suitability is required.",
    meta_title: "Local SEO Advanced | £500/month | Bunker Digital",
    meta_description:
      "Extensive local SEO research, content and profile management for competitive markets. £500 a month.",
  },
  {
    id: "gbp-setup",
    name: "Google Business Profile Setup",
    family: "gbp",
    billing_type: "one_off",
    price_gbp: "100",
    price_qualifier: "exact",
    headline: "Get your business discovered on Google.",
    summary:
      "A professionally configured Google Business Profile that helps potential customers discover your business, understand your services and find the information they need to get in touch through Google Search and Google Maps.",
    ideal_for: lines([
      "New businesses and start-ups",
      "Businesses without a Google Business Profile",
      "Local tradespeople and service businesses",
      "Businesses looking to establish a local search presence",
    ]),
    positioning: "Get your business discovered on Google.",
    inclusions: lines([
      "Eligibility check, duplicate check and profile creation",
      "Verification assistance",
      "Categories, description, service areas, services, hours and contact details",
      "Logo, cover and approved photographs",
      "Website links with UTM parameters where useful",
      "An initial profile post",
      "A personalised branded review QR code and direct review link",
    ]),
    exclusions: lines([
      "A second profile or a complex suspension and reinstatement",
      "Ongoing posts, review responses and SEO, which sit inside Local SEO",
      "Guaranteed verification, map rankings or review volume",
    ]),
    conditions:
      "Google controls verification. The customer owns the profile. The £100 fee is Bunker Digital's work. Google does not charge it.",
    meta_title: "Google Business Profile Setup | £100 | Bunker Digital",
    meta_description:
      "Setup and initial optimisation of one Google Business Profile, including a branded review QR code. £100.",
  },
  {
    id: "gbp-optimisation",
    name: "Google Business Profile Optimisation",
    family: "gbp",
    billing_type: "one_off",
    price_gbp: "100",
    price_qualifier: "exact",
    headline: "Get more from your existing Google Business Profile.",
    summary:
      "A comprehensive review and optimisation of your existing Google Business Profile, designed to improve profile completeness, strengthen your local search presence and make your business more attractive to potential customers.",
    ideal_for: lines([
      "Businesses with an existing Google Business Profile",
      "Businesses with poor Google Maps visibility",
      "Businesses with incomplete or outdated profiles",
      "Businesses looking to improve their local online presence",
    ]),
    positioning: "Get more from your existing Google Business Profile.",
    inclusions: lines([
      "Profile audit and a practical local competitor review",
      "Categories, description, services, service areas and business information",
      "Imagery, links and UTM tracking",
      "A review collection recommendation",
      "A branded review QR code, direct review link and an initial post",
    ]),
    exclusions: lines([
      "Creating a brand new profile, which is the setup service",
      "Ongoing management, which is included in Local SEO from £150/month",
      "Suspension appeals and complex ownership disputes",
    ]),
    conditions:
      "This is a one-off fee, not £100 a month. A new profile uses setup instead, and setup already includes the initial optimisation.",
    meta_title: "Google Business Profile Optimisation | £100 | Bunker Digital",
    meta_description:
      "Optimise an existing Google Business Profile, including competitor review and a branded review QR code. £100.",
  },
  {
    id: "gbp-ongoing-management",
    name: "Ongoing Google Business Profile Management",
    family: "gbp",
    billing_type: "monthly",
    price_gbp: "150",
    price_qualifier: "from",
    price_context: "Included in Local SEO packages",
    detail_path: "/packages/local-seo",
    overview_only: true,
    headline: "Keep your local business presence active and up to date.",
    summary:
      "Ongoing management of your Google Business Profile, helping your business maintain accurate information, engage with customers, showcase recent work and continually improve its local online presence.",
    ideal_for: lines([
      "Businesses without time to manage their profile",
      "Businesses looking to improve customer engagement",
      "Businesses wanting to showcase recent projects and services",
      "Businesses investing in ongoing local search visibility",
    ]),
    positioning: "Keep your local business presence active and up to date.",
    conditions:
      "Included with Local SEO Essentials, Growth and Advanced. It is not sold as a separate monthly plan. One Google Business Profile is included.",
    meta_title: "Google Business Profile Management | Included in Local SEO | Bunker Digital",
    meta_description:
      "Ongoing Google Business Profile management is included in Local SEO from £150 a month, not sold separately.",
  },
  {
    id: "business-email-setup",
    name: "Business Email Setup",
    family: "email",
    billing_type: "one_off",
    price_gbp: "75",
    price_qualifier: "from",
    allowance: "One mailbox",
    headline: "Give your business a professional email address.",
    summary:
      "Get your business email professionally configured using your own domain name, with secure and reliable email infrastructure that helps build credibility and keeps your business communications organised.",
    ideal_for: lines([
      "New businesses and start-ups",
      "Businesses using personal email addresses",
      "Businesses requiring a professional email domain",
      "Businesses setting up email accounts for their team",
    ]),
    positioning: "Give your business a professional email address.",
    inclusions: lines([
      "Provider recommendation and account setup for one mailbox",
      "Aliases within the standard scope",
      "Domain connection and DNS, including SPF, DKIM and DMARC",
      "Desktop and mobile access assistance, and send and receive testing",
    ]),
    exclusions: lines([
      "The email provider's subscription",
      "Historical email, contact or calendar migration",
      "Extra licensed mailboxes, shared mailboxes and ongoing IT support",
      "Domain registration and renewal",
    ]),
    conditions:
      "The guide price is for one straightforward mailbox. Additional users and unusual security requirements are quoted separately.",
    meta_title: "Business Email Setup | From £75 | Bunker Digital",
    meta_description:
      "Professional email on your own domain, with DNS and authentication. One mailbox, from £75. Provider licence is separate.",
  },
  {
    id: "business-email-migration",
    name: "Business Email Migration",
    family: "email",
    billing_type: "custom",
    price_gbp: "",
    price_qualifier: "custom",
    headline: "Move your business email with confidence.",
    summary:
      "A professionally managed transition to a new business email provider, helping you retain your existing communications, improve your email infrastructure and minimise disruption to your day-to-day business operations.",
    ideal_for: lines([
      "Businesses changing email providers",
      "Businesses with outdated email infrastructure",
      "Businesses experiencing email reliability issues",
      "Businesses looking to consolidate or reduce email costs",
    ]),
    positioning: "Move your business email with confidence.",
    inclusions: lines([
      "Assessment of the current provider, mailboxes and historical data",
      "Destination setup and migration of the agreed mail, contacts and calendars where the providers support it",
      "DNS, authentication and the mail routing cutover",
      "Post-migration testing and handover within the agreed scope",
    ]),
    exclusions: lines([
      "A fixed public price",
      "SharePoint, tenant-wide identity projects and other wider IT infrastructure",
      "A promise to migrate every historical item before the method has been checked",
    ]),
    conditions:
      "Quoted after the existing provider, mailbox count and data volume are known. Not included in Business Relaunch or Lead Generation Starter.",
    meta_title: "Business Email Migration | Custom Quote | Bunker Digital",
    meta_description:
      "Email migration quoted for the current provider, mailbox count and historical data. Separate from a website migration.",
  },
];

const flagships = [
  {
    id: "new-business-launch",
    slug: "new-business-launch",
    name: "New Business Launch",
    price_gbp: "695",
    included: ["essential-business-website", "gbp-setup", "business-email-setup"],
    expectedTotal: 770,
    optional: ["professional-hosting"],
    headline: "Everything you need to get your new business online.",
    summary:
      "Launch your business with a complete, professional online presence, including a modern website, Google Business Profile and business email. Everything you need to establish credibility, showcase your services and start connecting with potential customers.",
    ideal_for: lines([
      "Start-ups and newly established businesses",
      "Sole traders launching their own business",
      "Businesses starting without an existing online presence",
      "Business owners looking for a complete, hassle-free setup",
    ]),
    positioning: "Everything you need to get your new business online.",
    audience:
      "Start-ups, sole traders and newly established local businesses that do not yet have a website, a Google Business Profile or a professional email address.",
    included_note:
      "The comparable individual total is the Essential Business Website, Google Business Profile setup and one business mailbox. Setup includes the initial profile optimisation, so that fee is not added again. A new business often will not need the website migration work included in Essential.",
    optional_note:
      "Professional Hosting & Maintenance is £25/month and is recommended, not required. Advertising management and Local SEO can be added later. They are not part of the £695 price.",
    meta_title: "New Business Launch | From £695 | Bunker Digital",
    meta_description:
      "A new business website, Google Business Profile and professional email. From £695, compared with £770 bought separately.",
  },
  {
    id: "business-relaunch",
    slug: "business-relaunch",
    name: "Business Relaunch",
    price_gbp: "995",
    included: ["professional-business-website", "gbp-optimisation"],
    expectedTotal: 1095,
    optional: ["professional-hosting"],
    headline: "Give your established business the online presence it deserves.",
    summary:
      "Transform your outdated or underperforming online presence with a modern, professional website, enhanced search foundations and an optimised Google Business Profile. Present your business with confidence while we manage the transition from your existing website.",
    ideal_for: lines([
      "Established businesses with outdated websites",
      "Businesses replacing DIY or AI-generated websites",
      "Businesses moving away from restrictive website platforms",
      "Businesses looking to modernise their online presence",
    ]),
    positioning: "Give your established business the online presence it deserves.",
    audience:
      "Established businesses replacing an outdated, self-built, AI-generated or platform website, including GoDaddy, IONOS, Wix and WordPress sites.",
    included_note:
      "The comparable individual total is the Professional Business Website and optimisation of one existing Google Business Profile. If the business has no profile, setup can replace optimisation at the same £100 value. Email migration is quoted separately.",
    optional_note:
      "Professional Hosting & Maintenance is £25/month and is recommended, not required. Local SEO and advertising are separate.",
    meta_title: "Business Relaunch | From £995 | Bunker Digital",
    meta_description:
      "A professional website rebuild and Google Business Profile optimisation. From £995, compared with £1,095 bought separately.",
  },
  {
    id: "ultimate-growth",
    slug: "ultimate-growth",
    name: "Ultimate Growth Package",
    price_gbp: "1695",
    included: [
      "lead-generation-website",
      "standard-campaign-setup",
      "gbp-setup",
      "business-email-setup",
    ],
    expectedTotal: 1920,
    optional: ["professional-hosting", "ads-management-500", "local-seo-essentials"],
    headline: "Everything your business needs to attract more customers.",
    summary:
      "A complete digital lead generation solution combining a research-led website, SEO and AI search foundations, professionally configured Google Ads, an optimised Google Business Profile and business email. Built around your services, target locations and business objectives to help turn online visibility into genuine enquiries.",
    ideal_for: lines([
      "Businesses serious about generating more enquiries",
      "Businesses looking for a complete digital marketing solution",
      "Businesses targeting multiple services and locations",
      "Businesses ready to invest in sustainable growth",
    ]),
    positioning: "Everything your business needs to attract more customers.",
    audience:
      "Local service businesses that want more enquiries, whether they are starting, replacing a DIY site, or rebuilding a presence that is not producing leads.",
    included_note:
      "The comparable individual total is the Lead Generation Website, standard Google Ads setup, one Google Business Profile service and one business mailbox. Profile setup or optimisation is chosen to match the business, and only one £100 profile fee is included. The saving allows for research and tracking work that the website and the campaign share.",
    optional_note:
      "Three optional subscriptions are shown separately: Professional Hosting at £25/month, Google Ads management from £125/month, and Local SEO Essentials at £150/month. None of them is required. All three at the lowest advertising spend is £300/month. Advertising spend and provider licences are separate. Local SEO Growth is available later. Essentials is the recommended starting subscription.",
    meta_title: "Ultimate Growth Package | From £1,695 | Bunker Digital",
    meta_description:
      "A lead generation website, Google Ads setup, Google Business Profile and business email. From £1,695.",
  },
  {
    id: "lead-generation-starter",
    slug: "lead-generation-starter",
    name: "Lead Generation Starter",
    price_gbp: "445",
    included: ["campaign-setup-with-landing-pages", "gbp-setup"],
    expectedTotal: 495,
    optional: ["ads-management-500"],
    headline: "Start generating more enquiries without a new website.",
    summary:
      "Get your business in front of potential customers with professionally configured Google Ads, dedicated conversion-focused landing pages and an optimised Google Business Profile. A practical and affordable route into online lead generation without replacing your existing website.",
    ideal_for: lines([
      "Businesses wanting to generate more enquiries quickly",
      "Businesses not ready to invest in a new website",
      "Businesses with underperforming or limited websites",
      "Businesses looking to start or improve their paid advertising",
    ]),
    positioning: "Start generating more enquiries without a new website.",
    audience:
      "Businesses that want Google Ads enquiries but do not want a full website rebuild, or whose current site is not a suitable advertising destination.",
    included_note:
      "The comparable individual total is campaign setup with dedicated landing pages and one Google Business Profile service. Setup or optimisation is chosen to match the business. The package is not a full website, a CMS build or an SEO programme, and it does not include business email.",
    optional_note:
      "Google Ads management starts at £125/month and is not included in the £445 setup. Dedicated landing page hosting and reasonable amendments are included only while management stays active. There is no separate £15 hosting fee for those pages. Advertising spend is extra.",
    meta_title: "Lead Generation Starter | From £445 | Bunker Digital",
    meta_description:
      "Google Ads setup with dedicated landing pages and a Google Business Profile. From £445, without a full website rebuild.",
  },
];

const websiteDetailSlugs = {
  "starter-website": "starter",
  "essential-business-website": "essential",
  "professional-business-website": "professional",
  "lead-generation-website": "lead-generation",
};

async function api(path, options = {}) {
  await pause(180);
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const response = await fetch(`${API}${path}`, {
      ...options,
      headers: { ...headers, ...(options.headers || {}) },
    });
    const bodyText = await response.text();
    let body = {};
    if (bodyText) {
      try {
        body = JSON.parse(bodyText);
      } catch {
        body = { raw: bodyText.slice(0, 500) };
      }
    }
    if (response.status === 429) {
      await pause(1000 * (attempt + 1));
      continue;
    }
    if (!response.ok) {
      const error = new Error(`${options.method || "GET"} ${path} failed (${response.status})`);
      error.details = body;
      throw error;
    }
    return body;
  }
  throw new Error(`${options.method || "GET"} ${path} stayed rate limited`);
}

function pause(ms = 350) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function allComponents() {
  const all = [];
  for (let page = 1; page < 20; page += 1) {
    const data = await api(`/components/?per_page=100&page=${page}`);
    const batch = data.components || [];
    all.push(...batch);
    if (batch.length < 100) break;
  }
  return all;
}

async function ensureComponentGroup(existingComponents) {
  const grouped = existingComponents.find((component) => component.component_group_uuid);
  const groups = await api("/component_groups/");
  const existing = (groups.component_groups || []).find((group) => group.name === "Pricing");
  if (existing) return existing.uuid;
  await pause();
  const created = await api("/component_groups/", {
    method: "POST",
    body: JSON.stringify({ component_group: { name: "Pricing" } }),
  });
  console.log("Created component group Pricing");
  return created.component_group.uuid;
}

async function findStory(fullSlug) {
  const normalized = fullSlug.replace(/\/$/, "");
  for (const candidate of [normalized, `${normalized}/`]) {
    const data = await api(`/stories/?with_slug=${encodeURIComponent(candidate)}`);
    const story = (data.stories || []).find((item) => !item.is_folder);
    if (story) return story;
  }
  return null;
}

async function ensureFolder(name, slug, parentId) {
  const parent = parentId || 0;
  const data = await api(
    `/stories/?per_page=100&folder_only=1&with_parent=${parent}`
  );
  const existing = (data.stories || []).find((story) => story.slug === slug && story.is_folder);
  if (existing) {
    console.log("Exists folder", existing.full_slug);
    return existing;
  }
  await pause();
  const created = await api("/stories/", {
    method: "POST",
    body: JSON.stringify({
      story: { name, slug, is_folder: true, parent_id: parent },
    }),
  });
  console.log("Created folder", created.story.full_slug);
  return created.story;
}

const featureFamilies = [
  {
    ids: [
      "starter-website",
      "essential-business-website",
      "professional-business-website",
      "lead-generation-website",
    ],
    rows: [
      ["website.pages", "Pages", "Up to 5", "Up to 10", "Up to 25", "Up to 75"],
      ["website.hosting", "Optional hosting", "£15/mo", "£25/mo", "£25/mo", "£25/mo"],
      ["website.content-writing", "Content writing", "", "", "", ""],
      ["website.mobile", "Mobile responsive", "", "", "", ""],
      ["website.performance", "Performance optimisation", "", "", "", ""],
      ["website.technical-seo", "Technical SEO", "", "", "", ""],
      ["website.on-page-seo", "On-page SEO", "", "", "", ""],
      ["website.structured-data", "Structured data", "", "", "", ""],
      ["website.cms", "Content management system", null, "", "", ""],
      ["website.analytics-tracking", "Analytics and conversion tracking", null, "", "", ""],
      ["website.migration", "Website migration", null, "", "", ""],
      ["website.redirects", "URL mapping and redirects", null, "", "", ""],
      ["website.bespoke-design", "Bespoke design and layouts", null, null, "", ""],
      ["website.advanced-cms", "Advanced content management", null, null, "", ""],
      ["website.blog", "Blog and insights", null, null, "", ""],
      ["website.case-studies", "Case studies and portfolios", null, null, "", ""],
      ["website.enhanced-seo", "Enhanced SEO", null, null, "", ""],
      ["website.core-keywords", "Core service keyword research", null, null, "", ""],
      ["website.comprehensive-keywords", "Comprehensive keyword research", null, null, null, ""],
      ["website.competitor-research", "Competitor research", null, null, null, ""],
      ["website.clustering", "Keyword clustering and mapping", null, null, null, ""],
      ["website.service-location-strategy", "Service and location page strategy", null, null, null, ""],
      ["website.internal-linking", "Strategic internal linking", null, null, null, ""],
      ["website.aeo", "AI Search Optimisation (AEO & GEO)", null, null, null, ""],
      ["website.ads-ready", "Multi-platform advertising-ready structure", null, null, null, ""],
    ],
  },
  {
    ids: ["essential-hosting", "professional-hosting"],
    rows: [
      ["hosting.performance-hosting", "High-performance hosting", "", ""],
      ["hosting.cdn", "Global content delivery network", "", ""],
      ["hosting.ssl", "SSL certificate", "", ""],
      ["hosting.ddos", "DDoS protection", "", ""],
      ["hosting.availability", "Website availability monitoring", "", ""],
      ["hosting.performance-monitoring", "Performance monitoring", "", ""],
      ["hosting.security", "Security maintenance", "", ""],
      ["hosting.framework", "Software and framework updates", "", ""],
      ["hosting.recovery", "Website recovery support", "", ""],
      ["hosting.dns", "DNS management", "", ""],
      ["hosting.contact", "Dedicated point of contact", "", ""],
      ["hosting.support", "Ongoing technical support", "", ""],
      ["hosting.minor-amendments", "Minor content amendments", "", ""],
      ["hosting.extended-amendments", "Extended content amendments", null, ""],
      ["hosting.layout-adjustments", "Minor page and layout adjustments", null, ""],
      ["hosting.cms", "CMS management and maintenance", null, ""],
      ["hosting.dynamic", "Dynamic content support", null, ""],
      ["hosting.no-contract", "No long-term contract", "", ""],
    ],
  },
  {
    ids: [
      "standard-campaign-setup",
      "campaign-setup-with-landing-pages",
      "additional-platform-setup",
    ],
    rows: [
      ["ads-setup.assessment", "Account and destination assessment", "", "", "Second platform"],
      ["ads-setup.research", "Keyword and competitor research", "", "", "Reused where possible"],
      ["ads-setup.negatives", "Negative keyword research", "", "", null],
      ["ads-setup.build", "Campaign and ad group build", "", "", ""],
      ["ads-setup.creative", "Advert copy and assets", "", "", "Adapted from the first platform"],
      ["ads-setup.targeting", "Geographical targeting, budget and bidding", "", "", ""],
      ["ads-setup.tracking", "Conversion tracking", "", "", ""],
      ["ads-setup.landing-pages", "Dedicated landing pages", null, "", null],
      ["ads-setup.landing-hosting", "Landing page hosting during management", null, "", null],
      ["ads-setup.landing-amendments", "Landing page amendments during management", null, "", null],
    ],
  },
  {
    ids: [
      "ads-management-500",
      "ads-management-1000",
      "ads-management-10000",
      "ads-management-over-10000",
      "additional-platform-management",
    ],
    rows: [
      ["ads-management.optimisation", "Campaign optimisation", "", "", "", "", null],
      ["ads-management.campaign-types", "Campaign type optimisation", "", "", "", "", null],
      ["ads-management.search-terms", "Search terms and negative keywords", "", "", "", "", null],
      ["ads-management.budget", "Budget, bidding and location optimisation", "", "", "", "", null],
      ["ads-management.adverts", "Advert and landing page optimisation", "", "", "", "", null],
      ["ads-management.tracking", "Conversion tracking checks", "", "", "", "", ""],
      ["ads-management.reporting", "Monthly reporting", "", "", "", "", ""],
      ["ads-management.contact", "Direct point of contact", "", "", "", "", ""],
      ["ads-management.second-platform", "Second platform management", null, null, null, null, ""],
    ],
  },
  {
    ids: ["local-seo-essentials", "local-seo-growth", "local-seo-advanced"],
    rows: [
      ["local-seo.new-pages", "New pages or articles", "Up to 2", "Up to 8", "Up to 20"],
      ["local-seo.existing-pages", "Existing page improvements", "Up to 4", "Up to 8", "Up to 20"],
      ["local-seo.gbp-posts", "Monthly GBP posts", "4", "4", "8"],
      ["local-seo.keyword-tracking", "Keyword tracking", "", "", ""],
      ["local-seo.gbp-management", "GBP management", "", "", ""],
      ["local-seo.review-responses", "Review responses", "", "", ""],
      ["local-seo.technical-monitoring", "Technical SEO monitoring", "", "", ""],
      ["local-seo.meta-titles", "Meta title and CTR optimisation", "", "", ""],
      ["local-seo.internal-linking", "Internal linking improvements", "", "", ""],
      ["local-seo.reporting", "Monthly reporting", "", "", ""],
      ["local-seo.direct-contact", "Direct point of contact", "", "", ""],
      ["local-seo.competitor-research", "Ongoing competitor research", null, "", ""],
      ["local-seo.citations", "Local citation management", null, "", ""],
      ["local-seo.keyword-opportunities", "Proactive keyword research", null, "", ""],
      ["local-seo.geographical-strategy", "Geographical expansion strategy", null, "", ""],
      ["local-seo.aeo", "AEO & GEO optimisation", "Foundational", "Ongoing", "Advanced"],
      ["local-seo.content-gaps", "Content gap analysis", null, null, ""],
      ["local-seo.cro", "Conversion rate optimisation", null, null, ""],
      ["local-seo.ai-monitoring", "AI search visibility monitoring", null, null, ""],
      ["local-seo.backlinks", "Backlink opportunity research", null, null, ""],
    ],
  },
  {
    ids: ["gbp-setup", "gbp-optimisation"],
    rows: [
      ["gbp.eligibility", "Eligibility check and profile creation", "", null],
      ["gbp.duplicates", "Duplicate and existing listing check", "", null],
      ["gbp.verification", "Verification assistance", "", null],
      ["gbp.audit", "Profile audit", null, ""],
      ["gbp.competitors", "Local competitor review", null, ""],
      ["gbp.categories", "Categories, description and services", "", ""],
      ["gbp.business-info", "Business information, hours and contact details", "", ""],
      ["gbp.imagery", "Imagery and branding", "", ""],
      ["gbp.links", "Website links and UTM tracking", "", ""],
      ["gbp.initial-post", "Initial profile post", "", ""],
      ["gbp.review-qr", "Branded review QR code and direct link", "", ""],
      ["gbp.review-process", "Review collection recommendation", null, ""],
    ],
  },
  {
    ids: ["business-email-setup", "business-email-migration"],
    rows: [
      ["email.one-mailbox", "One new mailbox", "", null],
      ["email.provider-setup", "Provider account setup", "", "Destination provider"],
      ["email.aliases", "Aliases within the standard scope", "", null],
      ["email.dns", "Domain, DNS and mail routing", "", ""],
      ["email.authentication", "SPF, DKIM and DMARC", "", ""],
      ["email.access", "Desktop and mobile access", "", null],
      ["email.testing", "Send and receive testing", "", ""],
      ["email.assessment", "Assessment of the existing email system", null, ""],
      ["email.historical-mail", "Historical email migration", null, ""],
      ["email.contacts-calendars", "Contacts and calendars where supported", null, ""],
      ["email.cutover", "Mail routing cutover", null, ""],
    ],
  },
  {
    ids: [
      "new-business-launch",
      "business-relaunch",
      "ultimate-growth",
      "lead-generation-starter",
    ],
    rows: [
      ["flagship.website", "New website", "10 pages", "25 pages", "75 pages", null],
      ["flagship.migration", "Website migration", "", "", "", null],
      ["flagship.advanced-cms", "Advanced CMS", null, "", "", null],
      ["flagship.email", "Business email setup", "", null, "", null],
      ["flagship.gbp", "GBP setup or optimisation", "", "", "", ""],
      ["flagship.review-qr", "Google review QR code", "", "", "", ""],
      ["flagship.seo-strategy", "Comprehensive SEO strategy", null, null, "", null],
      ["flagship.aeo", "AEO & GEO strategy", null, null, "", null],
      ["flagship.ads-setup", "Google Ads setup", null, null, "", ""],
      ["flagship.landing-pages", "Dedicated advertising landing pages", null, null, null, ""],
      ["flagship.tracking", "Conversion tracking", "", "", "", ""],
      ["flagship.saving", "Individual service saving", "£75", "£100", "£225", "£50"],
    ],
  },
];

const featureFamilyTitle = {
  website: "Website",
  hosting: "Hosting",
  "ads-setup": "Ads setup",
  "ads-management": "Ads management",
  "local-seo": "Local SEO",
  gbp: "Google Business Profile",
  email: "Business email",
  flagship: "Flagship",
};

function featureEntryName(key, label) {
  const title = featureFamilyTitle[key.split(".")[0]];
  if (!title) throw new Error(`No feature family for ${key}`);
  return `${title}: ${label}`;
}

const featureCatalog = [];
const serviceFeatures = {};

for (const family of featureFamilies) {
  for (const id of family.ids) serviceFeatures[id] = {};
  for (const row of family.rows) {
    const [key, label, ...values] = row;
    if (values.length !== family.ids.length) {
      throw new Error(`${key} has ${values.length} values for ${family.ids.length} services`);
    }
    featureCatalog.push([key, featureEntryName(key, label)]);
    family.ids.forEach((id, index) => {
      if (values[index] !== null) serviceFeatures[id][key] = values[index];
    });
  }
}

function featureBlocks(serviceId) {
  const values = serviceFeatures[serviceId];
  if (!values) throw new Error(`No features for ${serviceId}`);
  return featureCatalog
    .filter(([key]) => Object.prototype.hasOwnProperty.call(values, key))
    .map(([key]) => ({
      _uid: uid(),
      component: "pricing_feature_value",
      feature: key,
      label: values[key],
    }));
}

function serviceContent(service) {
  return {
    _uid: uid(),
    component: "pricing_service",
    service_id: service.id,
    display_name: service.name,
    headline: service.headline || "",
    summary: service.summary,
    ideal_for: service.ideal_for || "",
    positioning: service.positioning,
    family: service.family,
    billing_type: service.billing_type,
    price_gbp: service.price_gbp,
    price_qualifier: service.price_qualifier,
    price_context: service.price_context || "",
    allowance: service.allowance || "",
    features: service.overview_only ? [] : featureBlocks(service.id),
    conditions: service.conditions,
    detail_path: service.detail_path || "",
    meta_title: service.meta_title,
    meta_description: service.meta_description,
  };
}

async function ensureStory({ name, slug, parentId, content, isStartpage = false }) {
  const parent = await api(`/stories/${parentId}`);
  const fullSlug = isStartpage
    ? parent.story.full_slug
    : `${parent.story.full_slug}/${slug}`;
  const existing = await findStory(fullSlug);
  if (existing) {
    console.log("Exists story", existing.full_slug);
    return existing;
  }
  await pause();
  const created = await api("/stories/", {
    method: "POST",
    body: JSON.stringify({
      story: {
        name,
        slug,
        parent_id: parentId,
        is_startpage: isStartpage,
        content,
      },
      publish: 0,
    }),
  });
  console.log("Created draft", created.story.full_slug);
  return created.story;
}

async function allowPricingCards(componentsByName) {
  const servicePage = componentsByName.get("service_page");
  if (!servicePage) {
    console.log("service_page component was not found. Pricing cards were not added to it.");
    return;
  }
  const schema = servicePage.schema || {};
  const blocks = schema.blocks;
  if (!blocks || blocks.type !== "bloks") {
    console.log("service_page has no bloks field named blocks. Left it unchanged.");
    return;
  }
  const whitelist = Array.isArray(blocks.component_whitelist)
    ? blocks.component_whitelist
    : null;
  if (!blocks.restrict_components || !whitelist) {
    console.log("service_page does not restrict nested blocks. pricing_cards can be inserted without a schema change.");
    return;
  }
  if (whitelist.includes("pricing_cards")) {
    console.log("service_page already allows pricing_cards");
    return;
  }
  const nextWhitelist = [...whitelist, "pricing_cards"];
  await pause();
  await api(`/components/${servicePage.id}`, {
    method: "PUT",
    body: JSON.stringify({
      component: {
        ...servicePage,
        schema: {
          ...schema,
          blocks: { ...blocks, component_whitelist: nextWhitelist },
        },
      },
    }),
  });
  console.log("Added pricing_cards to service_page");
}

function schemaForCompare(schema) {
  return Object.fromEntries(
    Object.entries(schema || {}).map(([key, field]) => {
      const { id, ...rest } = field;
      return [key, rest];
    })
  );
}

async function upsertComponent(existing, definition, groupUuid) {
  const payload = {
    name: definition.name,
    display_name: definition.display_name,
    is_root: definition.is_root,
    is_nestable: definition.is_nestable,
    schema: definition.schema,
    component_group_uuid: existing?.component_group_uuid || groupUuid,
  };
  if (!existing) {
    await api("/components/", {
      method: "POST",
      body: JSON.stringify({ component: payload }),
    });
    console.log("Created component", definition.name);
    return;
  }
  const sameSchema =
    JSON.stringify(schemaForCompare(existing.schema)) ===
    JSON.stringify(schemaForCompare(definition.schema));
  if (sameSchema) {
    console.log("Schema current", definition.name);
    return;
  }
  await api(`/components/${existing.id}`, {
    method: "PUT",
    body: JSON.stringify({ component: payload }),
  });
  console.log("Updated component", definition.name);
}

async function listDatasourceEntries(datasourceId) {
  const entries = [];
  for (let page = 1; page < 20; page += 1) {
    const batch = await api(
      `/datasource_entries/?datasource_id=${datasourceId}&per_page=100&page=${page}`
    );
    const rows = batch.datasource_entries || [];
    entries.push(...rows);
    if (rows.length < 100) break;
  }
  return entries;
}

async function realignFeaturePrefix(prefix) {
  const data = await api("/datasources/");
  const source = (data.datasources || []).find((item) => item.slug === "pricing-features");
  if (!source) return;
  const entries = await listDatasourceEntries(source.id);
  const wanted = featureCatalog.filter(([key]) => key.startsWith(prefix));
  const familyEntries = entries.filter((entry) => String(entry.value || "").startsWith(prefix));
  const orderMatches =
    familyEntries.map((entry) => entry.value).join("|") === wanted.map(([key]) => key).join("|");
  const namesMatch = wanted.every(([key, name]) => {
    return familyEntries.find((entry) => entry.value === key)?.name === name;
  });
  if (orderMatches && namesMatch && familyEntries.length === wanted.length) {
    console.log(`${prefix} features already aligned`);
    return;
  }
  for (const entry of familyEntries) {
    await api(`/datasource_entries/${entry.id}`, { method: "DELETE" });
    console.log("Deleted feature", entry.value);
  }
}

async function realignWebsiteFeatures() {
  const data = await api("/datasources/");
  const source = (data.datasources || []).find((item) => item.slug === "pricing-features");
  if (!source) return;
  const entries = await listDatasourceEntries(source.id);
  const wanted = featureCatalog.filter(([key]) => key.startsWith("website."));
  const websiteEntries = entries.filter((entry) => String(entry.value || "").startsWith("website."));
  const orderMatches =
    websiteEntries.map((entry) => entry.value).join("|") === wanted.map(([key]) => key).join("|");
  const namesMatch = wanted.every(([key, name]) => {
    return websiteEntries.find((entry) => entry.value === key)?.name === name;
  });
  if (orderMatches && namesMatch && websiteEntries.length === wanted.length) {
    console.log("Website features already aligned");
    return;
  }
  for (const entry of websiteEntries) {
    await api(`/datasource_entries/${entry.id}`, { method: "DELETE" });
    console.log("Deleted feature", entry.value);
  }
}

async function ensureFeatureDatasource() {
  const data = await api("/datasources/");
  let source = (data.datasources || []).find((item) => item.slug === "pricing-features");
  if (!source) {
    const created = await api("/datasources/", {
      method: "POST",
      body: JSON.stringify({
        datasource: { name: "Pricing features", slug: "pricing-features" },
      }),
    });
    source = created.datasource;
    console.log("Created datasource pricing-features");
  } else {
    console.log("Exists datasource pricing-features");
  }

  const entries = await listDatasourceEntries(source.id);
  const byValue = new Map(entries.map((entry) => [entry.value, entry]));
  for (const [value, name] of featureCatalog) {
    const existing = byValue.get(value);
    if (existing?.name === name) continue;
    if (existing) {
      await api(`/datasource_entries/${existing.id}`, {
        method: "PUT",
        body: JSON.stringify({
          datasource_entry: { name, value, datasource_id: source.id },
        }),
      });
      console.log("Renamed feature", value);
      continue;
    }
    await api("/datasource_entries/", {
      method: "POST",
      body: JSON.stringify({
        datasource_entry: { datasource_id: source.id, name, value },
      }),
    });
    console.log("Created feature", value);
  }
}

async function ensurePricingFeatures(groupUuid) {
  const catalogKeys = new Set(featureCatalog.map(([key]) => key));
  if (catalogKeys.size !== featureCatalog.length) throw new Error("Duplicate feature keys");
  const catalogNames = new Set(featureCatalog.map(([, name]) => name));
  if (catalogNames.size !== featureCatalog.length) throw new Error("Duplicate feature names");
  for (const service of services) {
    if (service.overview_only) continue;
    if (!serviceFeatures[service.id]) throw new Error(`No features for ${service.id}`);
  }

  await realignWebsiteFeatures();
  await realignFeaturePrefix("hosting.");
  await realignFeaturePrefix("local-seo.");
  await realignFeaturePrefix("flagship.");
  await ensureFeatureDatasource();
  const all = await allComponents();
  const byName = new Map(all.map((component) => [component.name, component]));
  await upsertComponent(
    byName.get("pricing_feature_value"),
    components.find((component) => component.name === "pricing_feature_value"),
    groupUuid
  );
  await upsertComponent(
    byName.get("pricing_service"),
    components.find((component) => component.name === "pricing_service"),
    groupUuid
  );
  await upsertComponent(
    byName.get("pricing_flagship"),
    components.find((component) => component.name === "pricing_flagship"),
    groupUuid
  );
}

const featureManagedFamilies = new Set(["website", "hosting", "local_seo"]);

function catalogueCopyDrift(content, service) {
  return (
    (content.display_name || "") !== service.name ||
    (content.headline || "") !== (service.headline || "") ||
    (content.summary || "") !== (service.summary || "") ||
    (content.ideal_for || "") !== (service.ideal_for || "") ||
    (content.positioning || "") !== (service.positioning || "") ||
    (content.price_context || "") !== (service.price_context || "") ||
    (content.detail_path || "") !== (service.detail_path || "")
  );
}

async function syncCatalogueFeatures() {
  for (const service of services) {
    const listed = await findStory(`catalogue/${service.id}`);
    if (!listed) throw new Error(`Missing catalogue story ${service.id}`);
    const full = await api(`/stories/${listed.id}`);
    const content = { ...full.story.content };
    const migrated = Array.isArray(content.features) && content.features.length > 0;
    const stored = (content.features || []).map((feature) => `${feature.feature}|${feature.label || ""}`);
    const expected = service.overview_only
      ? []
      : featureBlocks(service.id).map((feature) => `${feature.feature}|${feature.label}`);
    const featureDrift =
      featureManagedFamilies.has(service.family) && stored.join("\n") !== expected.join("\n");
    const copyDrift = catalogueCopyDrift(content, service);
    if (
      (migrated || service.overview_only) &&
      !("inclusions" in content) &&
      !("exclusions" in content) &&
      !featureDrift &&
      !copyDrift
    ) {
      console.log("Features current", service.id);
      continue;
    }
    delete content.inclusions;
    delete content.exclusions;
    if (!service.overview_only && (!migrated || featureDrift || "inclusions" in content)) {
      content.features = featureBlocks(service.id);
    }
    content.display_name = service.name;
    content.headline = service.headline || "";
    content.summary = service.summary;
    content.ideal_for = service.ideal_for || "";
    content.positioning = service.positioning;
    content.price_context = service.price_context || "";
    content.detail_path = service.detail_path || "";
    await api(`/stories/${listed.id}`, {
      method: "PUT",
      body: JSON.stringify({
        story: {
          name: service.name,
          slug: full.story.slug,
          content,
        },
        publish: full.story.published ? 1 : 0,
      }),
    });
    console.log("Updated catalogue", service.id, (content.features || []).length);
  }
}

async function putStory(full, content, name = full.story.name) {
  await api(`/stories/${full.story.id}`, {
    method: "PUT",
    body: JSON.stringify({
      story: {
        name,
        slug: full.story.slug,
        content,
      },
      publish: full.story.published ? 1 : 0,
    }),
  });
}

async function syncFlagships() {
  for (const flagship of flagships) {
    const listed = await findStory(`packages/growth/${flagship.slug}`);
    if (!listed) throw new Error(`Missing flagship ${flagship.slug}`);
    const full = await api(`/stories/${listed.id}`);
    const content = { ...full.story.content };
    const expected = featureBlocks(flagship.id);
    const stored = (content.features || []).map((feature) => `${feature.feature}|${feature.label || ""}`);
    const wanted = expected.map((feature) => `${feature.feature}|${feature.label}`);
    const featureDrift = stored.join("\n") !== wanted.join("\n");
    const copyDrift =
      (content.headline || "") !== (flagship.headline || "") ||
      (content.summary || "") !== (flagship.summary || "") ||
      (content.ideal_for || "") !== (flagship.ideal_for || "") ||
      (content.positioning || "") !== (flagship.positioning || "");
    if (!featureDrift && !copyDrift) {
      console.log("Flagship current", flagship.id);
      continue;
    }
    if (featureDrift) content.features = expected;
    content.headline = flagship.headline || "";
    content.summary = flagship.summary || "";
    content.ideal_for = flagship.ideal_for || "";
    content.positioning = flagship.positioning;
    await putStory(full, content);
    console.log("Updated flagship", flagship.id, content.features.length);
  }
}

function storyUuids(value) {
  if (Array.isArray(value)) return value.filter(Boolean);
  if (typeof value === "string" && value.trim()) {
    return value.split(",").map((item) => item.trim()).filter(Boolean);
  }
  return [];
}

async function syncOverviewRelations(serviceUuids) {
  const gbpListed = await findStory("packages/google-business-profile");
  const gbp = await api(`/stories/${gbpListed.id}`);
  const gbpContent = { ...gbp.story.content };
  const ongoing = serviceUuids.get("gbp-ongoing-management");
  const gbpHeading = "Ongoing management";
  const gbpIntroduction =
    "Ongoing Google Business Profile management is included in the Local SEO subscriptions. It is not a separate monthly service.";
  const gbpServices = storyUuids(gbpContent.secondary_services);
  if (
    gbpServices.length === 1 &&
    gbpServices[0] === ongoing &&
    gbpContent.secondary_heading === gbpHeading &&
    gbpContent.secondary_introduction === gbpIntroduction
  ) {
    console.log("GBP overview current");
  } else {
    gbpContent.secondary_heading = gbpHeading;
    gbpContent.secondary_introduction = gbpIntroduction;
    gbpContent.secondary_services = [ongoing];
    await putStory(gbp, gbpContent);
    console.log("Updated GBP overview");
  }

  const adsListed = await findStory("packages/google-ads");
  const ads = await api(`/stories/${adsListed.id}`);
  const adsContent = { ...ads.story.content };
  const adsIntroduction =
    "Google Ads and Microsoft Ads use the same management fee, based on monthly advertising spend. Managing both platforms adds the additional platform fee. Every spend band includes the same management work.";
  if (adsContent.secondary_introduction === adsIntroduction) {
    console.log("Google Ads overview current");
    return;
  }
  adsContent.secondary_introduction = adsIntroduction;
  await putStory(ads, adsContent);
  console.log("Updated Google Ads overview");
}

async function main() {
  const ids = new Set(services.map((service) => service.id));
  if (ids.size !== services.length) throw new Error("Duplicate service ids");

  for (const flagship of flagships) {
    const total = flagship.included.reduce((sum, id) => {
      const service = services.find((item) => item.id === id);
      if (!service) throw new Error(`Missing included service ${id}`);
      return sum + Number(service.price_gbp);
    }, 0);
    if (total !== flagship.expectedTotal) {
      throw new Error(`${flagship.id} totalled ${total}, expected ${flagship.expectedTotal}`);
    }
  }

  const existing = await allComponents();
  const names = new Set(existing.map((component) => component.name));
  const groupUuid = await ensureComponentGroup(existing);

  for (const component of components) {
    if (names.has(component.name)) {
      console.log("Exists component", component.name);
      continue;
    }
    await pause();
    await api("/components/", {
      method: "POST",
      body: JSON.stringify({
        component: { ...component, component_group_uuid: groupUuid },
      }),
    });
    console.log("Created component", component.name);
  }

  const refreshed = await allComponents();
  await allowPricingCards(new Map(refreshed.map((component) => [component.name, component])));
  await ensurePricingFeatures(groupUuid);

  const catalogue = await ensureFolder("Catalogue", "catalogue", 0);
  const serviceUuids = new Map();
  for (const service of services) {
    const story = await ensureStory({
      name: service.name,
      slug: service.id,
      parentId: catalogue.id,
      content: serviceContent(service),
    });
    serviceUuids.set(service.id, story.uuid);
  }
  await syncCatalogueFeatures();

  const packagesFolder = await ensureFolder("Packages", "packages", 0);
  const websitesFolder = await ensureFolder("Websites", "websites", packagesFolder.id);
  const growthFolder = await ensureFolder("Growth", "growth", packagesFolder.id);

  const flagshipUuids = new Map();
  for (const flagship of flagships) {
    const story = await ensureStory({
      name: flagship.name,
      slug: flagship.slug,
      parentId: growthFolder.id,
      content: {
        _uid: uid(),
        component: "pricing_flagship",
        package_id: flagship.id,
        display_name: flagship.name,
        headline: flagship.headline || "",
        summary: flagship.summary || "",
        ideal_for: flagship.ideal_for || "",
        positioning: flagship.positioning,
        audience: flagship.audience,
        features: featureBlocks(flagship.id),
        price_gbp: flagship.price_gbp,
        price_qualifier: "from",
        included_services: flagship.included.map((id) => serviceUuids.get(id)),
        included_note: flagship.included_note,
        optional_services: flagship.optional.map((id) => serviceUuids.get(id)),
        optional_note: flagship.optional_note,
        meta_title: flagship.meta_title,
        meta_description: flagship.meta_description,
      },
    });
    flagshipUuids.set(flagship.id, story.uuid);
  }
  await syncFlagships(growthFolder.id);
  await syncOverviewRelations(serviceUuids);

  const websiteIds = [
    "starter-website",
    "essential-business-website",
    "professional-business-website",
    "lead-generation-website",
  ];

  await ensureStory({
    name: "Website packages",
    slug: "websites",
    parentId: websitesFolder.id,
    isStartpage: true,
    content: {
      _uid: uid(),
      component: "package_overview",
      display_name: "Website packages",
      introduction:
        "Four website packages, from a simple professional presence to a research-led lead generation site. Each price is a guide for a typical project. The final quotation confirms the scope.",
      services: websiteIds.map((id) => serviceUuids.get(id)),
      show_detail_links: true,
      secondary_heading: "",
      secondary_introduction: "",
      secondary_services: [],
      flagships: [],
      meta_title: "Website Packages | Bunker Digital",
      meta_description:
        "Compare Bunker Digital website packages, from a Starter Website at £250 to a Lead Generation Website at £1,495.",
    },
  });

  for (const id of websiteIds) {
    const service = services.find((item) => item.id === id);
    await ensureStory({
      name: service.name,
      slug: websiteDetailSlugs[id],
      parentId: websitesFolder.id,
      content: {
        _uid: uid(),
        component: "package_detail",
        service: serviceUuids.get(id),
      },
    });
  }

  async function overview(name, slug, content) {
    await ensureStory({
      name,
      slug,
      parentId: packagesFolder.id,
      content: {
        _uid: uid(),
        component: "package_overview",
        secondary_heading: "",
        secondary_introduction: "",
        secondary_services: [],
        flagships: [],
        show_detail_links: false,
        ...content,
      },
    });
  }

  await overview("Hosting", "hosting", {
    display_name: "Hosting and maintenance",
    introduction:
      "Optional managed hosting for a Bunker Digital website. Both plans include the same core technical care and a direct point of contact. You can host the site elsewhere.",
    services: ["essential-hosting", "professional-hosting"].map((id) => serviceUuids.get(id)),
    meta_title: "Website Hosting and Maintenance | Bunker Digital",
    meta_description:
      "Optional website hosting and maintenance. Essential is £15 a month. Professional is £25 a month.",
  });

  await overview("Google Ads", "google-ads", {
    display_name: "Google Ads setup and management",
    introduction:
      "Setup is a one-off fee. Management is a separate monthly fee based on advertising spend. The same prices apply to Microsoft Ads. Advertising spend is paid to the platform, not to Bunker Digital.",
    services: [
      "standard-campaign-setup",
      "campaign-setup-with-landing-pages",
      "additional-platform-setup",
    ].map((id) => serviceUuids.get(id)),
    secondary_heading: "Monthly management",
    secondary_introduction:
      "Every spend band includes the same management work. A second platform uses the combined spend for the base fee, plus the additional platform fee.",
    secondary_services: [
      "ads-management-500",
      "ads-management-1000",
      "ads-management-10000",
      "ads-management-over-10000",
      "additional-platform-management",
    ].map((id) => serviceUuids.get(id)),
    meta_title: "Google Ads Packages | Bunker Digital",
    meta_description:
      "Google Ads setup from £250 and monthly management from £125. Advertising spend is separate.",
  });

  await overview("Local SEO", "local-seo", {
    display_name: "Local SEO packages",
    introduction:
      "Three monthly local SEO subscriptions. Each one includes website improvements, Google Business Profile management and reporting. The website is assessed before a subscription starts.",
    services: ["local-seo-essentials", "local-seo-growth", "local-seo-advanced"].map((id) =>
      serviceUuids.get(id)
    ),
    meta_title: "Local SEO Packages | Bunker Digital",
    meta_description:
      "Local SEO Essentials £150, Growth £300 and Advanced £500 a month. Website improvements and Google Business Profile management are included.",
  });

  await overview("Google Business Profile", "google-business-profile", {
    display_name: "Google Business Profile",
    introduction:
      "Two one-off services. Setup is for a new profile and already includes the initial optimisation. Optimisation is for an existing profile. Ongoing management is part of Local SEO.",
    services: ["gbp-setup", "gbp-optimisation"].map((id) => serviceUuids.get(id)),
    meta_title: "Google Business Profile Services | Bunker Digital",
    meta_description:
      "Google Business Profile setup or optimisation for £100, including a branded review QR code.",
  });

  await overview("Business email", "business-email", {
    display_name: "Business email",
    introduction:
      "Professional email on the business domain. Setup of one mailbox starts at £75. Moving an existing mailbox is quoted for the actual provider and volume. Provider licences are separate.",
    services: ["business-email-setup", "business-email-migration"].map((id) =>
      serviceUuids.get(id)
    ),
    meta_title: "Business Email Services | Bunker Digital",
    meta_description:
      "Business email setup from £75 for one mailbox. Migrations are quoted individually. Provider licences are separate.",
  });

  await ensureStory({
    name: "Flagship packages",
    slug: "growth",
    parentId: growthFolder.id,
    isStartpage: true,
    content: {
      _uid: uid(),
      component: "package_overview",
      display_name: "Flagship packages",
      introduction:
        "Four packages for a specific business situation. Each one is built from individual services, with the standalone prices and the saving shown. Monthly services are optional.",
      services: [],
      show_detail_links: false,
      secondary_heading: "",
      secondary_introduction: "",
      secondary_services: [],
      flagships: flagships.map((flagship) => flagshipUuids.get(flagship.id)),
      meta_title: "Business Packages | Bunker Digital",
      meta_description:
        "New Business Launch, Business Relaunch, Ultimate Growth and Lead Generation Starter. Guide prices from £445.",
    },
  });

  console.log("Pricing catalogue seed complete. Stories were left unpublished.");
}

main().catch((error) => {
  console.error(error.message);
  if (error.details) console.error(JSON.stringify(error.details, null, 2).slice(0, 4000));
  process.exit(1);
});
