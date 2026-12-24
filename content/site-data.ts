export type Service = {
  slug:string; name:string; division:"digital-marketing"|"development"|"ai-technology"; eyebrow:string; promise:string; summary:string;
  problems:string[]; outcomes:string[]; capabilities:string[]; methodology:[string,string][]; deliverables:string[]; platforms:string[]; faqs:[string,string][]; related:string[];
};

export const divisions = {
  "digital-marketing": { name:"Digital Marketing", eyebrow:"QUALIFIED VISIBILITY", headline:"Turn attention into accountable growth.", summary:"Serptrix connects search, social, and performance media around commercial intent—so every channel contributes to a clearer acquisition system.", character:"data", problems:["Qualified buyers cannot find you","Channel activity is difficult to measure","Acquisition costs are rising","Brand attention does not become pipeline"], approach:["Map commercial intent","Build the demand architecture","Activate the right channels","Measure movement across the journey"], capabilities:["Technical and content SEO","Audience and channel strategy","Paid search and paid social","Conversion measurement","Creative testing systems","Attribution planning"], platforms:["Google Search Console","Google Analytics 4","Google Ads","Meta Ads","LinkedIn Campaign Manager","Semrush"], services:["seo-optimization","social-media-marketing","performance-marketing"] },
  "development": { name:"Development", eyebrow:"DIGITAL PRODUCT SYSTEMS", headline:"Build experiences that make growth easier.", summary:"We design and engineer websites, platforms, and commerce experiences around speed, clarity, accessibility, and the actions that matter to the business.", character:"modules", problems:["Your website creates friction","A product idea needs a scalable foundation","Customer journeys feel disconnected","Your store cannot support the next growth stage"], approach:["Clarify the product job","Prototype the critical journey","Engineer a modular system","Launch, observe, and improve"], capabilities:["Experience strategy","UX and interface design","Frontend and backend engineering","Design systems","API and systems integration","Performance and accessibility"], platforms:["Next.js","React","TypeScript","Node.js","Shopify","Headless CMS platforms"], services:["website-development","saas-development","ecommerce-development"] },
  "ai-technology": { name:"AI & Technology", eyebrow:"PRACTICAL INTELLIGENCE", headline:"Create leverage where work gets stuck.", summary:"Serptrix applies AI, automation, and technology strategy to real workflows—improving how teams process information, serve customers, and operate at scale.", character:"workflow", problems:["Teams repeat manual work","Knowledge is fragmented","Leads and requests wait too long","Technology decisions lack a shared roadmap"], approach:["Find workflow friction","Validate data and risk","Design the human-in-the-loop system","Deploy with measurement and controls"], capabilities:["AI product discovery","Knowledge and retrieval systems","Workflow automation","Data processing pipelines","Customer-support enablement","Technology roadmapping"], platforms:["OpenAI APIs","Automation platforms","Vector databases","Cloud platforms","CRM systems","Internal knowledge sources"], services:["ai-development","ai-automation","digital-strategy"] },
} as const;

export const services: Service[] = [
  {slug:"seo-optimization",name:"SEO Optimization",division:"digital-marketing",eyebrow:"SEARCH GROWTH",promise:"Be found when qualified demand is forming.",summary:"Serptrix builds technically sound, content-led search systems that connect discoverability to commercial intent—not rankings in isolation.",problems:["Critical pages are not discoverable","Organic traffic lacks buying intent","Technical issues limit crawling and performance","Content is published without a strategic model"],outcomes:["Stronger visibility for commercially relevant topics","A healthier technical search foundation","Content mapped to real customer questions","Measurement that connects search to qualified actions"],capabilities:["Technical SEO audits","Search and entity strategy","Keyword and intent research","Content architecture","On-page optimization","Internal linking","Authority development","SEO measurement"],methodology:[["Diagnose demand","Map how buyers search, compare, and decide."],["Fix the foundation","Resolve indexation, performance, structure, and relevance issues."],["Build authority","Create useful content clusters and credible topical depth."],["Compound learning","Improve priorities from search, conversion, and pipeline evidence."]],deliverables:["Search opportunity model","Technical remediation roadmap","Content and topic architecture","Priority-page optimization","Measurement dashboard specification","Editorial briefs and governance"],platforms:["Google Search Console","Google Analytics 4","Bing Webmaster Tools","Semrush","Screaming Frog","CMS platforms"],faqs:[["How long does SEO take?","Technical improvements can create early movement, while durable authority usually compounds over several months. Timing depends on the starting point, competition, and execution scope."],["Do you guarantee rankings?","No. Search platforms and competitors change continuously. We commit to evidence-led work, transparent priorities, and measurable progress."],["Can you work with our content team?","Yes. We can lead strategy and briefs while your team writes, or provide a complete content operating model."]],related:["website-development","performance-marketing","digital-strategy"]},
  {slug:"social-media-marketing",name:"Social Media Marketing",division:"digital-marketing",eyebrow:"BRAND ATTENTION",promise:"Turn attention into relevance, trust, and demand.",summary:"We build social systems around audience behavior and a clear editorial role—giving every channel a reason to exist and every idea a job to do.",problems:["Publishing is inconsistent or reactive","Engagement does not reach commercial audiences","The brand sounds different on every channel","Content production consumes time without clear learning"],outcomes:["A recognizable and relevant brand presence","Stronger audience engagement and trust","A repeatable content production system","Clearer links between attention and demand"],capabilities:["Channel strategy","Audience research","Editorial systems","Campaign concepts","Community playbooks","Social performance measurement"],methodology:[["Listen","Study audience behavior, competitive patterns, and cultural context."],["Define","Set the role, voice, formats, and objectives for each channel."],["Create","Build a sustainable editorial and campaign production rhythm."],["Learn","Use signal quality—not vanity volume—to improve the system."]],deliverables:["Channel strategy","Audience and content territories","Editorial calendar","Creative format system","Community-response guide","Measurement framework"],platforms:["LinkedIn","Instagram","Facebook","YouTube","TikTok","Social publishing tools"],faqs:[["Which social platforms should we use?","Only the channels where your audience, message, and operating capacity create a credible advantage."],["Do you create the content?","Engagements can include strategy only, collaborative production, or full creative and publishing support."],["How do you measure social performance?","We connect reach and engagement to qualified visits, demand signals, lead quality, and the channel’s defined role."]],related:["performance-marketing","seo-optimization","digital-strategy"]},
  {slug:"performance-marketing",name:"Performance Marketing",division:"digital-marketing",eyebrow:"ACCOUNTABLE ACQUISITION",promise:"Make paid growth answer to business economics.",summary:"Serptrix plans, launches, and improves paid acquisition around revenue quality, customer economics, and disciplined experimentation.",problems:["Acquisition costs keep rising","Campaign reporting stops at clicks and leads","Creative learning is slow","Budget is fragmented across channels"],outcomes:["More accountable media investment","Better-quality acquisition signals","Faster creative and audience learning","A clearer view of marginal return"],capabilities:["Paid search","Paid social","Media planning","Creative testing","Landing-page optimization","Attribution and reporting"],methodology:[["Model","Define the economics, conversion events, and measurement constraints."],["Structure","Build campaigns around intent, audience, and learning priorities."],["Experiment","Run controlled tests across offer, creative, audience, and journey."],["Allocate","Move investment toward proven marginal opportunity."]],deliverables:["Acquisition model","Campaign architecture","Creative test plan","Tracking specification","Landing-page recommendations","Performance reporting"],platforms:["Google Ads","Meta Ads","LinkedIn Ads","Google Analytics 4","Google Tag Manager","CRM platforms"],faqs:[["What budget do we need?","The right starting budget depends on audience size, sales economics, channel costs, and the learning required to make a confident decision."],["Can you fix our tracking?","We can define conversion architecture and work with development teams to implement consent-aware measurement."],["Do you produce ad creative?","Yes, where the engagement includes creative strategy and production."]],related:["seo-optimization","website-development","social-media-marketing"]},
  {slug:"website-development",name:"Website Development",division:"development",eyebrow:"HIGH-PERFORMANCE WEBSITES",promise:"Turn your website into a clearer commercial system.",summary:"We create fast, accessible, conversion-focused websites where positioning, experience design, engineering, and measurement reinforce one another.",problems:["Visitors do not understand the offer","The website is slow or difficult to maintain","Mobile journeys feel compromised","Traffic does not convert into qualified action"],outcomes:["A clearer buyer journey","Faster and more accessible experiences","A scalable publishing system","Stronger conversion foundations"],capabilities:["Website strategy","Information architecture","UX/UI design","Frontend engineering","CMS implementation","Performance optimization","Accessibility","Analytics preparation"],methodology:[["Frame","Clarify audiences, buying questions, and the website’s commercial job."],["Architect","Design content hierarchy, journeys, and the component system."],["Engineer","Build the responsive experience with performance budgets."],["Validate","Test critical journeys, accessibility, metadata, and measurement."]],deliverables:["Experience strategy","Sitemap and wireframes","Responsive UI system","Production website","CMS content model","Quality-assurance report"],platforms:["Next.js","React","TypeScript","Cloudflare","Vercel","Sanity and headless CMS"],faqs:[["How long does a website project take?","Scope, content readiness, integrations, and stakeholder feedback determine timing. We define a realistic stage plan before work begins."],["Will we be able to edit the site?","Yes. We define editable content around your publishing needs without exposing fragile layout controls."],["Do you handle migration and SEO?","Migration planning, redirect mapping, metadata, structured content, and measurement can be included."]],related:["seo-optimization","digital-strategy","performance-marketing"]},
  {slug:"saas-development",name:"SaaS Development",division:"development",eyebrow:"SCALABLE DIGITAL PRODUCTS",promise:"Build software around the job users need done.",summary:"Serptrix turns complex product opportunities into focused, usable SaaS experiences with scalable technical foundations and measurable product decisions.",problems:["An idea needs validation before a large build","The current product is hard to use or evolve","Teams lack a shared product architecture","Technical debt slows meaningful progress"],outcomes:["A clearer, validated product direction","Faster paths through critical workflows","A maintainable modular architecture","Evidence for better roadmap decisions"],capabilities:["Product discovery","UX research and prototyping","Application architecture","Frontend and backend development","Dashboard and portal design","Subscription and account flows"],methodology:[["Discover","Define users, jobs, risks, and the smallest valuable product."],["Prototype","Test the critical workflow before committing to architecture."],["Build","Ship modular increments with quality and observability built in."],["Evolve","Use behavior and customer evidence to improve the roadmap."]],deliverables:["Product definition","Prototype and usability findings","Technical architecture","Production application","Design system","Release and quality plan"],platforms:["React","Next.js","TypeScript","Node.js","Postgres","Cloud infrastructure"],faqs:[["Can you build an MVP?","Yes—when MVP means the smallest credible product that tests a valuable assumption, not simply a rushed full product."],["Can you join an existing engineering team?","We can lead a defined product stream or integrate with internal product, design, and engineering teams."],["How do you manage scope?","Work is organized around validated user and business outcomes, with explicit decisions at each stage."]],related:["digital-strategy","ai-development","website-development"]},
  {slug:"ecommerce-development",name:"Ecommerce Development",division:"development",eyebrow:"COMMERCE EXPERIENCE",promise:"Remove friction from discovery to repeat purchase.",summary:"We build commerce experiences around customer confidence, operational reality, site speed, conversion, and the foundations of retention.",problems:["Product discovery is difficult","Mobile conversion is underperforming","The storefront is slow or fragile","Commerce systems create operational friction"],outcomes:["Faster, clearer shopping journeys","Stronger conversion foundations","A maintainable merchandising system","Better-connected commerce operations"],capabilities:["Commerce strategy","UX and conversion design","Storefront development","Catalog and navigation architecture","Checkout optimization","Platform integration","Performance","Retention experience"],methodology:[["Observe","Study customer intent, store behavior, merchandising, and operations."],["Prioritize","Identify the friction with the greatest commercial effect."],["Build","Create a fast storefront and resilient integration layer."],["Improve","Establish a testable conversion and retention roadmap."]],deliverables:["Commerce experience audit","Journey and information architecture","Responsive storefront","Integration specification","Performance plan","CRO roadmap"],platforms:["Shopify","Headless commerce","Next.js","Payment platforms","ERP and fulfillment APIs","Customer-data tools"],faqs:[["Do you work with Shopify?","Yes, including optimized themes, custom storefronts, integrations, and headless architectures when justified."],["Can you improve an existing store?","Yes. An evidence-led audit can identify whether optimization, replatforming, or selective rebuilding is the better investment."],["Do you guarantee conversion lifts?","No. We establish sound hypotheses, measurement, and testing; any published result must be verified."]],related:["performance-marketing","seo-optimization","website-development"]},
  {slug:"ai-development",name:"AI Development",division:"ai-technology",eyebrow:"NEW / APPLIED AI",promise:"Build AI around a valuable, governable workflow.",summary:"Serptrix designs practical AI products for knowledge, customer support, qualification, processing, and decision assistance—with human control where it matters.",problems:["Teams cannot find trusted internal knowledge","High-volume requests require repetitive review","Customer responses are slow or inconsistent","An AI opportunity is promising but poorly defined"],outcomes:["Faster access to useful knowledge","Reduced manual processing","More consistent assisted decisions","A validated path from prototype to production"],capabilities:["AI opportunity discovery","Retrieval and knowledge systems","Classification and extraction","Conversational experiences","Evaluation frameworks","Human-in-the-loop workflows","Guardrails and observability"],methodology:[["Qualify","Assess value, data readiness, risk, and the role of human judgment."],["Prototype","Test the workflow with real examples and explicit evaluation criteria."],["Engineer","Connect models, knowledge, business rules, and interfaces."],["Govern","Monitor quality, cost, failure modes, and operational ownership."]],deliverables:["AI opportunity assessment","Prototype and evaluation set","Production workflow","Guardrail specification","Monitoring plan","Operational playbook"],platforms:["OpenAI APIs","Vector databases","Cloud services","Knowledge repositories","CRM and support platforms","Evaluation tooling"],faqs:[["Where should we start with AI?","Start with a frequent, bounded workflow where better speed or consistency has clear value and outputs can be evaluated."],["Can AI use our internal knowledge?","Often, yes. Data permission, freshness, retrieval quality, and privacy need to be designed deliberately."],["Will AI replace our team?","Our approach usually augments judgment and removes repetitive work. We define where human review remains necessary."]],related:["ai-automation","digital-strategy","saas-development"]},
  {slug:"ai-automation",name:"AI Automation",division:"ai-technology",eyebrow:"CONNECTED OPERATIONS",promise:"Give repetitive work a better route through the business.",summary:"We redesign and automate multi-step workflows across teams and tools, adding AI where interpretation creates value and deterministic rules where reliability matters.",problems:["Information is copied between systems","Requests wait in shared inboxes","Teams repeat classification and routing work","Automation exists but fails at exceptions"],outcomes:["Shorter process cycle times","Less manual coordination","More consistent handling","Clearer operational visibility"],capabilities:["Workflow discovery","Process redesign","Systems integration","AI-assisted routing","Document processing","Exception handling","Monitoring and alerts"],methodology:[["Map","Document the real workflow, exceptions, ownership, and system boundaries."],["Simplify","Remove unnecessary steps before adding automation."],["Connect","Implement reliable triggers, rules, AI decisions, and handoffs."],["Operate","Monitor failures, quality, cost, and evolving process needs."]],deliverables:["Workflow map","Automation opportunity backlog","Integration design","Production automations","Exception playbook","Monitoring dashboard specification"],platforms:["Automation platforms","CRM systems","Support platforms","OpenAI APIs","Databases","Cloud functions and APIs"],faqs:[["What should not be automated?","Rare, unstable, high-risk, or judgment-heavy work may be better supported than fully automated."],["Can you connect our existing tools?","Usually, where stable APIs and suitable permissions exist. Discovery confirms feasibility and failure modes."],["How do you handle exceptions?","Every workflow defines observable failure states, human escalation, and recovery paths."]],related:["ai-development","digital-strategy","saas-development"]},
  {slug:"digital-strategy",name:"Digital Strategy",division:"ai-technology",eyebrow:"CONNECTED DIRECTION",promise:"Make the next digital investment part of a coherent system.",summary:"Serptrix connects customer needs, commercial priorities, data, marketing, product, and technology into a roadmap leaders can use to make better decisions.",problems:["Teams pursue competing digital priorities","Technology investment lacks commercial context","The customer journey crosses disconnected systems","Leaders cannot see the highest-leverage next move"],outcomes:["A shared view of the growth system","Clearer investment priorities","Better alignment across functions","A staged, measurable transformation roadmap"],capabilities:["Digital maturity assessment","Customer-journey strategy","Growth-system mapping","Technology roadmapping","Operating-model design","Measurement architecture"],methodology:[["Understand","Align on business context, customers, constraints, and ambition."],["Map","Visualize the current system, decision points, dependencies, and gaps."],["Prioritize","Compare opportunities by value, confidence, risk, and effort."],["Sequence","Create a staged roadmap with owners, measures, and learning gates."]],deliverables:["Current-state assessment","Customer and growth-system map","Opportunity portfolio","Prioritized roadmap","Measurement framework","Operating recommendations"],platforms:["Analytics platforms","CRM and automation systems","Content and commerce platforms","Cloud architecture","Collaboration tools","Data visualization"],faqs:[["Is strategy a standalone engagement?","Yes. It can create an independent roadmap or become the foundation for a longer implementation partnership."],["Who should participate?","The right group usually includes commercial, marketing, product, operations, and technology decision-makers."],["How do you prevent strategy from becoming a slide deck?","Recommendations include sequencing, ownership, measures, and explicit next decisions—not just aspirations."]],related:["ai-development","website-development","performance-marketing"]},
];

export const serviceGroups = Object.entries(divisions).map(([slug, division]) => ({
  slug,
  name: division.name,
  href: `/services/${slug}`,
  items: division.services.map((serviceSlug) => {
    const service = services.find((item) => item.slug === serviceSlug);
    if (!service) throw new Error(`Division ${slug} references missing service ${serviceSlug}`);
    return service;
  }),
}));

export type CaseStudyEvidence = {
  source: string;
  baseline: string;
  timeRange: string;
  attributionMethod: string;
  approved: boolean;
};
export type CaseStudy={slug:string;project:string;domain:string;visualSlug?:string;mobileVisualSlug?:string;captureFormat?:"webp";capturePage?:string;captureHeights?:{desktop:number;mobile:number};industry:string;challenge:string;services:string[];summary:string;result:string;status:"placeholder"|"verified";evidence?:CaseStudyEvidence;story?:{heading:string;body:string}[];};

const websiteProjectServices = ["Website Design", "Graphic Design", "Website Development", "Website Optimization", "SEO"];
const commerceProjectServices = [...websiteProjectServices, "Meta Ads & Marketing"];
// Client names and service scope were supplied by Serptrix. These are narrative
// project summaries, not quantified outcome claims; publish metrics only when
// an approved source, baseline and attribution record are available.
const rawCaseStudies:CaseStudy[]=[
  {
    slug: "cricket-never-stops",
    project: "Cricket Never Stops",
    domain: "cricketneverstops.com",
    visualSlug: "cricket-never-stops",
    mobileVisualSlug: "cricket-never-stops",
    captureFormat: "webp",
    industry: "Cricket equipment & ecommerce",
    challenge: "Help cricketers find the right equipment for their game and move from comparing gear to ordering online.",
    services: [...commerceProjectServices],
    summary: "Cricket Never Stops sells bats, gloves, pads, shoes and kit bags online. The engagement combined storefront design, responsive development, optimization, SEO and Meta Ads.",
    result: "The store gives players dedicated paths for bats, protective gear and bundles, with product pages that lead into the cart.",
    status: "placeholder",
    story: [
      {
        heading: "Design for how cricketers shop",
        body: "We built the site's visual hierarchy around bats, protective gear and kit. Product imagery and graphics give players a quick way to tell categories apart and identify equipment worth a closer look.",
      },
      {
        heading: "Build a responsive equipment store",
        body: "We developed the storefront around collections, product pages and a cart, so browsing from a category to a specific piece of kit works on desktop and phone.",
      },
      {
        heading: "Improve performance and search discovery",
        body: "We worked on site optimization and SEO around the terms players use for specific gear, with clear category labels and paths between related products.",
      },
      {
        heading: "Support ecommerce with Meta Ads",
        body: "Meta Ads supported discovery of cricket gear and bundles. The campaign work connected product messaging to relevant storefront destinations.",
      },
    ],
  },
  {
    slug: "razab",
    project: "Razab",
    domain: "razab.com",
    visualSlug: "razab",
    mobileVisualSlug: "razab",
    captureFormat: "webp",
    industry: "Kitchenware & ecommerce",
    challenge: "Make it easier to choose glass storage containers based on what shoppers cook, pack and store.",
    services: [...commerceProjectServices],
    summary: "Razab's store brings together glass containers for weekly meal prep, work lunches, leftovers and batch cooking. Serptrix delivered website and graphic design, development, optimization, SEO and Meta Ads.",
    result: "Customers can start with a kitchen need or browse all glass containers, then compare sets before ordering.",
    status: "placeholder",
    story: [
      {
        heading: "Design around everyday kitchen needs",
        body: "We used product imagery and a shop-by-need structure to show what the containers are for. Shoppers can start with a use case such as meal prep, packing lunch or storing leftovers.",
      },
      {
        heading: "Build the store for collection browsing",
        body: "We developed a responsive storefront that connects use-case collections to product detail pages. This gives shoppers a consistent way to compare container sets and move toward checkout.",
      },
      {
        heading: "Optimize for usability and search",
        body: "We worked on storefront optimization and SEO around glass food storage and meal-prep topics, with collection names and page structure that reflect how shoppers describe their needs.",
      },
      {
        heading: "Connect Meta Ads with the store",
        body: "Meta Ads supported ecommerce marketing with use-case-led messages. The storefront gives each message a relevant collection or product page to send shoppers to.",
      },
    ],
  },
  {
    slug: "shazo",
    project: "Shazo",
    domain: "shazo.com",
    visualSlug: "shazo",
    mobileVisualSlug: "shazo",
    captureFormat: "webp",
    industry: "Pantry storage & ecommerce",
    challenge: "Help shoppers choose pantry and countertop containers for the ingredients and spaces they want to organize.",
    services: [...commerceProjectServices],
    summary: "Shazo's ecommerce engagement covered storefront and graphic design, responsive development, optimization, SEO and Meta Ads for its kitchen organization range.",
    result: "The storefront gives shoppers distinct routes to pantry, countertop, dry-food and spice storage collections.",
    status: "placeholder",
    story: [
      {
        heading: "Make pantry collections easy to compare",
        body: "We designed category paths around where containers go and what they hold. Product imagery supports quick comparisons between countertop storage, dry-food containers and spice storage.",
      },
      {
        heading: "Build a responsive product journey",
        body: "We developed the storefront so customers can move from collection navigation to sets, individual products and the cart on desktop and mobile.",
      },
      {
        heading: "Improve collection discovery",
        body: "Website optimization and SEO focused on a clear shopping hierarchy and search topics such as pantry containers, cereal containers and dry-food storage.",
      },
      {
        heading: "Support product discovery with Meta Ads",
        body: "We supported ecommerce marketing with Meta Ads connected to the store's organization and storage categories, giving shoppers relevant pages to explore after a click.",
      },
    ],
  },
  {
    slug: "reza-nassab",
    project: "Reza Nassab",
    domain: "www.rezanassab.com",
    visualSlug: "reza-nassab",
    mobileVisualSlug: "reza-nassab",
    captureFormat: "webp",
    industry: "Specialist practice",
    challenge: "Help prospective patients find the right procedure information and understand how to request a consultation.",
    services: [...websiteProjectServices],
    summary: "The engagement combined website and graphic design, responsive development, optimization and SEO for Reza Nassab's specialist practice website.",
    result: "The live site organizes procedure information, practice details and galleries, with a visible appointment route.",
    status: "placeholder",
    story: [
      {
        heading: "Design the procedure research journey",
        body: "We organized a wide procedure catalogue into recognizable groups and gave supporting practice information and galleries a clear place in the navigation.",
      },
      {
        heading: "Build responsive procedure pages",
        body: "We developed the site around reusable procedure layouts and responsive navigation so visitors can research a procedure and find the appointment route on a phone or desktop.",
      },
      {
        heading: "Improve local and procedure discovery",
        body: "We worked on website optimization and SEO around procedure-specific pages and practice locations, helping visitors land on information relevant to their search.",
      },
    ],
  },
  {
    slug: "deansgate-hospital",
    project: "Deansgate Hospital",
    domain: "deansgatehospital.com",
    visualSlug: "deansgate-hospital",
    mobileVisualSlug: "deansgate-hospital",
    captureFormat: "webp",
    industry: "Private hospital",
    challenge: "Make it easier to find a hospital service, specialist or point of contact across a broad range of care.",
    services: [...websiteProjectServices],
    summary: "Serptrix delivered website and graphic design, responsive development, optimization and SEO for Deansgate Hospital in Manchester.",
    result: "The site brings treatment categories, specialist information, prices and hospital contact details into a central reference for prospective patients.",
    status: "placeholder",
    story: [
      {
        heading: "Design around how people find care",
        body: "We grouped information into treatment categories and made key reference pages such as specialist details and prices easier to reach. We kept the hospital's Manchester contact details close to those routes.",
      },
      {
        heading: "Build navigation for a deep content library",
        body: "We developed responsive navigation and page layouts that support a wide range of procedures without losing the path back to service menus or hospital contact details.",
      },
      {
        heading: "Improve service and location discovery",
        body: "Website optimization and SEO work supported the relationship between broad service categories, individual procedure pages and the hospital's Manchester location.",
      },
    ],
  },
  {
    slug: "clnq",
    project: "CLNQ",
    domain: "www.clnq.com",
    visualSlug: "clnq",
    mobileVisualSlug: "clnq",
    captureFormat: "webp",
    industry: "Medical and aesthetics clinic",
    challenge: "Organize a broad range of clinic services so visitors can explore treatments and find a clear route to a consultation.",
    services: [...websiteProjectServices],
    summary: "The CLNQ website engagement combined design, responsive development, optimization and SEO across the clinic's medical, longevity, aesthetic and surgical service areas.",
    result: "Visitors can browse by treatment category, find the Manchester or Cheshire clinic context and follow a consultation route.",
    status: "placeholder",
    story: [
      {
        heading: "Design clear routes into the clinic's services",
        body: "We shaped the top-level navigation around CLNQ's medical, longevity, aesthetic and surgical categories. The design gives each area room for detail while keeping consultation access visible.",
      },
      {
        heading: "Build a responsive treatment directory",
        body: "We developed layouts that accommodate treatment information, location context and consultation links, with a navigation pattern that works across desktop and mobile.",
      },
      {
        heading: "Support local search and treatment discovery",
        body: "Website optimization and SEO covered treatment page structure and the clinic's Manchester and Cheshire location context, giving visitors clearer paths from a relevant search to service information.",
      },
    ],
  },
  {
    slug: "team-ecc-digital-presence",
    project: "Escondido Cycle Center",
    domain: "teamecc.com",
    visualSlug: "team-ecc",
    mobileVisualSlug: "team-ecc",
    captureFormat: "webp",
    captureHeights: {
      "desktop": 441,
      "mobile": 504
    },
    industry: "Powersports dealership",
    challenge: "Help riders compare motorcycles, ATVs and watercraft, then connect them with the right inventory, service or parts team.",
    services: [...websiteProjectServices],
    summary: "A powersports dealership experience for Escondido Cycle Center, organized around its motorcycle, ATV and watercraft inventory, dealership information and ownership support. The project scope covered website and graphic design, responsive development, optimization and SEO.",
    result: "Riders can browse eight manufacturers, search inventory and find the Escondido showroom’s hours and phone number from the homepage.",
    status: "placeholder",
    story: [
      {
        "heading": "Put the brands first",
        "body": "We used manufacturer logos as shopping links. A rider looking for Honda or Yamaha can go straight to the brand, while someone comparing vehicles can start with the inventory menu."
      },
      {
        "heading": "Keep showroom contact within reach",
        "body": "We built a desktop header with inventory search and a mobile header with direct access to calls, directions and opening hours. The vertical brand list gives each manufacturer its own tap target."
      },
      {
        "heading": "Connect local searches to ownership support",
        "body": "We organized inventory, parts and service information around Escondido searches. The same navigation supports riders shopping for a vehicle and owners returning for maintenance."
      }
    ],
  },
  {
    slug: "fleurs-martello-online-store",
    project: "Fleurs Martello",
    domain: "fleursmartello.ca",
    visualSlug: "fleurs-martello",
    industry: "Florist & ecommerce",
    challenge: "Present a visual floral range online and make browsing, seasonal discovery and purchase straightforward.",
    services: [...commerceProjectServices],
    summary: "A floral ecommerce experience shaped around imagery, product discovery and a simple route from inspiration to order. Design, storefront development, optimization and SEO were paired with Meta advertising and marketing to support online sales.",
    result: "Customers can explore floral collections, choose an arrangement and review delivery details before placing an order in Montreal.",
    status: "placeholder",
    mobileVisualSlug: "fleurs-martello",
    story: [
      {
        "heading": "Let shoppers start with the occasion",
        "body": "We used large bouquet photographs and clear collection names to help shoppers pick an arrangement for a gift, a celebration or a wedding."
      },
      {
        "heading": "Make ordering work on a phone",
        "body": "We developed responsive collection and product pages with room for arrangement photos, selection options and delivery information. Customers can review their choice before adding it to the cart."
      },
      {
        "heading": "Connect local search with delivery",
        "body": "We worked on page titles, collection descriptions and internal links around Montreal flower delivery. This gives visitors who land on a collection a direct route to arrangements and ordering details."
      },
      {
        "heading": "Match seasonal ads to the flowers on sale",
        "body": "We paired Meta Ads creative with seasonal collections so shoppers could see the arrangements featured in a promotion when they arrived at the store."
      }
    ],
  },
  {
    slug: "robinson-powersports-dealer-site",
    project: "Robinson Powersports",
    domain: "robinsonpowersports.com",
    visualSlug: "robinson-powersports",
    mobileVisualSlug: "robinson-powersports",
    industry: "Powersports retail",
    challenge: "Help riders explore vehicle categories and move from online research to the right sales, service or parts conversation.",
    services: [...websiteProjectServices],
    summary: "A dealership website designed around the practical paths customers need: inventory discovery, brand and category exploration, and clear connections to sales, service and parts. Responsive development, optimization and SEO support local discovery and usability.",
    result: "Riders can check new and used inventory, explore financing or reach the parts and service departments directly.",
    status: "placeholder",
    story: [
      {
        "heading": "Separate buying from ownership",
        "body": "We gave inventory and service requests distinct places on the homepage. The design pairs large vehicle imagery with clear labels for riders who already know which department they need."
      },
      {
        "heading": "Build direct routes to the dealership",
        "body": "We developed responsive links for new inventory, used vehicles, financing and trade-ins. On compact screens these actions stack in a single column so each one stays easy to select."
      },
      {
        "heading": "Organize search around rider needs",
        "body": "We grouped vehicle listings separately from parts and service content. Our SEO work connected local dealership searches to the relevant inventory or support page."
      }
    ],
  },
  {
    slug: "implementation-engineers-website",
    project: "Implementation Engineers",
    domain: "implementation.com",
    visualSlug: "implementation-engineers",
    mobileVisualSlug: "implementation-engineers",
    industry: "Operations consulting",
    challenge: "Explain a specialized implementation approach and make a complex global service portfolio easier to explore.",
    services: [...websiteProjectServices],
    summary: "A corporate web experience for an operations implementation firm, structured to communicate its methodology, industries and capabilities. Design and development were paired with optimization and SEO to support clear navigation and discovery across a deep content offering.",
    result: "Operations leaders can review the firm’s implementation approach, explore specialist capabilities and download a brochure or request an evaluation.",
    status: "placeholder",
    story: [
      {
        "heading": "Explain what implementation involves",
        "body": "We gave the firm’s approach priority on the homepage. The design connects that introduction to industries and capabilities so an operations leader can find an example relevant to their business."
      },
      {
        "heading": "Offer two ways to explore the work",
        "body": "We developed separate routes for visitors who want to read the brochure and those ready to request an executive evaluation. Both actions remain accessible on smaller screens."
      },
      {
        "heading": "Connect capabilities with industry searches",
        "body": "We structured headings and internal links around operational challenges and the industries the firm serves. This gives readers a path from a specialist service page back to the firm’s methodology."
      }
    ],
  },
  {
    slug: "republic-powersports-dealer-site",
    project: "Republic Powersports San Antonio",
    domain: "republicpssanantonio.com",
    visualSlug: "republic-powersports",
    mobileVisualSlug: "republic-powersports",
    industry: "Powersports & marine retail",
    challenge: "Bring a broad mix of vehicle, marine, inventory and ownership support information into a useful local dealership journey.",
    services: [...websiteProjectServices],
    summary: "A dealership experience for riders and boaters exploring inventory, brands, service, parts and financing. The engagement connected design and responsive development with optimization and local SEO, helping customers move from category research to a relevant dealership contact.",
    result: "San Antonio shoppers can explore new and pre-owned vehicles, compare financing options and reach the dealership for parts or service.",
    status: "placeholder",
    story: [
      {
        "heading": "Prioritize inventory and service",
        "body": "We designed the homepage around the tasks customers bring to a dealership. New vehicles, pre-owned stock and trade-ins share a clear menu alongside parts and service."
      },
      {
        "heading": "Build for research on the move",
        "body": "We developed responsive inventory links and contact options. On a phone, shoppers can move from a vehicle category to a call or directions without searching through the full desktop menu."
      },
      {
        "heading": "Support San Antonio discovery",
        "body": "We organized vehicle and marine categories alongside local dealership information. SEO and page optimization connected searches for inventory, financing and service with the relevant department."
      }
    ],
  },
  {
    slug: "auksales",
    project: "AUKSales",
    domain: "auksales.com",
    visualSlug: "auksales",
    mobileVisualSlug: "auksales",
    captureFormat: "webp",
    industry: "Wholesale & ecommerce",
    challenge: "Help a reseller replenish classroom supplies without having to reconstruct last season’s order from scratch.",
    services: [...commerceProjectServices],
    summary: "A school supply buyer often knows which products need restocking before they know the exact item number. The wholesale store has to support both ways of shopping.",
    result: "Retailers can browse by category, find restock options and see how to become a reseller.",
    status: "placeholder",
    story: [
      {
        "heading": "Separate wholesale from individual shopping",
        "body": "We gave case quantities a prominent place in the merchandising and paired the wholesale catalogue with links to the brand’s retail channels."
      },
      {
        "heading": "Make a repeat order easy to start",
        "body": "We paired the category menu with a dedicated restock route. A retailer looking for planners can bypass seasonal promotions and go straight to supplies."
      },
      {
        "heading": "Keep the campaign promise visible",
        "body": "We matched seasonal graphics and search copy to the relevant collections. A paid social click about a holiday range has a clear destination beyond the first banner."
      }
    ],
  },
  {
    slug: "lewis-park",
    project: "Lewis Park",
    domain: "www.lewispark.ca",
    visualSlug: "lewis-park",
    mobileVisualSlug: "lewis-park",
    captureFormat: "webp",
    industry: "Home furnishings & ecommerce",
    challenge: "Help someone shopping for a rug decide whether it suits the room before committing to a size.",
    services: [...commerceProjectServices],
    summary: "The same rug can be the starting point for a whole room or the last piece in a nearly finished space. The store needs to work for both shoppers.",
    result: "A customer can start with a room or a measurement and narrow the range to rugs that fit.",
    status: "placeholder",
    story: [
      {
        "heading": "Give the rug a sense of scale",
        "body": "We used room photography alongside product views. The surrounding furniture shows how much of the floor a rug covers and how its pattern reads at a distance."
      },
      {
        "heading": "Build more than one way into the collection",
        "body": "We connected room, size, style and material filters to the catalogue. A visitor who already has measurements can start with size, while a first-time visitor can browse rooms."
      },
      {
        "heading": "Support the decision before checkout",
        "body": "We used material and size language in search content and paired promotional creative with the corresponding rug collections. Shipping information sits near the shopping journey."
      }
    ],
  },
  {
    slug: "sommet-recovery",
    project: "Sommet Recovery",
    domain: "www.sommetrecovery.com.au",
    visualSlug: "sommet-recovery",
    mobileVisualSlug: "sommet-recovery",
    captureFormat: "webp",
    industry: "Sports recovery & ecommerce",
    challenge: "Show athletes how compression boots fit into a routine and help them choose a size online.",
    services: [...commerceProjectServices],
    summary: "Recovery equipment is hard to judge from a product photograph alone. Customers want to see how the boots fit, how the controls work and what happens if the fit is wrong.",
    result: "Athletes can see the boots in use, review sizing and check the trial terms before ordering.",
    status: "placeholder",
    story: [
      {
        "heading": "Show the boots in use",
        "body": "We put the equipment on athletes in the opening photography. Full-leg coverage and the position of the controller are easier to understand in context."
      },
      {
        "heading": "Turn specifications into buying decisions",
        "body": "We grouped compression modes and chamber details with sizing and product options, keeping technical information accessible on a phone."
      },
      {
        "heading": "Answer questions before the order",
        "body": "We brought trial, warranty and Australian shipping details into the purchase path. Search and campaign copy use the same recovery-boot terminology as the product page."
      }
    ],
  },
  {
    slug: "amny",
    project: "amNewYork",
    domain: "www.amny.com",
    visualSlug: "amny",
    mobileVisualSlug: "amny",
    captureFormat: "webp",
    captureHeights: {
      "desktop": 693,
      "mobile": 681
    },
    industry: "Local media",
    challenge: "Give New Yorkers a quick way to find a borough story, follow a team or plan an evening out.",
    services: [...websiteProjectServices],
    summary: "A reader coming from a shared article has a different starting point from someone opening the front page on a commute. Both need a way to find the next relevant story.",
    result: "A reader can move from a headline to local coverage, a digital edition or a newsletter subscription.",
    status: "placeholder",
    story: [
      {
        "heading": "Make the lead story easy to scan",
        "body": "We paired headlines with section labels, publication dates and photography so a reader can judge the subject and timing of a story at a glance."
      },
      {
        "heading": "Adapt the front page to the commute",
        "body": "We organized the desktop story grid into a vertical reading sequence on mobile. Boroughs, sports and things to do give readers routes beyond the lead headline."
      },
      {
        "heading": "Give readers a reason to return",
        "body": "We connected topical navigation with newsletter signup and the digital edition. Article headings and section links also give search visitors a way to follow ongoing coverage."
      }
    ],
  },
  {
    slug: "quraan-teacher",
    project: "Quraan Teacher",
    domain: "quraanteacher.com",
    visualSlug: "quraan-teacher",
    mobileVisualSlug: "quraan-teacher",
    captureFormat: "webp",
    industry: "Online education",
    challenge: "Help parents and adult learners choose a Quran course and arrange a first lesson.",
    services: [...websiteProjectServices],
    summary: "Someone learning the alphabet and someone refining recitation need different starting points. Families also want to understand how a live lesson works before signing up.",
    result: "Learners can identify a suitable course, see how one-to-one teaching works and request a trial class.",
    status: "placeholder",
    story: [
      {
        "heading": "Name the starting level",
        "body": "We separated introductory Noorani Qaida lessons from reading, Tajweed and memorization. A short description beside each course helps a family choose by learning goal."
      },
      {
        "heading": "Show what happens in class",
        "body": "We explained the individual teaching format, lesson times and teacher feedback together. This puts the practical details of learning from home within reach on a phone."
      },
      {
        "heading": "Make the first lesson easy to request",
        "body": "We connected course information with trial-class booking and used topic-specific headings for families searching for a particular type of instruction."
      }
    ],
  },
  {
    slug: "ks-motorsports",
    project: "K’s Motorsports",
    domain: "ksmotorsports.com",
    industry: "Powersports retail",
    challenge: "Help a Texas buyer tell the difference between a current model and a previous model year still available new.",
    services: [...websiteProjectServices],
    summary: "An off-road shopper may be comparing a side-by-side for work with an ATV for weekends. Condition and model year matter as much as the badge.",
    result: "Shoppers can compare vehicle types and model years before discussing a specific unit with the dealership.",
    status: "placeholder",
    story: [
      {
        "heading": "Separate the buying paths",
        "body": "We distinguished new, non-current and pre-owned units so customers can see what the inventory labels mean before comparing prices."
      },
      {
        "heading": "Keep vehicle types distinct",
        "body": "We gave side-by-sides, ATVs and motorcycles their own browsing routes. A shopper can stay within a vehicle type while considering different manufacturers."
      },
      {
        "heading": "Give the sales team a starting point",
        "body": "We linked local search and vehicle navigation to stock details so a caller can ask the Humble team about a particular machine."
      }
    ],
  },
  {
    slug: "republic-austin",
    visualSlug: "republic-austin",
    mobileVisualSlug: "republic-austin",
    captureFormat: "webp",
    capturePage: "Pre-owned inventory",
    captureHeights: { desktop: 960, mobile: 521 },
    project: "Republic Powersports Austin",
    domain: "www.republicpsaustin.com",
    industry: "Powersports retail",
    challenge: "Help Austin shoppers check availability before making a trip to the showroom.",
    services: [...websiteProjectServices],
    summary: "A manufacturer catalogue describes what exists. A dealership visitor also needs to know which units are available locally and who can answer a question about one.",
    result: "Customers can check Austin inventory, explore finance options and get directions from the same dealership site.",
    status: "placeholder",
    story: [
      {
        "heading": "Distinguish the showroom from inventory",
        "body": "We separated the model showroom from new and pre-owned stock. Visitors can explore the range first or go directly to units on sale."
      },
      {
        "heading": "Design around the first question",
        "body": "We placed manufacturer and vehicle-type options together, giving shoppers who know a brand and shoppers who know a use case equally direct starting points."
      },
      {
        "heading": "Connect research to the Austin team",
        "body": "We grouped financing, trade-in and local contact options near inventory so a buyer can prepare a specific enquiry before a visit."
      }
    ],
  },
  {
    slug: "sr-towing",
    project: "S&R Towing",
    domain: "srtow.com",
    visualSlug: "sr-towing",
    mobileVisualSlug: "sr-towing",
    captureFormat: "webp",
    industry: "Roadside assistance",
    challenge: "Help a stranded driver make a call quickly and let someone looking for a towed car follow a different route.",
    services: [...websiteProjectServices],
    summary: "In an emergency a driver needs a phone number. A vehicle owner trying to locate a car needs a search tool. Treating both as general enquiries adds an unnecessary step.",
    result: "The homepage offers a direct phone call for roadside help and a distinct vehicle lookup for stored cars.",
    status: "placeholder",
    story: [
      {
        "heading": "Put the phone number first",
        "body": "We placed a prominent call action next to the dealership-independent towing brand and repeated the number on mobile, where a motorist can tap it directly."
      },
      {
        "heading": "Separate vehicle recovery from dispatch",
        "body": "We gave the VIN and licence plate lookup its own navigation entry. Owners looking for an existing tow can start a search without navigating the full service catalogue."
      },
      {
        "heading": "Explain the service area",
        "body": "We connected the location and service pages with local search terms for San Diego and southern Riverside counties. A visitor can check coverage before calling."
      }
    ],
  },
  {
    slug: "arlington-motorsports",
    project: "Arlington Motorsports",
    domain: "www.arlingtonmotorsports.com",
    industry: "Powersports retail",
    challenge: "Help customers find a vehicle in Arlington by the way they ride, even if they have yet to choose a manufacturer.",
    services: [...websiteProjectServices],
    summary: "A rider comparing street motorcycles has different questions from a family looking for a utility vehicle. A single long inventory list makes both searches harder.",
    result: "Visitors can browse by vehicle type, check used stock or contact the appropriate Arlington department.",
    status: "placeholder",
    story: [
      {
        "heading": "Start with the vehicle",
        "body": "We used vehicle-type links to distinguish street bikes, off-road models and ATVs, then made manufacturer browsing available within the shopping journey."
      },
      {
        "heading": "Keep used options close",
        "body": "We connected new and pre-owned inventory so a buyer can compare alternatives within a budget without going back through the homepage."
      },
      {
        "heading": "Carry the enquiry into the store",
        "body": "We paired inventory details with local contact routes and kept parts and service accessible for customers returning after a purchase."
      }
    ],
  },
  {
    slug: "harrisons-marine",
    project: "Harrison’s Marine & RV",
    domain: "www.harrisonsmarine.com",
    industry: "Marine & RV",
    challenge: "Help a family compare options for a weekend on the water and a longer trip by road.",
    services: [...websiteProjectServices],
    summary: "Boats and RVs share a showroom but involve different purchasing decisions. A boat buyer starts with water activities, while an RV shopper thinks about their travelling party and layout.",
    result: "Shoppers can follow separate marine and RV paths while sharing a single point of contact for the Redding dealership.",
    status: "placeholder",
    story: [
      {
        "heading": "Give boats and RVs separate entrances",
        "body": "We organized the marine and RV ranges around distinct categories and manufacturer choices, keeping the two catalogues easy to recognize."
      },
      {
        "heading": "Put comparison details near photographs",
        "body": "We arranged listing information so visitors can review models and condition alongside photos and bring a specific question to the sales team."
      },
      {
        "heading": "Support owners in Redding",
        "body": "We connected local dealership information with parts and service routes. An existing owner can find support without going through the sales catalogue."
      }
    ],
  },
  {
    slug: "precision-powersports",
    project: "Precision Powersports Service",
    domain: "precisionpowersportsservice.com",
    visualSlug: "precision-powersports",
    mobileVisualSlug: "precision-powersports",
    captureFormat: "webp",
    industry: "Motorcycle repair",
    challenge: "Make it easy to request repairs when the vehicle itself cannot get to the shop.",
    services: [...websiteProjectServices],
    summary: "A rider with a motorcycle that will not start needs to know whether the shop services that model and how to get it there. The site addresses both questions early.",
    result: "Riders can check the service offering, arrange transport and contact the shop by phone or text.",
    status: "placeholder",
    story: [
      {
        "heading": "Lead with repair capability",
        "body": "We paired workshop imagery with a description of the machines the Sunrise shop services. Visitors can check the scope of work before calling."
      },
      {
        "heading": "Explain pickup and delivery",
        "body": "We placed transport information alongside repairs so owners can plan how a non-running machine will reach the workshop."
      },
      {
        "heading": "Build for calls and texts",
        "body": "We kept direct contact actions accessible on small screens and connected local repair searches to the shop’s services and location."
      }
    ],
  },
  {
    slug: "simply-ride",
    visualSlug: "simply-ride",
    mobileVisualSlug: "simply-ride",
    captureFormat: "webp",
    capturePage: "Used motorcycle inventory",
    captureHeights: { desktop: 340, mobile: 408 },
    project: "Simply Ride",
    domain: "www.simplyrideusa.com",
    industry: "Motorcycle dealership",
    challenge: "Give remote buyers enough information to consider a motorcycle before visiting the showroom.",
    services: [...websiteProjectServices],
    summary: "A rider shopping from home needs more than a price. Detailed photographs, paperwork and delivery arrangements can determine whether a motorcycle is a realistic option.",
    result: "A remote buyer can review bikes and understand how to progress an order from home.",
    status: "placeholder",
    story: [
      {
        "heading": "Start with a specific bike",
        "body": "We connected the inventory catalogue with detailed motorcycle photos so visitors can review the bike they want to discuss."
      },
      {
        "heading": "Explain remote purchasing",
        "body": "We broke the buy-from-home process into practical steps, covering the enquiry, paperwork and delivery conversation."
      },
      {
        "heading": "Serve owners as well as buyers",
        "body": "We gave riders looking to sell a motorcycle a separate route from those searching available stock. This helps the team identify the purpose of a request."
      }
    ],
  },
  {
    slug: "hw-powersports",
    project: "H&W Powersports & Marine",
    domain: "hwpowersports.com",
    industry: "Powersports & marine",
    challenge: "Make a mixed showroom in Marshall, Texas, useful to boaters as well as off-road riders.",
    services: [...websiteProjectServices],
    summary: "A customer looking for time on the water should be able to narrow the catalogue without scanning every ATV. A ranch buyer needs the same control over utility vehicles.",
    result: "Customers have one address for marine and vehicle inventory, with separate paths into each range.",
    status: "placeholder",
    story: [
      {
        "heading": "Separate land and water",
        "body": "We gave marine and powersports products distinct browsing paths under one dealership identity, with clear labels for boats and off-road vehicles."
      },
      {
        "heading": "Give buyers control over long lists",
        "body": "We organized inventory search and the number of results per page around comparison. A visitor can narrow the list and review a manageable group of units."
      },
      {
        "heading": "Bridge the showroom and the workshop",
        "body": "We brought Marshall location details, parts and service enquiries into the inventory journey so customers know where to take the next question."
      }
    ],
  },
  {
    slug: "hanover-powersports",
    project: "Hanover Powersports",
    domain: "hanoverpowersports.com",
    industry: "Powersports dealership",
    challenge: "Help East Hanover riders distinguish current manufacturer models from machines they can see at the dealership.",
    services: [...websiteProjectServices],
    summary: "A product line can include more models than a showroom has in stock. The project focused on making that difference clear before a customer plans a trip.",
    result: "Riders can move between model research, local stock and after-sales support from a single menu.",
    status: "placeholder",
    story: [
      {
        "heading": "Distinguish available units from model research",
        "body": "We paired a manufacturer showroom with a separate in-stock inventory route. A visitor exploring a model can switch to availability without losing sight of the dealer."
      },
      {
        "heading": "Bring pre-owned choices into the comparison",
        "body": "We made condition a visible starting point for customers considering a used machine. Listing details and contact actions sit together on mobile."
      },
      {
        "heading": "Help local owners return for service",
        "body": "We connected East Hanover search information with workshop and parts pages so owners can find help without starting another vehicle search."
      }
    ],
  },
  {
    slug: "americas-madison",
    project: "America’s Motor Sports Madison",
    domain: "www.americasmotorsportsmadison.com",
    industry: "Powersports dealership",
    challenge: "Keep Madison inventory distinct when nearby stores carry similar brands and models.",
    services: [...websiteProjectServices],
    summary: "A shopper can find the right watercraft online and still end up calling the wrong branch. Our work focused on preserving the store context as people browse.",
    result: "Shoppers can identify the Madison store, inspect a listing and contact the relevant location.",
    status: "placeholder",
    story: [
      {
        "heading": "Make Madison visible on entry",
        "body": "We placed dealership identification and contact information near the inventory navigation so a shared listing has a recognizable local home."
      },
      {
        "heading": "Keep model details connected to the store",
        "body": "We grouped model year, make and vehicle type with the enquiry path. A customer comparing a Sea-Doo with another model can bring those details to the sales team."
      },
      {
        "heading": "Offer a deliberate location switch",
        "body": "We kept other branches accessible through a location choice, while local inventory and contact links point shoppers back to Madison."
      }
    ],
  },
  {
    slug: "columbia-powersports",
    visualSlug: "columbia-powersports",
    mobileVisualSlug: "columbia-powersports",
    captureFormat: "webp",
    capturePage: "Featured inventory",
    captureHeights: { desktop: 960, mobile: 693 },
    project: "Columbia Powersports Supercenter",
    domain: "www.columbiatnpowersports.com",
    industry: "Powersports retail",
    challenge: "Give a price-conscious buyer a direct route into pre-owned vehicles in Columbia, Tennessee.",
    services: [...websiteProjectServices],
    summary: "Someone shopping used inventory may care more about condition, budget and immediate availability than the current manufacturer range.",
    result: "A used-vehicle search leads to local listings and a direct route to the Columbia sales team.",
    status: "placeholder",
    story: [
      {
        "heading": "Start with stock condition",
        "body": "We separated pre-owned inventory from new models and made it a direct choice from the dealership navigation."
      },
      {
        "heading": "Build a useful comparison list",
        "body": "We organized listings around vehicle type, manufacturer and model year so customers can evaluate options within the same category on smaller screens."
      },
      {
        "heading": "Make the next conversation specific",
        "body": "We placed enquiry options close to vehicle details and connected the Columbia location to directions and phone contact. Buyers can ask about the unit they just reviewed."
      }
    ],
  },
  {
    slug: "dfw-honda",
    project: "DFW Honda",
    domain: "www.dfwhonda.com",
    industry: "Honda dealership",
    challenge: "Help customers recognize which Honda product or department fits their needs before driving to Grapevine.",
    services: [...websiteProjectServices],
    summary: "The Honda name covers motorcycles, utility vehicles and equipment. New buyers need selection help while current owners are often looking for a specific part or service.",
    result: "Customers can browse Honda categories or go directly to the Grapevine team for parts and service.",
    status: "placeholder",
    story: [
      {
        "heading": "Use the product as the entry point",
        "body": "We separated recreational machines and practical equipment in the product navigation, keeping the familiar Honda identity across the range."
      },
      {
        "heading": "Support a return visit",
        "body": "We built direct paths to workshop and parts information alongside inventory. Owners can move straight to maintenance without retracing the purchase process."
      },
      {
        "heading": "Connect Dallas–Fort Worth searches to Grapevine",
        "body": "We paired local dealership information with product and department pages so visitors can check where to call and how to visit."
      }
    ],
  },
  {
    slug: "hyr-motorsports",
    project: "HYR Motorsports",
    domain: "www.hyredlands.com",
    industry: "Powersports retail",
    challenge: "Make an unusually broad catalogue manageable for customers looking for anything from a scooter to an outboard.",
    services: [...websiteProjectServices],
    summary: "A customer comparing Yamaha equipment and a rider looking for a particular used motorcycle come to the Redlands dealership with different search habits.",
    result: "Visitors can narrow a broad equipment catalogue by type or brand and check the dealership’s available units.",
    status: "placeholder",
    story: [
      {
        "heading": "Create two catalogue entrances",
        "body": "We organized the range by manufacturer and by equipment type. Visitors can start with a preferred brand or an activity such as riding off-road."
      },
      {
        "heading": "Distinguish in-stock products",
        "body": "We separated the model showroom from available vehicles and made pre-owned listings a clear alternative on a phone."
      },
      {
        "heading": "Connect owners to the right counter",
        "body": "We tied parts, workshop details and dealership contact information to the same local navigation used by buyers in Redlands."
      }
    ],
  },
  {
    slug: "texas-motor-sports",
    visualSlug: "texas-motor-sports",
    mobileVisualSlug: "texas-motor-sports",
    captureFormat: "webp",
    capturePage: "Manufacturer models",
    captureHeights: { desktop: 960, mobile: 809 },
    project: "Texas Motor Sports",
    domain: "www.texasmotorsports.com",
    industry: "Powersports dealership",
    challenge: "Help Central Texas riders compare machines and find rider training through the same dealership.",
    services: [...websiteProjectServices],
    summary: "Someone new to motorcycling may need a course before deciding which bike to buy. An experienced rider may already know the make and model they want.",
    result: "A rider can explore training, compare stock and contact the Harker Heights dealership from the same site.",
    status: "placeholder",
    story: [
      {
        "heading": "Give new riders a starting point",
        "body": "We gave motorcycle courses a visible place alongside inventory and financing so visitors can explore training before choosing a vehicle."
      },
      {
        "heading": "Make brand comparison practical",
        "body": "We organized Yamaha, Kawasaki and CFMOTO browsing with separate paths into used stock. The layout keeps vehicle search accessible on a compact screen."
      },
      {
        "heading": "Tie the experience to Harker Heights",
        "body": "We brought the address, hours and phone route into the shopping experience so a customer can coordinate a course or showroom visit."
      }
    ],
  },
  {
    slug: "fms-cycles",
    project: "Fredericksburg Motor Sports",
    domain: "www.fmscycles.com",
    industry: "Powersports & marine",
    challenge: "Help Virginia shoppers find a boat or an off-road vehicle without searching through unrelated listings.",
    services: [...websiteProjectServices],
    summary: "Watercraft shoppers and trail riders share a dealership but rarely use the same terms to describe what they need. The project gave those audiences distinct routes.",
    result: "Boaters and riders can browse separate ranges and reach the same local dealership for financing or maintenance.",
    status: "placeholder",
    story: [
      {
        "heading": "Make the category choice visual",
        "body": "We organized vehicle and marine photography around clearly named departments. Buyers can recognize their category before choosing a manufacturer."
      },
      {
        "heading": "Keep condition in the selection process",
        "body": "We developed separate entrances for new and pre-owned units, with model information and enquiry options on the detail page."
      },
      {
        "heading": "Support the ownership cycle",
        "body": "We connected financing with the shopping path and made parts and service accessible to returning owners looking for help in Fredericksburg."
      }
    ],
  },
  {
    slug: "guys-outdoor",
    visualSlug: "guys-outdoor",
    mobileVisualSlug: "guys-outdoor",
    captureFormat: "webp",
    capturePage: "Homepage and pre-owned inventory",
    captureHeights: { desktop: 800, mobile: 797 },
    project: "Guy’s Outdoor",
    domain: "www.guysoutdoor.com",
    industry: "Outdoor equipment & marine",
    challenge: "Help Lewiston customers find equipment for the season across a showroom that sells boats, snowmobiles and lawn equipment.",
    services: [...websiteProjectServices],
    summary: "The customer shopping for a mower in spring may return for a snowmobile months later. Brand navigation alone asks that customer to know too much before browsing.",
    result: "A customer can start with a seasonal need, review equipment and arrange a visit to the dealership.",
    status: "placeholder",
    story: [
      {
        "heading": "Group equipment by use",
        "body": "We organized outdoor equipment around recognizable product types, using the showroom photography to distinguish marine products from land vehicles and lawn care."
      },
      {
        "heading": "Make seasonal changes easy to follow",
        "body": "We separated current inventory from broader model browsing. Visitors can see what the dealership has on hand before asking about a seasonal purchase."
      },
      {
        "heading": "Keep the visit practical",
        "body": "We grouped directions, business hours and phone contact with financing and service options, giving local visitors a way to plan the trip to Lewiston."
      }
    ],
  },
  {
    slug: "mccoy-motorsports",
    project: "McCoy Motorsports",
    domain: "www.tobefast.com",
    visualSlug: "mccoy-motorsports",
    mobileVisualSlug: "mccoy-motorsports",
    captureFormat: "webp",
    industry: "Powersports retail",
    challenge: "Help riders shopping at ToBeFast recognize the McCoy dealership and reach the right vehicle category.",
    services: [...websiteProjectServices],
    summary: "The store uses a different web address from its trading name. Visitors arriving through a shared link need to recognize the business and understand what it carries.",
    result: "Visitors can recognize the Pikeville dealership, browse its vehicles and find a route to parts or repair.",
    status: "placeholder",
    story: [
      {
        "heading": "Make the store identity obvious",
        "body": "We brought the McCoy Motorsports name, Kentucky location and showroom photography together near the top of the page. Brand choices lead directly into the range."
      },
      {
        "heading": "Separate riding destinations",
        "body": "We used distinct routes for off-road vehicles, personal watercraft and other equipment, with new and pre-owned choices close to the opening navigation."
      },
      {
        "heading": "Keep service visible after the sale",
        "body": "We surfaced service and parts links alongside the shopping controls so a returning Can-Am or Sea-Doo owner has a direct way to reach the workshop."
      }
    ],
  },
  {
    slug: "woods-cycle-country",
    project: "Woods Cycle Country",
    domain: "www.woodscyclecountry.com",
    industry: "Powersports dealership",
    challenge: "Help a shopper compare vehicles from several manufacturers before visiting the New Braunfels showroom.",
    services: [...websiteProjectServices],
    summary: "Customers may have settled on a side-by-side without deciding which make to buy. The dealership needs a way to present competing models alongside one another.",
    result: "Customers can compare brands within a vehicle category and follow up with a local sales or service enquiry.",
    status: "placeholder",
    story: [
      {
        "heading": "Let vehicle type guide the first click",
        "body": "We grouped motorcycles, side-by-sides and other categories by type so shoppers can start with their riding plans and compare manufacturers later."
      },
      {
        "heading": "Distinguish browsing from availability",
        "body": "We linked manufacturer information to inventory search and separated new and used units. A shopper can move from a broad category to a machine worth discussing."
      },
      {
        "heading": "Make the showroom easy to reach",
        "body": "We connected location details, sales enquiries and workshop information with local search content for New Braunfels."
      }
    ],
  },
  {
    slug: "horn-rapids-rv",
    project: "Horn Rapids RV",
    domain: "www.hornrapidsrv.com",
    visualSlug: "horn-rapids-rv",
    mobileVisualSlug: "horn-rapids-rv",
    captureFormat: "webp",
    industry: "RV retail",
    challenge: "Help families narrow a long RV list to floorplans that work with their sleeping needs and tow vehicle.",
    services: [...websiteProjectServices],
    summary: "A family may know they need bunks and a manageable tow weight without knowing the model name. The shopping experience starts with practical constraints.",
    result: "Families can narrow the range using practical towing and living requirements before contacting the showroom.",
    status: "placeholder",
    story: [
      {
        "heading": "Lead with the trip",
        "body": "We paired an outdoor hero with a search prompt that invites shoppers to describe their ideal RV. Example requests show how to start with a sleeping arrangement or a weight limit."
      },
      {
        "heading": "Offer structured shopping choices",
        "body": "We gave RV type, floorplan, length, weight and payment their own links. The mobile version puts those choices in a vertical list that is easy to scan."
      },
      {
        "heading": "Connect comparison to a visit",
        "body": "We kept maps, opening hours and financing close to inventory so a family can plan a visit once they have a shortlist."
      }
    ],
  },
  {
    slug: "republic-new-braunfels",
    visualSlug: "republic-new-braunfels",
    mobileVisualSlug: "republic-new-braunfels",
    captureFormat: "webp",
    capturePage: "Service department",
    captureHeights: { desktop: 800, mobile: 569 },
    project: "Republic Powersports New Braunfels",
    domain: "www.republicpsnewbraunfels.com",
    industry: "Powersports dealership",
    challenge: "Help shoppers assess the cost of a trade-in and a replacement vehicle in one visit.",
    services: [...websiteProjectServices],
    summary: "A customer changing vehicles wants to compare the advertised price with the value of their current machine. Both pieces of information influence the enquiry.",
    result: "Shoppers can check available machines, consider a trade-in and reach the New Braunfels location.",
    status: "placeholder",
    story: [
      {
        "heading": "Put trade-in beside available stock",
        "body": "We placed the trade-in route near inventory rather than burying it in general dealer information. Owners can find the valuation option as soon as they start comparing units."
      },
      {
        "heading": "Make prices and categories useful together",
        "body": "We grouped inventory by vehicle type, with price filtering for shoppers working within a budget. Each detail page gives the sales conversation a specific model."
      },
      {
        "heading": "Route ownership questions locally",
        "body": "We highlighted parts and service alongside New Braunfels contact information so existing owners can reach the right department independently of the sales path."
      }
    ],
  },
  {
    slug: "americas-nashville",
    project: "America’s Motor Sports Nashville",
    domain: "www.americasmotorsportsnashville.com",
    industry: "Powersports dealership",
    challenge: "Help Nashville riders find the right store and vehicle across a group of related dealerships.",
    services: [...websiteProjectServices],
    summary: "A customer researching a brand can easily land on another location’s inventory. The Nashville site needs to make the current dealership clear while keeping other stores within reach.",
    result: "Riders can compare stock at the Nashville location and switch dealerships deliberately when they need another branch.",
    status: "placeholder",
    story: [
      {
        "heading": "Anchor the showroom in Nashville",
        "body": "We grouped local store identification with brand navigation to give riders a clear sense of which showroom they are browsing."
      },
      {
        "heading": "Make a model easy to follow up on",
        "body": "We connected vehicle categories with inventory listings and finance information. A shopper can review a machine and continue to an enquiry with the model in mind."
      },
      {
        "heading": "Separate branch changes from service requests",
        "body": "We placed the other dealership locations in a dedicated menu and kept service contact information available to Nashville owners."
      }
    ],
  },
  {
    slug: "mid-tenn-powersports",
    visualSlug: "mid-tenn-powersports",
    mobileVisualSlug: "mid-tenn-powersports",
    captureFormat: "webp",
    capturePage: "In-stock inventory",
    captureHeights: { desktop: 960, mobile: 693 },
    project: "Mid Tenn Powersports",
    domain: "www.midtennpowersports.com",
    industry: "Powersports dealership",
    challenge: "Make a multi-brand showroom easy to search from a phone in Lebanon, Tennessee.",
    services: [...websiteProjectServices],
    summary: "Some shoppers start with a specific manufacturer. Others want to compare all available side-by-sides or look for a pre-owned machine within budget.",
    result: "The Lebanon showroom offers a choice of model, make or inventory search together with financing and ownership support.",
    status: "placeholder",
    story: [
      {
        "heading": "Give shoppers a brand or model route",
        "body": "We offered separate entry points for make and model so visitors can start with the information they already have."
      },
      {
        "heading": "Bring the full inventory into view",
        "body": "We organized current stock and pre-owned choices alongside search and financing. A shopper can move from the full list to a more specific enquiry."
      },
      {
        "heading": "Make local follow-up practical",
        "body": "We grouped the dealership’s location and contact information with parts and service options, giving owners a reason to return after buying."
      }
    ],
  },
  {
    slug: "rosenau-powersports",
    project: "Rosenau Powersports",
    domain: "www.rosenaupowersports.net",
    industry: "Powersports parts & retail",
    challenge: "Help riders find a replacement part for the machine they already own while keeping vehicle shopping accessible.",
    services: [...websiteProjectServices],
    summary: "A service customer may know the exact year and model of an ATV but have little reason to browse new inventory. Parts lookup needs a prominent place of its own.",
    result: "Owners can find parts and workshop information while prospective buyers browse inventory in a separate section.",
    status: "placeholder",
    story: [
      {
        "heading": "Design for the returning owner",
        "body": "We gave the parts finder and riding accessories distinct navigation alongside inventory. A rider can look for a component without entering the vehicle sales funnel."
      },
      {
        "heading": "Connect parts and service",
        "body": "We organized the path from equipment identification to workshop contact so an owner can discuss fitment and installation with the dealership."
      },
      {
        "heading": "Support Dearborn Heights searches",
        "body": "We structured local information around the parts desk, vehicle sales and service department, helping visitors identify the right destination before a visit."
      }
    ],
  },
  {
    slug: "water-world-medford",
    project: "Water World Medford",
    domain: "www.waterworldmedford.com",
    industry: "Marine & powersports",
    challenge: "Help Southern Oregon buyers compare machines for the water and the trail from the same dealership.",
    services: [...websiteProjectServices],
    summary: "A customer looking for personal watercraft is unlikely to use the same search terms as a shopper comparing Can-Am side-by-sides. Each needs a clear place to begin.",
    result: "Shoppers can research a particular machine and contact the Medford team with its details at hand.",
    status: "placeholder",
    story: [
      {
        "heading": "Separate marine and trail interests",
        "body": "We grouped product categories by vehicle type so a shopper can head straight to watercraft or explore land-based machines."
      },
      {
        "heading": "Bring model details into the enquiry",
        "body": "We connected model-specific inventory with the dealer contact path. A buyer can reference the exact configuration and year they are asking about."
      },
      {
        "heading": "Keep local support within reach",
        "body": "We paired Medford location details with service and parts information so customers can return for ownership support when the season changes."
      }
    ],
  },
  {
    slug: "woods-indian",
    project: "Woods Indian Motorcycle",
    domain: "www.woodsindianmotorcycle.com",
    industry: "Motorcycle dealership",
    challenge: "Help Indian Motorcycle riders compare bikes and arrange service at the New Braunfels dealership.",
    services: [...websiteProjectServices],
    summary: "A brand-specific dealership serves riders shopping for their first Indian and owners who already know the motorcycle they need serviced. Both routes should be clear at the outset.",
    result: "Riders can search Indian Motorcycle inventory and reach the New Braunfels sales or service team directly.",
    status: "placeholder",
    story: [
      {
        "heading": "Let riders begin with a motorcycle",
        "body": "We used a focused inventory search and model-led navigation so the brand range is easy to browse without navigating unrelated equipment."
      },
      {
        "heading": "Make workshop access independent",
        "body": "We placed service and parts options alongside shopping. Owners can find a service contact from a phone without opening a vehicle listing."
      },
      {
        "heading": "Make the dealership easy to visit",
        "body": "We connected New Braunfels location details and direct phone access to the inventory journey, giving riders a clear way to check availability before travelling."
      }
    ],
  },
];

export function validateCaseStudy(item:CaseStudy){
  if(item.status==="placeholder"&&(!item.result.trim()||/\[XX\]|\[.*PLACEHOLDER.*\]/i.test(item.result))){
    throw new Error(`Project overview ${item.slug} requires a clear scope summary without placeholder text`);
  }
  if(item.status==="verified"){
    const evidence=item.evidence;
    if(!item.result.trim()||item.result.includes("[XX]")){
      throw new Error(`Verified case study ${item.slug} requires a non-placeholder result`);
    }
    if(!evidence?.source.trim()||!evidence.baseline.trim()||!evidence.timeRange.trim()||!evidence.attributionMethod.trim()||!evidence.approved){
      throw new Error(`Verified case study ${item.slug} requires complete, approved evidence`);
    }
  }
  return item;
}

// Validate once at the content boundary so every route and component receives
// governed case-study data, rather than relying on individual pages to remember.
export const caseStudies:CaseStudy[]=rawCaseStudies.map(validateCaseStudy);

export type Article={slug:string;title:string;category:string;author:string;date:string;updated:string;readingTime:string;excerpt:string;sections:{heading:string;body:string[]}[];takeaway:string};
export const articles:Article[]=[
  {slug:"growth-stack-operating-system",title:"Why your growth stack needs an operating system—not another tool",category:"Digital Strategy",author:"Serptrix Strategy",date:"2026-08-04",updated:"2026-08-04",readingTime:"7 min",excerpt:"A practical way to align teams, data, and execution around one commercial constraint.",takeaway:"A tool adds capability. An operating system clarifies how capabilities work together, how decisions get made, and what evidence changes the plan.",sections:[{heading:"The real cost of a disconnected stack",body:["Most growth stacks do not fail because they lack software. They fail because each system optimizes a different definition of success.","When channel metrics, product behavior, sales context, and operational constraints remain separate, leaders get activity without a reliable picture of movement."]},{heading:"Start with the commercial constraint",body:["A useful operating model begins with the specific constraint limiting the next stage of growth. That constraint creates a shared priority across marketing, product, and technology.","The goal is not perfect integration. It is enough connection to make better decisions, faster."]},{heading:"Define evidence and ownership",body:["Every major initiative needs an owner, a decision cadence, and a small set of evidence that can change the plan. Without those elements, dashboards become observation rather than management."]}]},
  {slug:"practical-ai-roadmap",title:"The practical AI roadmap starts with workflow friction",category:"AI",author:"Serptrix Technology",date:"2026-07-28",updated:"2026-08-02",readingTime:"6 min",excerpt:"Where useful AI implementation begins—and how to avoid automating the wrong process.",takeaway:"The best first AI use case is frequent, bounded, valuable, and easy to evaluate—not necessarily the most visible idea.",sections:[{heading:"Find the work, not the model",body:["Start by observing where people repeatedly interpret, classify, summarize, retrieve, or route information. Those patterns reveal where AI may create leverage." ]},{heading:"Qualify the workflow",body:["Confirm data access, acceptable error rates, review responsibilities, privacy, latency, and the cost of failure before prototyping." ]},{heading:"Design the human role",body:["Automation quality improves when escalation, review, and recovery are designed from the beginning instead of added after a failure."]}]},
  {slug:"high-performing-b2b-websites",title:"What high-performing B2B websites make easy",category:"Conversion Optimization",author:"Serptrix Experience",date:"2026-07-16",updated:"2026-07-16",readingTime:"8 min",excerpt:"Five decisions your website should help a serious buyer make with confidence.",takeaway:"A strong B2B website reduces decision friction: relevance, credibility, fit, differentiation, and the next step become easy to understand.",sections:[{heading:"Make relevance immediate",body:["Buyers should quickly recognize the problem you solve, the outcome you create, and whether the offer fits their context."]},{heading:"Make proof interpretable",body:["Evidence needs context: the baseline, intervention, result, time period, and client approval. A large number without context creates suspicion rather than confidence."]},{heading:"Make the next step proportionate",body:["A visitor early in discovery needs a useful path that is lower commitment than a sales conversation. Strong journeys support different levels of readiness."]}]},
];

export const categories=["SEO","Digital Marketing","Social Media","Performance Marketing","Web Development","SaaS","Ecommerce","AI","Automation","Digital Strategy","Conversion Optimization"];

export function serviceBySlug(slug:string){return services.find(s=>s.slug===slug)}
