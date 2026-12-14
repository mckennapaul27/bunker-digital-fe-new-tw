# Meta title and description review

Checked on 14 December 2026 against the live site, `https://www.bunkerdigital.co.uk`. Nothing was changed.

## Rules

- A title is 50 to 60 characters.
- A description is 120 to 158 characters.
- A double-pipe title is one with two or more `|` characters, such as `Text | Text | Text`. A single pipe was not treated as a failure.
- The brand does not have to appear in the title.

Counts are the characters in the rendered `<title>` and `<meta name="description">`.

## What was checked

The sitemap lists 529 URLs. One of them, `/services/services`, returns a 404, so 528 pages were read from the sitemap. `/services` is a real page and is missing from the sitemap, so it was fetched as well. That is 529 pages.

Login, password reset, the dashboard, and payment pages are `noindex` and are not in the sitemap. They were left out of the scores.

## Result

Six pages pass both rules. The other 523 fail at least one.

| Section | Pages | Title outside 50–60 | Description outside 120–158 | Double pipe | Passes both |
| --- | ---: | ---: | ---: | ---: | ---: |
| Home | 1 | 0 | 0 | 0 | 1 |
| About | 1 | 0 | 1 | 0 | 0 |
| Services, including the index | 10 | 2 | 7 | 0 | 3 |
| Case studies | 21 | 4 | 18 | 0 | 2 |
| Insights | 5 | 4 | 4 | 0 | 0 |
| Packages | 16 | 11 | 10 | 8 | 0 |
| Work, testimonials, contact, discuss | 4 | 4 | 4 | 0 | 0 |
| Privacy policy | 1 | 1 | 0 | 0 | 0 |
| Location pages | 470 | 260 | 470 | 0 | 0 |
| **Total** | **529** | **286** | **514** | **8** | **6** |

The six that pass:

| Path | Title | Chars | Description chars |
| --- | --- | ---: | ---: |
| `/` | Bunker Digital \| Web Design & Digital Marketing Stockport | 57 | 156 |
| `/services/google-ads-agency-for-small-business` | Google Ads Agency for Small Business \| From £125/month | 54 | 138 |
| `/services/bing-advertising-experts-for-small-business` | Bing Advertising Experts for Small Business \| From £125/mo | 58 | 157 |
| `/services/webdesign-and-seo-paid-ads-management` | Web design, SEO and paid ads management \| Bunker Digital | 56 | 147 |
| `/case-studies/dogworx-custom-software-case-study` | Dogworx Boarding Case Study: Custom Software Solution | 53 | 157 |
| `/case-studies/health-healing-festivals-website-migration-stripe-brevo` | Health & Healing Festivals: Website Rebuild and Migration | 57 | 156 |

## Double pipe

This only happens on the eight package detail and growth package pages. Each one is `Name | From £price | Bunker Digital`.

| Path | Title | Chars |
| --- | --- | ---: |
| `/packages/websites/starter` | Starter Website \| From £250 \| Bunker Digital | 44 |
| `/packages/websites/essential` | Essential Business Website \| From £595 \| Bunker Digital | 55 |
| `/packages/websites/professional` | Professional Business Website \| From £995 \| Bunker Digital | 58 |
| `/packages/websites/lead-generation` | Lead Generation Website \| From £1,495 \| Bunker Digital | 54 |
| `/packages/growth/lead-generation-starter` | Lead Generation Starter \| From £445 \| Bunker Digital | 52 |
| `/packages/growth/new-business-launch` | New Business Launch \| From £695 \| Bunker Digital | 48 |
| `/packages/growth/business-relaunch` | Business Relaunch \| From £995 \| Bunker Digital | 46 |
| `/packages/growth/ultimate-growth` | Ultimate Growth Package \| From £1,695 \| Bunker Digital | 54 |

Four of those titles are also inside 50–60 characters. The pipe pattern still fails the rule. No other page on the site uses two pipes. Every location title uses exactly one.

## Main pages

`Pass` means that field is inside the range. A page can pass one field and fail the other.

### Home, about, and the short index pages

These index titles are all `Label | Bunker Digital`, which is why they land between 25 and 37 characters.

| Path | Title | Chars | Description | Chars | Notes |
| --- | --- | ---: | --- | ---: | --- |
| `/` | Bunker Digital \| Web Design & Digital Marketing Stockport | 57 | Whether you need a complete website redesign, better Google Ads results, or ongoing digital management, Bunker Digital helps you turn clicks into customers. | 156 | Passes both |
| `/about` | About BunkerDigital \| Expert web design and digital strategy | 60 | BunkerDigital is led by developer and digital marketer Paul McKenna. We design and build high performance websites and run effective digital campaigns for businesses that want results without agency complexity. | 210 | Title passes. Description is 52 over. |
| `/services` | Services \| Bunker Digital | 25 | Websites, advertising, local search and the systems behind them, all from one team. | 83 | Not in the sitemap. Title is 25 short. Description is 37 short. |
| `/work` | Our Work \| Bunker Digital | 25 | Explore our portfolio of successful projects and see the results we've delivered for our clients. | 97 | Title is 25 short. Description is 23 short. |
| `/case-studies` | Case Studies \| Bunker Digital | 29 | Learn how we've helped businesses like yours grow their online presence and attract more customers. | 99 | Title is 21 short. Description is 21 short. |
| `/insights` | Insights \| Bunker Digital | 25 | Latest insights, tips, and strategies to help your business grow online. | 72 | Title is 25 short. Description is 48 short. |
| `/testimonials` | Client Testimonials \| Bunker Digital | 36 | We have a 5 star reputation on Bark and Google with over 30+ verified hires on Bark. | 84 | Title is 14 short. Description is 36 short. |
| `/contact` | Contact Us \| Bunker Digital | 27 | Whether it's a question, a change to your website or something new, send us a message and we'll get back to you. | 112 | Title is 23 short. Description is 8 short. |
| `/discuss-project` | Discuss Your Project \| Bunker Digital | 37 | Answer a few short questions about your project and we'll get back to you with a tailored proposal. | 99 | Title is 13 short. Description is 21 short. |
| `/legal/privacy-policy` | Privacy Policy | 14 | How Bunker Digital Limited collects, uses and protects personal data from clients and website visitors, and the rights you have over it. | 136 | Title is 36 short. Description passes. This is the only legal page in the sitemap. |

### Services

Three service pages pass both rules. They are in the summary table above. The other six:

| Path | Title | Chars | Description chars | Notes |
| --- | --- | ---: | ---: | --- |
| `/services/affordable-web-design-for-small-business` | Affordable Web Design for Small Businesses \| From £595 | 54 | 193 | Title passes. Description is 35 over. The same description is reused on all 235 web design location pages. |
| `/services/ai-agency-services` | AI agency services for small business \| Bunker Digital | 54 | 186 | Title passes. Description is 28 over. |
| `/services/custom-software-for-small-business` | Custom software for small business \| Bunker Digital | 51 | 180 | Title passes. Description is 22 over. |
| `/services/managed-it-services-for-small-business` | Managed IT services for small business \| Bunker Digital | 55 | 211 | Title passes. Description is 53 over. |
| `/services/seo-for-small-business` | Local SEO and growth tools for small business \| Bunker Digital | 62 | 172 | Title is 2 over. Description is 14 over. |
| `/services/website-management-and-maintenance` | Website management and maintenance \| Bunker Digital | 51 | 194 | Title passes. Description is 36 over. |

### Case studies

Seventeen of the twenty study titles are inside 50–60 characters. The descriptions are the weak field: eighteen are over 158, most of them by 4 to 19 characters. Two studies pass both rules (Dogworx and Health & Healing Festivals). The PT Hub description passes, and its title does not.

| Path | Title | Chars | Description chars | Notes |
| --- | --- | ---: | ---: | --- |
| `/case-studies/bgs-pro-tuning-website-google-ads-bolton` | BGS Pro Tuning: Website, Local SEO and Google Ads Results | 57 | 167 | Description is 9 over. |
| `/case-studies/blue-gap-air-new-website-google-ads` | Blue Gap Air: New Website, £13.69 Google Ads Conversions | 56 | 170 | Description is 12 over. |
| `/case-studies/cpw-locksmiths-website-redesign-google-ads-ipswich` | CPW Locksmiths: New Website & Google Ads in Ipswich | 51 | 168 | Description is 10 over. |
| `/case-studies/dalton-cyber-website-redesign-local-seo-google-ads` | Dalton Cyber: New Website, SEO and Google Ads Results | 53 | 164 | Description is 6 over. |
| `/case-studies/dogworx-custom-software-case-study` | Dogworx Boarding Case Study: Custom Software Solution | 53 | 157 | Passes both. |
| `/case-studies/eluxe-detailing-valeting-new-website-google-ads` | Eluxe Detail: 46 Google Ads Conversions at £5.48 Each | 53 | 173 | Description is 15 over. |
| `/case-studies/health-healing-festivals-website-migration-stripe-brevo` | Health & Healing Festivals: Website Rebuild and Migration | 57 | 156 | Passes both. |
| `/case-studies/heyside-fc-website-redesign` | Heyside FC: Modern Website Redesign for a Local Club | 52 | 173 | Description is 15 over. |
| `/case-studies/higgins-garden-maintenance-digital-launch` | Higgins Garden Maintenance: £7.68 Google Ads Leads | 50 | 168 | Description is 10 over. |
| `/case-studies/home-and-secure-handyman-security-website-google-ads` | Home & Secure: 40 Google Ads Conversions at £5.26 Each | 54 | 164 | Description is 6 over. |
| `/case-studies/how-we-reduced-cost-per-conversion-for-the-stair-specialists-with-targeted-google-ads` | Case Study: Google Ads Success for The Stair Specialists | 56 | 170 | Description is 12 over. |
| `/case-studies/how-we-reduced-greenscapes-tree-service-cost-per-conversion-to-15-25-and-increased-leads-by-250-percent` | Greenscapes Tree Surgery: £15.25 Google Ads Leads | 49 | 165 | Title is 1 short. Description is 7 over. |
| `/case-studies/how-we-slashed-1st-choice-security-google-ads-cost-per-conversion-and-boosted-conversions-by-over-178-percent` | 1st Choice Security: Google Ads Costs Cut by 83% | 48 | 177 | Title is 2 short. Description is 19 over. |
| `/case-studies/ja-valeting-car-detailing-google-ads-marketing-case-study` | JA Valeting: 111 Leads in Two Months at Under £4 Each | 53 | 162 | Description is 4 over. |
| `/case-studies/pentrich-revolution-group-website-redesign` | Pentrich Revolution Group: Website Redesign Case Study | 54 | 172 | Description is 14 over. |
| `/case-studies/s-hutchison-plasterers-website-redesign-local-seo-glasgow` | S Hutchison Plasterers: New Website & Local SEO Glasgow | 55 | 162 | Description is 4 over. |
| `/case-studies/simply-tutored-website-redesign-google-ads-windsor` | Simply Tutored: Website Redesign for a Tutoring Business | 56 | 162 | Description is 4 over. |
| `/case-studies/svo-car-tuning-google-ads-website` | SVO Tuning: New Website and £8.35 Google Ads Leads | 50 | 160 | Description is 2 over. |
| `/case-studies/the-pt-hub-custom-booking-software-stockport` | The PT Hub: Custom Booking Software, Stockport | 46 | 148 | Title is 4 short. Description passes. |
| `/case-studies/unearthed-land-next-js-conversion-figma-designs-microsoft-365-migration` | Unearthed.land: Next.js Rebuild and Microsoft 365 Migration | 59 | 169 | Description is 11 over. |

### Insights

One article title is inside the range. One description is inside the range. No article passes both.

| Path | Title | Chars | Description chars | Notes |
| --- | --- | ---: | ---: | --- |
| `/insights/google-ads-for-car-detailing` | Google Ads for Car Detailing and Valeting Businesses: A Practical Guide | 71 | 218 | Title is 11 over. Description is 60 over. |
| `/insights/location-service-specific-pages-local-seo` | Boost Your Local SEO with Location-Specific Service Pages | 57 | 172 | Title passes. Description is 14 over. |
| `/insights/migrate-microsoft-365-from-godaddy-to-microsoft` | Migrate Microsoft 365 from GoDaddy to Microsoft Management: A Step-by-Step Guide | 80 | 140 | Title is 20 over. Description passes. |
| `/insights/migrate-multiple-mailboxes-microsoft-365-shared-mailbox` | How to Migrate Multiple Mailboxes to Microsoft 365 Using a Shared Mailbox | 73 | 226 | Title is 13 over. Description is 68 over. |

### Packages

Every package title is outside 50–60 characters, or it uses a double pipe, or both. The eight detail pages are listed in the double-pipe section. Their descriptions:

| Path | Description chars | Notes |
| --- | ---: | --- |
| `/packages/websites/starter` | 138 | Description passes. Title is 44 and has two pipes. |
| `/packages/websites/essential` | 102 | Description is 18 short. |
| `/packages/websites/professional` | 121 | Description passes. |
| `/packages/websites/lead-generation` | 127 | Description passes. |
| `/packages/growth/lead-generation-starter` | 119 | Description is 1 short. |
| `/packages/growth/new-business-launch` | 120 | Description passes. Title is 48. |
| `/packages/growth/business-relaunch` | 123 | Description passes. Title is 46. |
| `/packages/growth/ultimate-growth` | 101 | Description is 19 short. |

The family overview pages use a single pipe and are all short on the title:

| Path | Title | Chars | Description chars | Notes |
| --- | --- | ---: | ---: | --- |
| `/packages` | Packages \| Bunker Digital | 25 | 117 | Title is 25 short. Description is 3 short. |
| `/packages/websites` | Website Packages \| Bunker Digital | 33 | 111 | Title is 17 short. Description is 9 short. |
| `/packages/growth` | Business Packages \| Bunker Digital | 34 | 108 | Title is 16 short. Description is 12 short. |
| `/packages/hosting` | Website Hosting and Maintenance \| Bunker Digital | 48 | 96 | Title is 2 short. Description is 24 short. |
| `/packages/google-ads` | Google Ads Packages \| Bunker Digital | 36 | 91 | Title is 14 short. Description is 29 short. |
| `/packages/local-seo` | Local SEO Packages \| Bunker Digital | 35 | 139 | Title is 15 short. Description passes. |
| `/packages/google-business-profile` | Google Business Profile Services \| Bunker Digital | 49 | 91 | Title is 1 short. Description is 29 short. |
| `/packages/business-email` | Business Email Services \| Bunker Digital | 40 | 114 | Title is 10 short. Description is 6 short. |

## Location pages

There are 470 location pages: 235 web design and 235 Google Ads management. None of them pass both rules, because every description is too long. No location title uses a double pipe.

### Web design

231 pages use `Best Web Design {Place} | BunkerDigital`.

The fixed parts of that title are 32 characters before the place name is added (`Best Web Design ` plus ` | BunkerDigital`). A place name has to be 18 to 28 characters before the title can land in the 50–60 window. Most places are shorter than that.

- 227 of those titles are 36 to 49 characters. The full list is in the appendix.
- 4 are inside the range, because the place name is long enough:
  - Greater Manchester, 50
  - East Dunbartonshire, 51
  - West Dunbartonshire, 51
  - Dumfries and Galloway, 53

Four pages were written differently:

| Path | Title | Chars | Notes |
| --- | --- | ---: | --- |
| `/stevenage/web-design` | Web Design Stevenage \| Fast, Professional Websites | 50 | Title passes. |
| `/ceredigion/web-design` | Web Design Ceredigion for Small Businesses \| From £595 | 54 | Title passes. |
| `/sunderland/web-design` | Web Design Sunderland \| Professional Websites That Convert | 58 | Title passes. |
| `/vale-of-glamorgan/web-design` | Web Design Vale of Glamorgan for Small Businesses \| From £595 | 61 | Title is 1 over. |

So 7 web design titles pass the length rule, and 228 do not.

All 235 web design pages share one description, and it is the same text as the main web design service page:

> Fast, professional, high-performing websites that turn clicks into customers. Bunker Digital helps small businesses grow online through clean design, strong performance, and measurable results.

That is 193 characters, 35 over the limit, on every web design location page.

### Google Ads location pages

202 pages use `Google Ads Management Agency {Place} | BunkerDigital` and land inside 50–60 characters.

25 of that same pattern do not:

Short by 1 character (49):

- Bury, Fife, Hull, Hyde, Rhyl, York

Long, because the place name pushes the same pattern past 60:

| Chars | Places |
| ---: | --- |
| 61 | Clackmannanshire, Northamptonshire, Scottish Borders, Stockton-on-Tees |
| 62 | Ashton-under-Lyne, Barrow-in-Furness, Burton upon Trent, East Renfrewshire, Neath Port Talbot, North Lanarkshire, Perth and Kinross, Rhondda Cynon Taf, South Lanarkshire, Vale of Glamorgan, Weston-super-Mare |
| 63 | Greater Manchester |
| 64 | East Dunbartonshire, West Dunbartonshire |
| 66 | Dumfries and Galloway |

Eight pages were written differently. One of them is inside the range. The other seven are short.

| Path | Title | Chars | Notes |
| --- | --- | ---: | --- |
| `/kent/google-ads-management-agency` | Google Ads Agency Kent \| £125 Per Month | 39 | 11 short |
| `/west-sussex/google-ads-management-agency` | Google Ads Agency Sussex \| £125 Per Month | 41 | 9 short |
| `/ipswich/google-ads-management-agency` | Google Ads Agency Suffolk \| £125 Per Month | 42 | 8 short |
| `/norfolk/google-ads-management-agency` | Google Ads Management Norfolk \| £125 Per Month | 46 | 4 short |
| `/oxfordshire/google-ads-management-agency` | Google Ads Agency Oxfordshire \| £125 Per Month | 46 | 4 short |
| `/derbyshire/google-ads-management-agency` | Google Ads Management Derbyshire \| £125 Per Month | 49 | 1 short |
| `/exeter/google-ads-management-agency` | Google Ads Agency Devon & Exeter \| £125 Per Month | 49 | 1 short |
| `/west-midlands/google-ads-management-agency` | Google Ads Agency West Midlands \| Drive Local Enquiries | 55 | Title passes |

Each of the 235 ads pages has its own description. Every one is too long. The shortest is 248 characters and the longest is 369.

## Sitemap

- `/services` is live and is not in the sitemap.
- `/services/services` is in the sitemap and returns a 404.

## Appendix: web design titles under 50 characters

All 227 of these are `Best Web Design {Place} | BunkerDigital`.

| Chars | Places |
| ---: | --- |
| 36 | Bury, Fife, Hull, Hyde, Kent, Rhyl, York |
| 37 | Angus, Conwy, Corby, Crewe, Derby, Devon, Essex, Leeds, Luton, Moray, Powys, Wigan |
| 38 | Bolton, Bootle, Buxton, Dorset, Dundee, Durham, Exeter, London, Marple, Oldham, Orkney, Oxford, Slough, Surrey, Widnes, Woking |
| 39 | Banbury, Bedford, Belfast, Bristol, Burnley, Cardiff, Chatham, Cheadle, Chester, Chorley, Crawley, Cumbria, Falkirk, Grimsby, Gwynedd, Halifax, Ipswich, Lincoln, Newport, Norfolk, Norwich, Paisley, Poynton, Preston, Reading, Runcorn, Rutland, Salford, Suffolk, Swansea, Swindon, Telford, Torfaen, Torquay, Wrexham |
| 40 | Aberdeen, Anglesey, Barnsley, Basildon, Bradford, Bramhall, Bridgend, Brighton, Carlisle, Cheshire, Cornwall, Coventry, Hastings, Hereford, Highland, Keighley, Nantwich, Plymouth, Redditch, Rochdale, Shetland, Somerset, Stirling, Tamworth, Wallasey, Wilmslow, Worthing |
| 41 | Aldershot, Aylesbury, Berkshire, Blackburn, Blackpool, Cambridge, Doncaster, Edinburgh, Gateshead, Guildford, Hampshire, Inverness, Kettering, Lancaster, Leicester, Liverpool, Lowestoft, Maidstone, Newcastle, Rotherham, Sheffield, Southport, St Helens, Stockport, Tynemouth, Wakefield, Wiltshire, Worcester |
| 42 | Altrincham, Birkenhead, Birmingham, Caerphilly, Cheltenham, Colchester, Colwyn Bay, Darlington, Derbyshire, Eastbourne, Flintshire, Gillingham, Gloucester, Hartlepool, Inverclyde, Kilmarnock, Lancashire, Manchester, Merseyside, Mid Ulster, Midlothian, Nottingham, Portsmouth, Scunthorpe, Shrewsbury, Shropshire, Warrington, Workington |
| 43 | Basingstoke, Cleethorpes, East Sussex, Farnborough, Hazel Grove, Northampton, Oxfordshire, Scarborough, Southampton, West Sussex |
| 44 | Bedfordshire, Chesterfield, Denbighshire, East Lothian, Glasgow City, High Wycombe, Huddersfield, Lincolnshire, Loughborough, Macclesfield, Peterborough, Renfrewshire, Warwickshire, West Lothian |
| 45 | Aberdeenshire, Blaenau Gwent, Cheadle Hulme, East Ayrshire, Hertfordshire, Isle of Wight, Kidderminster, Middlesbrough, Milton Keynes, Monmouthshire, Pembrokeshire, South Shields, Staffordshire, Tyne and Wear, West Midlands, Western Isles, Wolverhampton |
| 46 | Cambridgeshire, Great Yarmouth, Greater London, Leicestershire, Merthyr Tydfil, North Ayrshire, Northumberland, South Ayrshire, West Yorkshire, Worcestershire |
| 47 | Argyll and Bute, Buckinghamshire, Carmarthenshire, Gloucestershire, North Yorkshire, Nottinghamshire, South Yorkshire, Southend-on-Sea, Tunbridge Wells |
| 48 | Clackmannanshire, Northamptonshire, Scottish Borders, Stockton-on-Tees |
| 49 | Ashton-under-Lyne, Barrow-in-Furness, Burton upon Trent, East Renfrewshire, Neath Port Talbot, North Lanarkshire, Perth and Kinross, Rhondda Cynon Taf, South Lanarkshire, Weston-super-Mare |
