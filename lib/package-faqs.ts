export type PackageFaq = {
  question: string;
  answer: string;
};

export const packageFaqs: Record<string, PackageFaq[]> = {
  "/packages/websites/starter": [
    {
      question: "What does the starter website include?",
      answer:
        "A branded site of up to five pages, or a single page where that fits better. The price includes the design, the writing, a mobile layout, an enquiry form, basic on-page SEO and the technical setup. Domain connection is included. SSL is included when Bunker Digital hosts the site.",
    },
    {
      question: "Is £250 the final price?",
      answer:
        "£250 is the guide price for a straightforward site. The quotation confirms the scope before any work starts. Domain renewal is separate.",
    },
    {
      question: "Can I edit the site myself?",
      answer:
        "The starter site does not include a content management system. Small changes such as contact details, hours, text and images are covered if you add hosting.",
    },
    {
      question: "Is hosting included?",
      answer:
        "Hosting and maintenance is £15 a month, with no long-term contract.",
    },
    {
      question: "What sits outside this price?",
      answer:
        "Analytics, Search Console, conversion tracking and moving an existing website are not part of the starter build. A blog, case studies, business email and Google Business Profile setup are separate. Those are available on the larger website packages or as their own services.",
    },
  ],
  "/packages/websites/essential": [
    {
      question: "What do I get for £595?",
      answer:
        "A business website of up to ten pages, including individual service pages. You can edit the agreed text, images and service details. The build includes testimonials or a simple gallery where they suit the business, Google Analytics, Search Console and enquiry tracking. A straightforward move from an existing site, including URL mapping and redirects, is included.",
    },
    {
      question: "How is this different from the starter website?",
      answer:
        "The starter site is up to five pages and does not include a content management system, analytics or a migration. Essential adds those, and hosting is £25 a month rather than £15.",
    },
    {
      question: "Is £595 the final price?",
      answer:
        "It is the guide price for a typical business site. The quotation confirms the page count and whether an existing site needs to be moved.",
    },
    {
      question: "Is hosting included?",
      answer:
        "Professional Hosting and Maintenance is £25 a month, with no long-term contract.",
    },
    {
      question: "Does this include a full SEO programme?",
      answer:
        "The build includes on-page SEO, technical foundations and tracking. Ongoing local SEO, keyword research for a service and location strategy, advertising and Google Business Profile work are separate.",
    },
  ],
  "/packages/websites/professional": [
    {
      question: "What does the £995 website include?",
      answer:
        "A more bespoke site of up to 25 pages, with a fuller migration where you are replacing an existing site. It includes initial keyword research for your core services, stronger SEO foundations, and room for a blog, insights, case studies or a portfolio where they are relevant. You also get analytics, Search Console and conversion tracking.",
    },
    {
      question: "Are all 25 pages researched landing pages?",
      answer:
        "No. Twenty-five is the page allowance for the business site. A set of individually researched service and location pages is the lead generation website, from £1,495.",
    },
    {
      question: "Is the design different from the smaller websites?",
      answer:
        "Yes. Professional uses a more bespoke design. Starter uses established layouts, and Essential is a standard business site within that system.",
    },
    {
      question: "What is still quoted separately?",
      answer:
        "Ecommerce, booking systems, custom software and unusually large migrations. Hosting and maintenance is £25 a month. Google Business Profile, paid advertising and ongoing SEO are separate unless you choose a growth package that includes them.",
    },
    {
      question: "Is £995 fixed?",
      answer:
        "It is the guide price for a typical professional business site. The quotation sets the page count and any migration work before the project starts.",
    },
    {
      question: "Can I pay monthly?",
      answer:
        "Yes. Monthly payment can be arranged separately. Get in contact and we can discuss it with you.",
    },
  ],
  "/packages/websites/lead-generation": [
    {
      question: "What is included from £1,495?",
      answer:
        "A research-led website of up to 75 pages, including service and location pages where the research supports them. The price covers keyword and competitor research, the page structure, SEO-focused content, internal linking, and AI search optimisation. The site is also structured so paid traffic has a clear destination.",
    },
    {
      question: "Do I have to use all 75 pages?",
      answer:
        "No. Seventy-five is the maximum. Pages are added where there is a real service area and real search demand, not to fill the allowance.",
    },
    {
      question: "Are Google Ads included?",
      answer:
        "Campaign setup, management and advertising spend are separate. This website gives the campaigns a proper destination. Setup starts at £250, or you can take the Ultimate Growth package, which includes this website and a standard campaign setup.",
    },
    {
      question: "Do you guarantee rankings or leads?",
      answer:
        "No. The work is the research, the structure and the content. Rankings, AI citations and enquiry volume are not guaranteed.",
    },
    {
      question: "Is hosting included?",
      answer:
        "Professional Hosting and Maintenance is £25 a month.",
    },
    {
      question: "Can I pay monthly?",
      answer:
        "Yes. Monthly payment can be arranged separately. Get in contact and we can discuss it with you.",
    },
  ],
  "/packages/growth/new-business-launch": [
    {
      question: "What is in the £695?",
      answer:
        "An Essential Business Website, setup of one Google Business Profile, and one professional mailbox on your domain. Bought separately, those three are £770.",
    },
    {
      question: "Does the profile setup get charged twice?",
      answer:
        "No. Profile setup already includes the first optimisation, so that £100 is not added again.",
    },
    {
      question: "Is business email fully covered?",
      answer:
        "The package includes setup of one mailbox, from the usual £75 setup fee. The email provider's own licence is separate, as is domain registration and renewal. Moving an existing mailbox is a separate quote.",
    },
    {
      question: "Is hosting, advertising or SEO included?",
      answer:
        "Professional hosting is £25 a month. Google Ads management and local SEO can be added later.",
    },
    {
      question: "Who is this package for?",
      answer:
        "A new business that does not yet have a website, a Google Business Profile or a professional email address. An established business replacing an old site is usually better on Business Relaunch.",
    },
  ],
  "/packages/growth/business-relaunch": [
    {
      question: "What is in the £995?",
      answer:
        "A Professional Business Website and optimisation of one existing Google Business Profile. Bought separately, those are £1,095. The website can replace an outdated, self-built or platform site, including GoDaddy, IONOS, Wix and WordPress.",
    },
    {
      question: "What if the business has no Google profile yet?",
      answer:
        "Setup replaces optimisation. Both are £100, so the package price stays the same.",
    },
    {
      question: "Is email included?",
      answer:
        "No. A new mailbox starts at £75. Moving mail from an existing provider is quoted once the provider, mailbox count and amount of history are known.",
    },
    {
      question: "Is hosting included?",
      answer:
        "Professional Hosting and Maintenance is £25 a month, with no long-term contract.",
    },
    {
      question: "Does the relaunch include ongoing SEO or ads?",
      answer:
        "No. Local SEO starts at £150 a month and Google Ads management starts at £125 a month. Either can be added after the new site is live.",
    },
    {
      question: "Can I pay monthly?",
      answer:
        "Yes. Monthly payment can be arranged separately. Get in contact and we can discuss it with you.",
    },
  ],
  "/packages/growth/ultimate-growth": [
    {
      question: "What does £1,695 include?",
      answer:
        "The lead generation website, a standard Google Ads campaign setup, one Google Business Profile service, and one business mailbox. Bought as separate services, the comparable total is £1,920. Profile setup or optimisation is chosen to match the business, and only one £100 profile fee is included.",
    },
    {
      question: "What do I still pay on top?",
      answer:
        "Advertising spend is paid to Google. The email provider's licence is separate. Hosting is £25 a month, Google Ads management starts at £125 a month, and Local SEO Essentials is £150 a month. At the lowest advertising band, those three together are £300 a month.",
    },
    {
      question: "Is the ads management in the £1,695?",
      answer:
        "No. The package includes the campaign setup. Monthly management is a separate subscription, priced by how much you spend on ads.",
    },
    {
      question: "How many pages does the website include?",
      answer:
        "Up to 75, used where the research supports a page. The allowance is a maximum, not a target.",
    },
    {
      question: "Are leads or rankings guaranteed?",
      answer:
        "No. The package covers the website, the campaign build, the profile and the mailbox. It does not guarantee enquiry numbers, rankings or return on ad spend.",
    },
    {
      question: "Can I pay monthly?",
      answer:
        "Yes. Monthly payment can be arranged separately. Get in contact and we can discuss it with you.",
    },
  ],
  "/packages/growth/lead-generation-starter": [
    {
      question: "What do I get for £445?",
      answer:
        "Google Ads setup with dedicated landing pages, plus one Google Business Profile service. Bought separately, those are £495. It is for a business that wants paid enquiries without a full website rebuild.",
    },
    {
      question: "Is this a new website?",
      answer:
        "No. There is no full business website, no content management system and no SEO programme. Business email is not included.",
    },
    {
      question: "Is the monthly management included?",
      answer:
        "Google Ads management starts at £125 a month. Advertising spend is paid to Google.",
    },
    {
      question: "Who hosts the landing pages?",
      answer:
        "Bunker Digital hosts them, and makes reasonable amendments, while ads management stays active. If management stops, that hosting stops with it.",
    },
    {
      question: "How many landing pages are included?",
      answer:
        "The number is confirmed in the quotation. There is no fixed public allowance.",
    },
  ],
  "/packages/google-ads": [
    {
      question: "What is the difference between setup and management?",
      answer:
        "Setup is the one-off build of the account. Standard setup is £250. Setup with dedicated landing pages starts at £395. Management is the monthly work after launch, priced by advertising spend: £125, £200, £450 or £650 a month.",
    },
    {
      question: "Does the fee include the ads themselves?",
      answer:
        "No. Advertising spend is paid to Google or Microsoft. The prices on this page are for setup and management.",
    },
    {
      question: "Do I have to stay for a minimum term?",
      answer:
        "No. Management has no long-term contract. The fee follows the monthly spend band.",
    },
    {
      question: "Is Microsoft Ads a different price?",
      answer:
        "No. Microsoft Ads uses the same spend bands as Google Ads. The management work in each band is the same.",
    },
    {
      question: "What happens if you take over an existing account?",
      answer:
        "A straightforward takeover can have the £250 setup fee reduced or removed. The quotation says which.",
    },
    {
      question: "Are landing pages a separate website?",
      answer:
        "No. They are campaign destinations, not a full business site. Hosting and reasonable amendments continue while management stays active.",
    },
  ],
  "/packages/local-seo": [
    {
      question: "Which plan should I look at first?",
      answer:
        "Essentials is £150 a month and looks after an existing local presence: up to two new pages, four improvements to current pages, and four Google Business Profile posts. Growth is £300 and adds research, citations and a wider page allowance. Advanced is £500 for competitive markets, with the highest allowances and eight profile posts a month.",
    },
    {
      question: "Are those page numbers a monthly quota?",
      answer:
        "No. They are maximums. Unused allowance does not roll over. Growth replaces the Essentials allowance. It does not stack on top.",
    },
    {
      question: "Is the Google Business Profile included?",
      answer:
        "Yes. Each plan includes one profile: posts, review responses and updates. A second profile is quoted separately. Ongoing profile management is not sold on its own.",
    },
    {
      question: "Does my current website need to be suitable?",
      answer:
        "Yes. The site is assessed before a subscription starts. Rebuilding an unsuitable site is a website project, not part of the monthly fee.",
    },
    {
      question: "What is not included at £150?",
      answer:
        "Essentials does not include ongoing competitor research, citation building or a push into new areas. Those start on the Growth plan. None of the plans guarantee rankings, traffic or revenue.",
    },
  ],
  "/packages/hosting": [
    {
      question: "Can I host the website elsewhere?",
      answer:
        "Yes. These plans are for a Bunker Digital website that we host.",
    },
    {
      question: "What is the difference between £15 and £25?",
      answer:
        "£15 is for a smaller static site, typically the starter website. £25 is for a larger or CMS site. It adds CMS support, broader content changes and minor layout adjustments. Both include hosting, SSL, monitoring, security updates and a direct point of contact.",
    },
    {
      question: "Is there a contract?",
      answer:
        "No long-term contract. Domain renewal is separate on both plans.",
    },
    {
      question: "What counts as a content change?",
      answer:
        "On the £15 plan, reasonable small changes such as contact details, hours, text and images. On the £25 plan, broader edits and help adding content to sections that already exist. A new page, a redesign or new functionality is quoted separately.",
    },
    {
      question: "Does hosting include SEO or email?",
      answer:
        "No. Ongoing SEO, Google Business Profile management, advertising and business email are their own services.",
    },
  ],
  "/packages/google-business-profile": [
    {
      question: "What is the difference between setup and optimisation?",
      answer:
        "Setup is for a business with no profile. It creates one profile, helps with verification, and completes the categories, services, photos and an initial post. Optimisation is the same class of work for a profile that already exists, including an audit and a look at local competitors. Each is a one-off £100.",
    },
    {
      question: "Is £100 a Google charge?",
      answer:
        "No. £100 is Bunker Digital's fee. Google does not charge for the profile. You own the profile.",
    },
    {
      question: "Can you guarantee verification or map rankings?",
      answer:
        "No. Google controls verification. The fee covers the work to prepare and submit the profile, not a guaranteed outcome.",
    },
    {
      question: "Can I pay monthly for the profile on its own?",
      answer:
        "No. Ongoing posts, review responses and profile updates are included in local SEO from £150 a month. They are not a separate subscription.",
    },
    {
      question: "What if the profile is suspended?",
      answer:
        "A complex suspension, a reinstatement or an ownership dispute is outside the £100 fee and is quoted separately.",
    },
  ],
  "/packages/business-email": [
    {
      question: "What does £75 cover?",
      answer:
        "Setup of one mailbox on your own domain, including the DNS and SPF, DKIM and DMARC authentication, plus help connecting it on desktop and mobile. Aliases within the normal scope are included.",
    },
    {
      question: "Is the mailbox itself included?",
      answer:
        "No. The email provider's subscription is separate. Domain registration and renewal are separate.",
    },
    {
      question: "What if I need more than one person?",
      answer:
        "The guide price is one straightforward mailbox. Extra licensed mailboxes, shared mailboxes and unusual security requirements are quoted separately.",
    },
    {
      question: "Can you move email from my current provider?",
      answer:
        "Yes, as a separate piece of work. The price depends on the current provider, the number of mailboxes and how much history needs to move. There is no fixed public price for a migration. It is not included in Business Relaunch or Lead Generation Starter.",
    },
    {
      question: "Is this the same as moving a website?",
      answer:
        "No. A website migration and an email migration are different jobs. A new website package does not move your existing mail.",
    },
  ],
};
