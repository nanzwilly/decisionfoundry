export interface Resource {
  title: string;
  date: string;
  category: string;
  type: "case-studies" | "articles" | "webinars" | "press" | "podcasts";
  href: string;
  description?: string;
  thumbnail?: string;
}

// Category-based default thumbnails
const categoryThumbnails: Record<string, string> = {
  "Salesforce": "/images/articles/articles-default.jpg",
  "Salesforce Marketing Cloud": "/images/articles/agentic-marketing-analytics.png",
  "Salesforce Agentforce": "/images/articles/agentic-marketing-analytics.png",
  "Salesforce Commerce Cloud": "/images/articles/marketing-kpis.png",
  "Salesforce Service Cloud": "/images/articles/marketing-kpis.png",
  "Salesforce Loyalty Management": "/images/articles/marketing-kpis.png",
  "Data": "/images/articles/ai-data-visualization.png",
  "Data Engineering": "/images/articles/ai-data-visualization.png",
  "Data Cloud": "/images/articles/ai-data-visualization.png",
  "Tableau": "/images/articles/data-visualization-examples.png",
  "Tableau Consulting": "/images/articles/data-visualization-examples.png",
  "Power BI": "/images/articles/data-visualization-examples.png",
  "Marketing Cloud Intelligence": "/images/articles/mci-media.png",
  "Marketing Intelligence": "/images/articles/mci-media.png",
  "Marketing Data": "/images/articles/marketing-kpis.png",
  "Datorama": "/images/articles/mci-media.png",
  "Data Visualization": "/images/articles/data-visualization-examples.png",
  "Analytics": "/images/articles/marketing-kpis.png",
  "AI & Machine Learning": "/images/articles/agentic-marketing-analytics.png",
  "Snowflake": "/images/articles/snowflake-cortex.webp",
  "Databricks": "/images/articles/ai-data-visualization.png",
  "Business Intelligence": "/images/articles/data-visualization-examples.png",
  "Business Intelligence Consulting": "/images/articles/data-visualization-examples.png",
  "Advisory Insights": "/images/articles/marketing-kpis.png",
  "CRM": "/images/articles/agentic-marketing-analytics.png",
  "Sales Data": "/images/articles/marketing-kpis.png",
  "Customer Service Data": "/images/articles/marketing-kpis.png",
  "Revenue Operations": "/images/articles/marketing-kpis.png",
  "Miscellaneous": "/images/articles/ai-data-visualization.png",
};

export function getThumbnail(resource: Resource): string {
  if (resource.thumbnail) return resource.thumbnail;
  if (resource.type === "case-studies") return "/images/articles/case-study-hope.png";
  if (resource.type === "podcasts") return "/images/articles/misunderstood.jpg";
  if (resource.type === "press") return "/images/articles/articles-default.jpg";
  return categoryThumbnails[resource.category] || "/images/articles/articles-default.jpg";
}

function titleFromSlug(slug: string): string {
  return slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bAi\b/g, "AI")
    .replace(/\bBi\b/g, "BI")
    .replace(/\bCrm\b/g, "CRM")
    .replace(/\bRoi\b/g, "ROI")
    .replace(/\bCdp\b/g, "CDP")
    .replace(/\bCmo\b/g, "CMO")
    .replace(/\bCeo\b/g, "CEO")
    .replace(/\bCpq\b/g, "CPQ")
    .replace(/\bMci\b/g, "MCI")
    .replace(/\bDei\b/g, "DEI")
    .replace(/\bEtl\b/g, "ETL")
    .replace(/\bRlm\b/g, "RLM")
    .replace(/\bNba\b/g, "NBA")
    .replace(/\bUs\b/g, "US")
    .replace(/\bMcp\b/g, "MCP")
    .replace(/\bGa\b/g, "GA")
    .replace(/\bKpis\b/g, "KPIs")
    .replace(/\bCx\b/g, "CX")
    .replace(/\bVs\b/g, "vs");
}

function categoryFromPath(path: string): string {
  const map: Record<string, string> = {
    "salesforce-marketing-cloud": "Salesforce Marketing Cloud",
    "tableau-consulting": "Tableau Consulting",
    "powerbi": "Power BI",
    "datorama": "Datorama",
    "misc": "Miscellaneous",
    "marketing-data": "Marketing Data",
    "marketing-cloud-intelligence": "Marketing Cloud Intelligence",
    "marketing-intelligence": "Marketing Intelligence",
    "data-cloud": "Data Cloud",
    "advisory-insights": "Advisory Insights",
    "data": "Data",
    "business-intelligence": "Business Intelligence",
    "business-intelligence-consulting": "Business Intelligence Consulting",
    "crm": "CRM",
    "sales-data": "Sales Data",
    "customer-service-data": "Customer Service Data",
    "salesforce-agentforce": "Salesforce Agentforce",
    "salesforce-loyalty-management": "Salesforce Loyalty Management",
    "salesforce-commerce-cloud": "Salesforce Commerce Cloud",
    "salesforce-service-cloud": "Salesforce Service Cloud",
    "revenue-operations": "Revenue Operations",
    "press": "Press",
    "podcast": "Podcast",
  };
  const firstSegment = path.split("/").filter(Boolean)[0];
  return map[firstSegment] || firstSegment;
}

// ─── Case Studies (12) ───────────────────────────────────────────────

const caseStudies: Resource[] = [
  {
    title: "Winning Off the Court: How an NBA Franchise Elevated Global Fan Engagement with Marketing Cloud",
    date: "March 09, 2026",
    category: "Salesforce Marketing Cloud",
    type: "case-studies",
    href: "/salesforce-marketing-cloud/customer-success-story/nba-franchise-global-fan-engagement-marketing-cloud/",
    thumbnail: "/images/articles/nba-franchise.jpg",
  },
  {
    title: "A Multi-Platform Healthcare Case Study",
    date: "February 26, 2026",
    category: "Tableau Consulting",
    type: "case-studies",
    href: "/tableau-consulting/customer-success-story/a-multi-platform-healthcare-case-study/",
    thumbnail: "/images/articles/case-study-hope.png",
  },
  {
    title: "Connected Healthcare Experiences",
    date: "February 23, 2026",
    category: "Salesforce Marketing Cloud",
    type: "case-studies",
    href: "/salesforce-marketing-cloud/customer-success-story/connected-healthcare-experiences/",
    thumbnail: "/images/articles/pharma-company.webp",
  },
  {
    title: "Power BI Model for Complete Pipeline Visibility",
    date: "January 15, 2026",
    category: "Power BI",
    type: "case-studies",
    href: "/powerbi/customer-success-story/power-bi-model-for-complete-pipeline-visibility/",
    thumbnail: "/images/articles/data-visualization-examples.png",
  },
  {
    title: "Transforming Data Operations for Pharma Company",
    date: "December 10, 2025",
    category: "Power BI",
    type: "case-studies",
    href: "/powerbi/customer-success-story/transforming-data-operations-for-pharma-company/",
    thumbnail: "/images/articles/pharma-company.webp",
  },
  {
    title: "Global Entertainment Company Transforming Data Into Insights",
    date: "November 20, 2025",
    category: "Power BI",
    type: "case-studies",
    href: "/powerbi/customer-success-story/global-entertainment-company-transforming-data-into-insights/",
    thumbnail: "/images/articles/nba-franchise.jpg",
  },
  {
    title: "Standardizing, Optimizing, and Automating Reports: Turnkey Reports",
    date: "October 05, 2025",
    category: "Tableau Consulting",
    type: "case-studies",
    href: "/tableau-consulting/customer-success-story/standardizing-optimizing-and-automating-reports-turnkey-reports/",
    thumbnail: "/images/articles/data-visualization-examples.png",
  },
  {
    title: "Automotive Marketing Intelligence with Datorama",
    date: "August 15, 2025",
    category: "Datorama",
    type: "case-studies",
    href: "/datorama/customer-success-story/automotive-marketing-intelligence-with-datorama/",
    thumbnail: "/images/articles/mci-media.png",
  },
  {
    title: "Crypto Payment Provider Elevates People-Based Analytics with Datorama",
    date: "July 20, 2025",
    category: "Datorama",
    type: "case-studies",
    href: "/datorama/customer-success-story/crypto-payment-provider-elevates-people-based-analytics-with-datorama/",
    thumbnail: "/images/articles/agentic-marketing-analytics.png",
  },
  {
    title: "Media Investment Company Streamlines Reporting",
    date: "June 10, 2025",
    category: "Datorama",
    type: "case-studies",
    href: "/datorama/customer-success-story/media-investment-company-streamlines-reporting/",
    thumbnail: "/images/articles/mci-reporting.png",
  },
  {
    title: "Gaming Meets Marketing Intelligence",
    date: "May 05, 2025",
    category: "Datorama",
    type: "case-studies",
    href: "/datorama/customer-success-story/datorama-dashboards-gaming/",
    thumbnail: "/images/articles/mci-media.png",
  },
  {
    title: "Telecom Mobile Device Maker Datorama",
    date: "April 01, 2025",
    category: "Datorama",
    type: "case-studies",
    href: "/datorama/customer-success-story/telecom-mobile-device-maker-datorama/",
    thumbnail: "/images/articles/mci-reporting.png",
  },
];

// ─── Podcasts (4) ────────────────────────────────────────────────────

const podcasts: Resource[] = [
  {
    title: "What Is Marketing Cloud Intelligence",
    date: "",
    category: "Marketing Cloud Intelligence",
    type: "podcasts",
    href: "/podcast/marketing-cloud-intelligence/what-is-marketing-cloud-intelligence/",
  },
  {
    title: "Unmapped",
    date: "",
    category: "Marketing Cloud Intelligence",
    type: "podcasts",
    href: "/podcast/marketing-cloud-intelligence/unmapped/",
  },
  {
    title: "Under the Hood",
    date: "",
    category: "Marketing Intelligence",
    type: "podcasts",
    href: "/podcast/marketing-intelligence/under-the-hood/",
  },
  {
    title: "Beyond the Dashboard",
    date: "",
    category: "Marketing Intelligence",
    type: "podcasts",
    href: "/podcast/marketing-intelligence/beyond-the-dashboard/",
  },
];

// ─── Press (2) ───────────────────────────────────────────────────────

const press: Resource[] = [
  {
    title: "Decision Foundry Crest Partner Salesforce",
    date: "",
    category: "Press",
    type: "press",
    href: "/press/decision-foundry-crest-partner-salesforce/",
  },
  {
    title: "DEI Statement",
    date: "",
    category: "Press",
    type: "press",
    href: "/press/dei-statement/",
  },
];

// ─── Articles (108) ─────────────────────────────────────────────────

const articles: Resource[] = [
  {
    title: "Snowflake MCP: Bridging External AI with Cortex Intelligence",
    date: "January 28, 2026",
    category: "Miscellaneous",
    type: "articles",
    href: "/misc/articles/snowflake-mcp-bridging-external-ai-with-cortex-intelligence/",
  },
  {
    title: "Snowflake Cortex AI: Transforming How We Interact with Snowflake Data",
    date: "January 20, 2026",
    category: "Miscellaneous",
    type: "articles",
    href: "/misc/articles/snowflake-cortex-ai-transforming-how-we-interact-with-snowflake-data/",
  },
  {
    title: "The New Era of Analytics: Decision Foundry's Memosight GA Agent",
    date: "November 24, 2025",
    category: "Marketing Data",
    type: "articles",
    href: "/marketing-data/articles/the-new-era-of-analytics-decision-foundrys-memosight-ga-agent/",
  },
  {
    title: "Get Marketing Cloud Intelligence Help",
    date: "November 15, 2025",
    category: "Marketing Cloud Intelligence",
    type: "articles",
    href: "/marketing-cloud-intelligence/articles/get-marketing-cloud-intelligence-help/",
  },
  {
    title: "What Is Marketing Cloud Intelligence",
    date: "November 10, 2025",
    category: "Marketing Cloud Intelligence",
    type: "articles",
    href: "/marketing-cloud-intelligence/articles/what-is-marketing-cloud-intelligence/",
  },
  {
    title: "Agentic Marketing Analytics",
    date: "November 05, 2025",
    category: "Marketing Intelligence",
    type: "articles",
    href: "/marketing-intelligence/articles/agentic-marketing-analytics/",
  },
  {
    title: "The Marketer's Decision Engine: How MCI Solves Data Chaos",
    date: "October 28, 2025",
    category: "Marketing Cloud Intelligence",
    type: "articles",
    href: "/marketing-cloud-intelligence/articles/the-marketers-decision-engine-how-mci-solves-data-chaos/",
  },
  {
    title: "Marketing Cloud Intelligence MCI Starter Kit",
    date: "October 20, 2025",
    category: "Marketing Cloud Intelligence",
    type: "articles",
    href: "/marketing-cloud-intelligence/articles/marketing-cloud-intelligence-mci-starter-kit/",
  },
  {
    title: "Bridging the Gap: Salesforce Data Cloud Solutions",
    date: "October 15, 2025",
    category: "Data Cloud",
    type: "articles",
    href: "/data-cloud/articles/bridging-gap-salesforce-data-cloud-solutions/",
  },
  {
    title: "Marketing Cloud Intelligence vs Salesforce Marketing Intelligence",
    date: "October 10, 2025",
    category: "Marketing Intelligence",
    type: "articles",
    href: "/marketing-intelligence/articles/marketing-cloud-intelligence-vs-salesforce-marketing-intelligence/",
  },
  {
    title: "Why Marketing Intelligence Matters Now More Than Ever",
    date: "October 05, 2025",
    category: "Marketing Intelligence",
    type: "articles",
    href: "/marketing-intelligence/articles/why-marketing-intelligence-matters-now-more-than-ever/",
  },
  {
    title: "Beginner's Guide to Marketing Cloud: Get Started Today",
    date: "September 28, 2025",
    category: "Marketing Data",
    type: "articles",
    href: "/marketing-data/articles/beginners-guide-to-marketing-cloud-get-started-today/",
  },
  {
    title: "Essential Guide to Salesforce Marketing Cloud",
    date: "September 22, 2025",
    category: "Marketing Data",
    type: "articles",
    href: "/marketing-data/articles/essential-guide-to-salesforce-marketing-cloud/",
  },
  {
    title: "Ready for Salesforce Agent? Questions to Ask",
    date: "September 15, 2025",
    category: "Advisory Insights",
    type: "articles",
    href: "/advisory-insights/articles/ready-for-salesforce-agent-questions/",
  },
  {
    title: "Demystifying CDP Meaning: A Comprehensive Guide",
    date: "September 10, 2025",
    category: "Marketing Data",
    type: "articles",
    href: "/marketing-data/articles/demystifying-cdp-meaning-a-comprehensive-guide/",
  },
  {
    title: "MCI Dashboard Best Practices Webinar",
    date: "September 05, 2025",
    category: "Salesforce Marketing Cloud",
    type: "articles",
    href: "/salesforce-marketing-cloud/articles/mci-dashboard-best-practices-webinar/",
  },
  {
    title: "What Is B2B Marketing: A Comprehensive Guide",
    date: "August 28, 2025",
    category: "Marketing Data",
    type: "articles",
    href: "/marketing-data/articles/what-is-b2b-marketing-a-comprehensive-guide/",
  },
  {
    title: "Account Based Marketing Essentials",
    date: "August 22, 2025",
    category: "Marketing Data",
    type: "articles",
    href: "/marketing-data/articles/account-based-marketing-essentials/",
  },
  {
    title: "Streamlining CPQ Processes: Salesforce CPQ Guide",
    date: "August 15, 2025",
    category: "Miscellaneous",
    type: "articles",
    href: "/misc/articles/streamlining-cpq-processes-salesforce-cpq-guide/",
  },
  {
    title: "Agentforce Accelerator",
    date: "August 10, 2025",
    category: "Salesforce Agentforce",
    type: "articles",
    href: "/salesforce-agentforce/articles/agentforce-accelerator/",
  },
  {
    title: "Marketing ROI Mastery: Strategies for Success",
    date: "August 05, 2025",
    category: "Marketing Data",
    type: "articles",
    href: "/marketing-data/articles/marketing-roi-mastery-strategies-for-success/",
  },
  {
    title: "Mastering Marketing KPIs: Essential Guide",
    date: "July 28, 2025",
    category: "Marketing Data",
    type: "articles",
    href: "/marketing-data/articles/mastering-marketing-kpis-essential-guide/",
  },
  {
    title: "Comparing Agentforce Quick Start Programs",
    date: "July 22, 2025",
    category: "Miscellaneous",
    type: "articles",
    href: "/misc/articles/comparing-agentforce-quick-start-programs/",
  },
  {
    title: "Essential Guide: Data Security and Privacy Fundamentals",
    date: "July 15, 2025",
    category: "Data",
    type: "articles",
    href: "/data/articles/essential-guide-data-security-and-privacy-fundamentals/",
  },
  {
    title: "Master Marketing Dashboard Mastery: Examples and Templates",
    date: "July 10, 2025",
    category: "Marketing Data",
    type: "articles",
    href: "/marketing-data/articles/master-marketing-dashboard-mastery-examples-and-templates/",
  },
  {
    title: "Agentforce in Action: The Agent Use Case Library",
    date: "July 05, 2025",
    category: "Miscellaneous",
    type: "articles",
    href: "/misc/articles/agentforce-in-action-the-agent-use-case-library/",
  },
  {
    title: "Master Data Management: Effective Strategies and Solutions",
    date: "June 28, 2025",
    category: "Data",
    type: "articles",
    href: "/data/articles/master-data-management-effective-strategies-and-solutions/",
  },
  {
    title: "Taking Control of Your Salesforce Instance with Regular Audits",
    date: "June 22, 2025",
    category: "Advisory Insights",
    type: "articles",
    href: "/advisory-insights/articles/taking-control-of-your-salesforce-instance-with-regular-audits/",
  },
  {
    title: "Mastering Marketing Data: Key Types and Practices",
    date: "June 15, 2025",
    category: "Marketing Data",
    type: "articles",
    href: "/marketing-data/articles/mastering-marketing-data-key-types-and-practices/",
  },
  {
    title: "Email Metrics Guide: Tracking Success Strategies",
    date: "June 10, 2025",
    category: "Marketing Data",
    type: "articles",
    href: "/marketing-data/articles/email-metrics-guide-tracking-success-strategies/",
  },
  {
    title: "Maximize Business Success: Advantage of CRM Systems",
    date: "June 05, 2025",
    category: "CRM",
    type: "articles",
    href: "/crm/articles/maximize-business-success-advantage-of-crm-systems/",
  },
  {
    title: "Decision Foundry Commits to Net Zero by 2040",
    date: "May 28, 2025",
    category: "Advisory Insights",
    type: "articles",
    href: "/advisory-insights/articles/decision-foundry-commits-to-net-zero-by-2040/",
  },
  {
    title: "Sustainable Software: A New Era for Responsible Business",
    date: "May 22, 2025",
    category: "Advisory Insights",
    type: "articles",
    href: "/advisory-insights/articles/sustainable-software-a-new-era-for-responsible-business/",
  },
  {
    title: "Self-Service BI Tools for Informed Decision Making",
    date: "May 15, 2025",
    category: "Business Intelligence",
    type: "articles",
    href: "/business-intelligence/articles/self-service-bi-tools-informed-decision-making/",
  },
  {
    title: "Mastering Sales Data Analytics: Unleash the Power",
    date: "May 10, 2025",
    category: "Sales Data",
    type: "articles",
    href: "/sales-data/articles/mastering-sales-data-analytics-unleash-the-power/",
  },
  {
    title: "Master Marketing Analytics Tools: Your 2025 Guide",
    date: "May 05, 2025",
    category: "Marketing Data",
    type: "articles",
    href: "/marketing-data/articles/master-marketing-analytics-tools-your-2025-guide/",
  },
  {
    title: "How Salesforce Loyalty Management and Commerce Cloud Work with AI",
    date: "April 28, 2025",
    category: "Salesforce Loyalty Management",
    type: "articles",
    href: "/salesforce-loyalty-management/articles/how-salesforce-loyalty-management-and-commerce-cloud-work-with-ai/",
  },
  {
    title: "AI-Driven E-Commerce with Salesforce Commerce Cloud",
    date: "April 22, 2025",
    category: "Salesforce Commerce Cloud",
    type: "articles",
    href: "/salesforce-commerce-cloud/articles/ai-driven-e-commerce-with-salesforce-commerce-cloud/",
  },
  {
    title: "Cool Data Visualizations: Elevate Your Data Game",
    date: "April 15, 2025",
    category: "Data",
    type: "articles",
    href: "/data/articles/cool-data-visualizations-elevate-your-data-game/",
  },
  {
    title: "Top Sales Tools: Elevate Your Sales Game",
    date: "April 10, 2025",
    category: "Sales Data",
    type: "articles",
    href: "/sales-data/articles/top-sales-tools-elevate-your-sales-game/",
  },
  {
    title: "Mastering Customer Experience: A Complete Guide",
    date: "April 05, 2025",
    category: "Customer Service Data",
    type: "articles",
    href: "/customer-service-data/articles/mastering-customer-experience-a-complete-guide/",
  },
  {
    title: "Mastering Sales Data: Key Strategies for Success",
    date: "March 28, 2025",
    category: "Sales Data",
    type: "articles",
    href: "/sales-data/articles/mastering-sales-data-key-strategies-for-success/",
  },
  {
    title: "Mastering Pipeline Strategy: Essential Tips",
    date: "March 22, 2025",
    category: "Sales Data",
    type: "articles",
    href: "/sales-data/articles/mastering-pipeline-strategy-essential-tips/",
  },
  {
    title: "Ultimate Guide to Advertising Analytics Success",
    date: "March 15, 2025",
    category: "Marketing Data",
    type: "articles",
    href: "/marketing-data/articles/ultimate-guide-to-advertising-analytics-success/",
  },
  {
    title: "Mastering the CRM Process: Your Ultimate Guide",
    date: "March 10, 2025",
    category: "CRM",
    type: "articles",
    href: "/crm/articles/mastering-the-crm-process-your-ultimate-guide/",
  },
  {
    title: "Mastering Customer Experience Strategy: Key Tips",
    date: "March 05, 2025",
    category: "Customer Service Data",
    type: "articles",
    href: "/customer-service-data/articles/mastering-customer-experience-strategy-key-tips/",
  },
  {
    title: "Decoding CX Meaning: Understanding Customer Experience",
    date: "February 28, 2025",
    category: "Customer Service Data",
    type: "articles",
    href: "/customer-service-data/articles/decoding-cx-meaning-understanding-customer-experience/",
  },
  {
    title: "Salesforce Data Cloud for the CMO Webinar",
    date: "February 22, 2025",
    category: "Data Cloud",
    type: "articles",
    href: "/data-cloud/articles/salesforce-data-cloud-for-the-cmo-webinar/",
  },
  {
    title: "Unleash Business Intelligence Examples for Innovation",
    date: "February 15, 2025",
    category: "Business Intelligence",
    type: "articles",
    href: "/business-intelligence/articles/unleash-business-intelligence-examples-for-innovation/",
  },
  {
    title: "Salesforce Data Cloud ROI Optimization Strategies",
    date: "February 10, 2025",
    category: "Advisory Insights",
    type: "articles",
    href: "/advisory-insights/articles/salesforce-data-cloud-roi-optimization-strategies/",
  },
  {
    title: "What Is Salesforce Service Cloud: A Detailed Overview",
    date: "February 05, 2025",
    category: "Salesforce Service Cloud",
    type: "articles",
    href: "/salesforce-service-cloud/articles/what-is-salesforce-service-cloud-a-detailed-overview/",
  },
  {
    title: "Avoid Bad Data Visualization Examples: Expert Tips",
    date: "January 28, 2025",
    category: "Data",
    type: "articles",
    href: "/data/articles/avoid-bad-data-visualization-examples-expert-tips/",
  },
  {
    title: "Mastering Marketing Data: Overcoming Analytics Challenges",
    date: "January 22, 2025",
    category: "Marketing Data",
    type: "articles",
    href: "/marketing-data/articles/mastering-marketing-data-overcoming-analytics-challenges/",
  },
  {
    title: "Top CRM Examples for Business Success",
    date: "January 15, 2025",
    category: "CRM",
    type: "articles",
    href: "/crm/articles/top-crm-examples-for-business-success/",
  },
  {
    title: "Mastering Client Relations: Essential Principles",
    date: "January 10, 2025",
    category: "Customer Service Data",
    type: "articles",
    href: "/customer-service-data/articles/mastering-client-relations-essential-principles/",
  },
  {
    title: "Fixing Sales Enablement Mistakes: Expert Tips",
    date: "January 05, 2025",
    category: "Sales Data",
    type: "articles",
    href: "/sales-data/articles/fixing-sales-enablement-mistakes-expert-tips/",
  },
  {
    title: "Enhance CRM Experience with This Ultimate Guide",
    date: "December 28, 2024",
    category: "CRM",
    type: "articles",
    href: "/crm/articles/enhance-crm-experience-with-this-ultimate-guide/",
  },
  {
    title: "Essential Software for Analytics Beginners",
    date: "December 22, 2024",
    category: "Business Intelligence",
    type: "articles",
    href: "/business-intelligence/articles/essential-software-for-analytics-beginners/",
  },
  {
    title: "Top CRM Activities to Boost Productivity",
    date: "December 15, 2024",
    category: "CRM",
    type: "articles",
    href: "/crm/articles/top-crm-activities-to-boost-productivity/",
  },
  {
    title: "Mastering Sales Data Analysis: Types, Uses, and Strategies",
    date: "December 10, 2024",
    category: "Sales Data",
    type: "articles",
    href: "/sales-data/articles/mastering-sales-data-analysis-types-uses-and-strategies/",
  },
  {
    title: "Boost Profits with Business Analytics Strategies",
    date: "December 05, 2024",
    category: "Business Intelligence",
    type: "articles",
    href: "/business-intelligence/articles/boost-profits-with-business-analytics-strategies/",
  },
  {
    title: "Unlocking Business Intelligence Dashboards: Expert Tips",
    date: "November 28, 2024",
    category: "Business Intelligence",
    type: "articles",
    href: "/business-intelligence/articles/unlocking-business-intelligence-dashboards-expert-tips/",
  },
  {
    title: "Unlock Data Insights: Self-Service BI Tools Guide",
    date: "November 22, 2024",
    category: "Business Intelligence",
    type: "articles",
    href: "/business-intelligence/articles/unlock-data-insights-self-service-bi-tools-guide/",
  },
  {
    title: "Mastering Customer Relationship Management",
    date: "November 15, 2024",
    category: "CRM",
    type: "articles",
    href: "/crm/articles/mastering-customer-relationship-management/",
  },
  {
    title: "AI Data Visualization Tools: Unlocking Success",
    date: "November 10, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/ai-data-visualization-tools-unlocking-success/",
  },
  {
    title: "Ultimate Guide to Business Intelligence Reporting Success",
    date: "November 05, 2024",
    category: "Business Intelligence",
    type: "articles",
    href: "/business-intelligence/articles/ultimate-guide-to-business-intelligence-reporting-success/",
  },
  {
    title: "Financial Orchestra: Salesforce Data Cloud",
    date: "October 28, 2024",
    category: "Advisory Insights",
    type: "articles",
    href: "/advisory-insights/articles/financial-orchestra-salesforce-data-cloud/",
  },
  {
    title: "Business Analytics Tools: A Comprehensive Guide",
    date: "October 22, 2024",
    category: "Business Intelligence",
    type: "articles",
    href: "/business-intelligence/articles/business-analytics-tools-a-comprehensive-guide/",
  },
  {
    title: "Salesforce Data Cloud: A Modern Mailroom",
    date: "October 15, 2024",
    category: "Advisory Insights",
    type: "articles",
    href: "/advisory-insights/articles/salesforce-data-cloud-a-modern-mailroom/",
  },
  {
    title: "DEI Business Case: Innovation and Growth",
    date: "October 10, 2024",
    category: "Advisory Insights",
    type: "articles",
    href: "/advisory-insights/articles/dei-business-case-innovation-growth/",
  },
  {
    title: "Master Data Integration Approaches for Workflow Optimization",
    date: "October 05, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/master-data-integration-approaches-for-workflow-optimization/",
  },
  {
    title: "Ultimate Data Visualization Tools Comparison",
    date: "September 28, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/ultimate-data-visualization-tools-comparison/",
  },
  {
    title: "Data Cloud Crash Course",
    date: "September 22, 2024",
    category: "Data Cloud",
    type: "articles",
    href: "/data-cloud/articles/data-cloud-crash-course/",
  },
  {
    title: "Mastering Data Visualization: Impactful Insights",
    date: "September 15, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/mastering-data-visualization-impactful-insights/",
  },
  {
    title: "Best Practices for Data Integration Process",
    date: "September 10, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/best-practices-for-data-integration-process/",
  },
  {
    title: "Salesforce Data Cloud for the CMO",
    date: "September 05, 2024",
    category: "Data Cloud",
    type: "articles",
    href: "/data-cloud/articles/salesforce-data-cloud-cmo/",
  },
  {
    title: "Choose Wisely: Lead Management Software Guide",
    date: "August 28, 2024",
    category: "Sales Data",
    type: "articles",
    href: "/sales-data/articles/choose-wisely-lead-management-software-guide/",
  },
  {
    title: "The Ultimate Guide to Data Integration Providers",
    date: "August 22, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/the-ultimate-guide-to-data-integration-providers/",
  },
  {
    title: "Design Inspiration: Data Visualization Examples",
    date: "August 15, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/design-inspiration-data-visualization-examples/",
  },
  {
    title: "Simplify Processes with Data Integration Solutions",
    date: "August 10, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/simplify-processes-with-data-integration-solutions/",
  },
  {
    title: "The CEO's Dilemma",
    date: "August 05, 2024",
    category: "Advisory Insights",
    type: "articles",
    href: "/advisory-insights/articles/the-ceos-dilemma/",
  },
  {
    title: "Mastering Data Analytics Strategy: Roadmap for Success",
    date: "July 28, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/mastering-data-analytics-strategy-roadmap-for-success/",
  },
  {
    title: "Mastering Types of Data Analysis: A Comprehensive Guide",
    date: "July 22, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/mastering-types-of-data-analysis-a-comprehensive-guide/",
  },
  {
    title: "Uncovering Customer Experience Tools and Techniques",
    date: "July 15, 2024",
    category: "Customer Service Data",
    type: "articles",
    href: "/customer-service-data/articles/uncovering-customer-experience-tools-and-techniques/",
  },
  {
    title: "Beginner's Guide to Data Analysis Terms",
    date: "July 10, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/beginners-guide-to-data-analysis-terms/",
  },
  {
    title: "Data Protection Principles and Practices",
    date: "July 05, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/data-protection-principles-and-practices/",
  },
  {
    title: "Beginner's Guide: Sample Data Sets",
    date: "June 28, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/beginners-guide-samples-data-sets/",
  },
  {
    title: "Data Lake vs Data Warehouse: Choosing the Right Solution",
    date: "June 22, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/data-lake-vs-data-warehouse-choosing-the-right-solution/",
  },
  {
    title: "Comprehensive Guide to Data Warehouse Basics",
    date: "June 15, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/comprehensive-guide-to-data-warehouse-basics/",
  },
  {
    title: "Mastering Data Lakes: A Comprehensive Guide",
    date: "June 10, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/mastering-data-lakes-a-comprehensive-guide/",
  },
  {
    title: "Salesforce Data Cloud Identity Resolution",
    date: "June 05, 2024",
    category: "Data Cloud",
    type: "articles",
    href: "/data-cloud/articles/salesforce-data-cloud-identity-resolution/",
  },
  {
    title: "Customer Perspectives and Lenses",
    date: "May 28, 2024",
    category: "Data Cloud",
    type: "articles",
    href: "/data-cloud/articles/customer-perspectives-and-lenses/",
  },
  {
    title: "Data Cloud: The Transit Hub for Data",
    date: "May 22, 2024",
    category: "Data Cloud",
    type: "articles",
    href: "/data-cloud/articles/data-cloud-the-transit-hub-for-data/",
  },
  {
    title: "Leadership Alignment: Salesforce Data Cloud",
    date: "May 15, 2024",
    category: "Data Cloud",
    type: "articles",
    href: "/data-cloud/articles/leadership-alignment-salesforce-data-cloud/",
  },
  {
    title: "Salesforce Dreamforce 2024 Survival Guide",
    date: "May 10, 2024",
    category: "Miscellaneous",
    type: "articles",
    href: "/misc/articles/salesforce-dreamforce-2024-survival-guide/",
  },
  {
    title: "Business Intelligence Trends: The Top Insights",
    date: "May 05, 2024",
    category: "Business Intelligence Consulting",
    type: "articles",
    href: "/business-intelligence-consulting/articles/business-intelligence-trends-the-top-insights/",
  },
  {
    title: "Top Data Governance Tools for Salesforce: Must-Have List",
    date: "April 28, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/top-data-governance-tools-for-salesforce-must-have-list/",
  },
  {
    title: "Mastering Data Management Policy: Essential Guide",
    date: "April 22, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/mastering-data-management-policy-essential-guide/",
  },
  {
    title: "Big Data and Business Intelligence: Unveiling the Impact",
    date: "April 15, 2024",
    category: "Business Intelligence Consulting",
    type: "articles",
    href: "/business-intelligence-consulting/articles/big-data-and-business-intelligence-unveiling-the-impact/",
  },
  {
    title: "How to Use a Tech Audit to Maximize ROI",
    date: "April 10, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/how-to-use-a-tech-audit-to-maximize-roi/",
  },
  {
    title: "Using Performance Benchmarks for Business Intelligence Strategies",
    date: "April 05, 2024",
    category: "Business Intelligence Consulting",
    type: "articles",
    href: "/business-intelligence-consulting/articles/using-performance-benchmarks-for-business-intelligence-strategies/",
  },
  {
    title: "Complete Guide: US Data Protection Laws",
    date: "March 28, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/complete-guide-us-data-protection-laws/",
  },
  {
    title: "Tableau vs Power BI: Comprehensive Comparison",
    date: "March 22, 2024",
    category: "Tableau Consulting",
    type: "articles",
    href: "/tableau-consulting/articles/tableau-versus-power-bi-comprehensive-comparison/",
  },
  {
    title: "Ultimate Guide for Success with BI Solutions",
    date: "March 15, 2024",
    category: "Business Intelligence Consulting",
    type: "articles",
    href: "/business-intelligence-consulting/articles/ultimate-guide-for-success-with-bi-solutions/",
  },
  {
    title: "Reliable Tableau Support Services for Your Business",
    date: "March 10, 2024",
    category: "Tableau Consulting",
    type: "articles",
    href: "/tableau-consulting/articles/reliable-tableau-support-services-for-your-business/",
  },
  {
    title: "Mastering Data Analysis Techniques with Tableau: Expert Tips",
    date: "March 05, 2024",
    category: "Tableau Consulting",
    type: "articles",
    href: "/tableau-consulting/articles/mastering-data-analysis-techniques-with-tableau-expert-tips/",
  },
  {
    title: "Mastering ETL Processes for Tableau Data Visualization",
    date: "February 28, 2024",
    category: "Tableau Consulting",
    type: "articles",
    href: "/tableau-consulting/articles/mastering-etl-processes-for-tableau-data-visualization/",
  },
  {
    title: "Business Analytics vs Business Intelligence: Key Differences",
    date: "February 22, 2024",
    category: "Business Intelligence",
    type: "articles",
    href: "/business-intelligence/articles/business-analytics-vs-business-intelligence-key-differences/",
  },
  {
    title: "Tableau Dashboard Design Potential",
    date: "February 15, 2024",
    category: "Tableau Consulting",
    type: "articles",
    href: "/tableau-consulting/articles/tableau-dashboard-design-potential/",
  },
  {
    title: "Elevate Your Company: Tableau Performance Optimization",
    date: "February 10, 2024",
    category: "Tableau Consulting",
    type: "articles",
    href: "/tableau-consulting/articles/elevate-your-company-tableau-performance-optimization/",
  },
  {
    title: "Salesforce RLM: Revenue Management Superhero",
    date: "February 05, 2024",
    category: "Revenue Operations",
    type: "articles",
    href: "/revenue-operations/articles/salesforce-rlm-revenue-management-superhero/",
  },
  {
    title: "Tableau Implementation and Onboarding",
    date: "January 28, 2024",
    category: "Tableau Consulting",
    type: "articles",
    href: "/tableau-consulting/articles/tableau-implementation-and-onboarding/",
  },
  {
    title: "7 Essential Data Governance Best Practices for Salesforce Users",
    date: "January 22, 2024",
    category: "Data",
    type: "articles",
    href: "/data/articles/7-essential-data-governance-best-practices-for-salesforce-users/",
  },
];

// ─── Combined & exported ────────────────────────────────────────────

export const resources: Resource[] = [
  ...caseStudies,
  ...articles,
  ...podcasts,
  ...press,
];

/** Helper: find a resource by its href path */
export function findResourceByHref(href: string): Resource | undefined {
  const normalized = href.endsWith("/") ? href : `${href}/`;
  return resources.find((r) => r.href === normalized);
}

/** Helper: get all resources of a given type */
export function getResourcesByType(type: Resource["type"]): Resource[] {
  return resources.filter((r) => r.type === type);
}
