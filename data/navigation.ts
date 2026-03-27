export interface NavSubItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavFeatured {
  title: string;
  description?: string;
  href: string;
  thumbnail?: string;
}

export interface NavGroup {
  groupLabel: string;
  href?: string;
  items: NavSubItem[];
}

export interface NavItem {
  label: string;
  href?: string;
  children?: NavGroup[];
  simpleChildren?: NavSubItem[];
  featured?: NavFeatured[];
  featuredCta?: { label: string; href: string };
}

export const navigation: NavItem[] = [
  {
    label: "Services",
    children: [
      {
        groupLabel: "Data Foundation",
        href: "/data-foundations/",
        items: [
          { label: "Campaign Taxonomy", href: "/campaign-taxonomy/", description: "Standardize and govern your marketing data" },
          { label: "Tag Implementation", href: "/tag-implementation-services/", description: "Capture the right data, every time" },
          { label: "Data Architecture", href: "/data-architecture/", description: "Build the foundation for smarter analytics" },
          { label: "Data Security & Governance", href: "/data-security-and-governance/", description: "Trust begins with secure, governed data" },
          { label: "Dashboard Migration", href: "/dashboard-migration/", description: "Seamlessly migrate your data and dashboards" },
          { label: "Tech Stack Consulting", href: "/tech-stack-consulting-services/", description: "Simplify your MarTech ecosystem" },
        ],
      },
      {
        groupLabel: "Data Unification",
        href: "/data-unification/",
        items: [
          { label: "Data Pipeline", href: "/data-pipeline-services/", description: "Reliable, scalable data flows" },
          { label: "Data Engineering", href: "/data-engineering-services/", description: "Scalable, governed data ecosystems" },
          { label: "Data Modernization", href: "/data-modernization-services/", description: "Legacy to cloud transformation" },
          { label: "MLOps & LLMOps", href: "/mlops-llmops-services/", description: "Operationalize AI with confidence" },
        ],
      },
      {
        groupLabel: "Data Activation",
        href: "/data-activation/",
        items: [
          { label: "Data Visualization", href: "/data-visualization-services/", description: "See through the data, decide faster" },
          { label: "Agentic AI", href: "/agentic-ai-services/", description: "AI that analyzes, advises and acts" },
          { label: "Customer Analytics", href: "/customer-analytics-services/", description: "Understand your customers deeply" },
          { label: "Marketing Measurement", href: "/marketing-measurement-analytics-services/", description: "Know what works, optimize what matters" },
          { label: "Industry Intelligence", href: "/industry-intelligence-services/", description: "Turn market signals into advantage" },
        ],
      },
      {
        groupLabel: "Salesforce Services",
        href: "/salesforce/",
        items: [
          { label: "Salesforce Overview", href: "/salesforce/", description: "Your Salesforce transformation partner" },
          { label: "Sales Cloud", href: "/sales-cloud-services/", description: "Turn opportunity into outcome" },
          { label: "Marketing Cloud", href: "/marketing-cloud-services/", description: "Engage customers across every channel" },
          { label: "Data Cloud", href: "/data-cloud-services/", description: "Unify customer identity & intelligence" },
          { label: "Agentforce", href: "/agentforce-services/", description: "AI agents that automate action" },
        ],
      },
      {
        groupLabel: "Technology Services",
        items: [
          { label: "Tableau", href: "/tableau/", description: "12+ years of Tableau expertise" },
          { label: "Power BI", href: "/power-bi/", description: "10+ years of Power BI excellence" },
          { label: "Databricks", href: "/databricks/", description: "Premier Databricks partner" },
          { label: "Marketing Cloud Intelligence", href: "/marketing-cloud-intelligence/", description: "Turn marketing data into action" },
        ],
      },
    ],
  },
  {
    label: "AI Agents",
    simpleChildren: [
      { label: "MemoSight 2.0", href: "/marketing-insights/", description: "AI-powered marketing intelligence" },
      { label: "CampTag", href: "/camptag/", description: "Campaign data organization" },
      { label: "MIX-IQ", href: "/mix-iq/", description: "Marketing mix optimization" },
      { label: "GA MCP Data Bot", href: "/google-analytics-mcp-data-bot/", description: "Google Analytics AI insights" },
    ],
    featured: [
      { title: "A Guide to Agentic Marketing Analytics", description: "Learn how AI agents are reshaping marketing intelligence and campaign optimization.", href: "/marketing-intelligence/articles/agentic-marketing-analytics/", thumbnail: "/images/hero/agentic-marketing.png" },
      { title: "Decision Foundry's MemoSight GA Agent", description: "The new era of analytics — conversational AI for your marketing data.", href: "/marketing-insights/", thumbnail: "/images/articles/nba-franchise.jpg" },
    ],
    featuredCta: { label: "Explore all resources", href: "/resources/" },
  },
  {
    label: "Industries",
    simpleChildren: [
      { label: "Media Agency", href: "/media-agency/", description: "Smarter campaigns, sharper insights" },
      { label: "Higher Education", href: "/education-industry/", description: "Unify student data for growth" },
      { label: "Healthcare & Pharma", href: "/healthcare-industry/", description: "Compliant healthcare marketing" },
      { label: "Retail & Ecommerce", href: "/retail-industry/", description: "Data-driven retail" },
    ],
    featured: [
      { title: "Healthcare Data Transformation", description: "Unified insights powering smarter patient experiences across platforms.", href: "/tableau-consulting/customer-success-story/a-multi-platform-healthcare-case-study/", thumbnail: "/images/articles/case-study-hope.png" },
      { title: "MCI-Driven Reporting Revolutionizes Media Performance", description: "How a media investment company streamlined cross-channel reporting.", href: "/datorama/customer-success-story/media-investment-company-streamlines-reporting/", thumbnail: "/images/articles/mci-reporting.png" },
    ],
    featuredCta: { label: "Explore all resources", href: "/resources/" },
  },
  {
    label: "Resources",
    simpleChildren: [
      { label: "All Resources", href: "/resources/" },
      { label: "Case Studies", href: "/resources/?caseStudies" },
      { label: "Articles", href: "/resources/?articles" },
      { label: "Webinars", href: "/resources/?webinars" },
      { label: "Podcasts", href: "/resources/?podcast" },
    ],
    featured: [
      { title: "NBA Franchise Elevates Global Fan Engagement", description: "Personalized marketing connecting fans across the world.", href: "/powerbi/customer-success-story/global-entertainment-company-transforming-data-into-insights/", thumbnail: "/images/articles/nba-franchise.jpg" },
      { title: "A Multi-Platform Healthcare Case Study", description: "Unified insights powering smarter patient experiences.", href: "/tableau-consulting/customer-success-story/a-multi-platform-healthcare-case-study/", thumbnail: "/images/articles/case-study-hope.png" },
    ],
    featuredCta: { label: "Explore all resources", href: "/resources/" },
  },
  {
    label: "Company",
    simpleChildren: [
      { label: "About Us", href: "/about-us/" },
      { label: "Careers", href: "/careers/" },
      { label: "Security", href: "https://compliance.decisionfoundry.com" },
      { label: "Contact", href: "/contact/" },
    ],
    featured: [
      { title: "12 Tips for Designing Data Experiences", description: "Empower growth through smarter data decisions.", href: "/resources/?articles", thumbnail: "/images/articles/ai-data-visualization.png" },
    ],
    featuredCta: { label: "Start reading", href: "/resources/?articles" },
  },
];
