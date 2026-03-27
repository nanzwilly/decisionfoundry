export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export const footerColumns: FooterColumn[] = [
  {
    title: "Data Foundation",
    links: [
      { label: "Campaign Taxonomy", href: "/campaign-taxonomy/" },
      { label: "Tag Implementation", href: "/tag-implementation-services/" },
      { label: "Data Architecture", href: "/data-architecture/" },
      { label: "Data Security", href: "/data-security-and-governance/" },
      { label: "Dashboard Migration", href: "/dashboard-migration/" },
      { label: "Tech Stack Consulting", href: "/tech-stack-consulting-services/" },
    ],
  },
  {
    title: "Data Unification",
    links: [
      { label: "Data Pipeline", href: "/data-pipeline-services/" },
      { label: "Data Engineering", href: "/data-engineering-services/" },
      { label: "Data Modernization", href: "/data-modernization-services/" },
      { label: "MLOps & LLMOps", href: "/mlops-llmops-services/" },
    ],
  },
  {
    title: "Data Activation",
    links: [
      { label: "Data Visualization", href: "/data-visualization-services/" },
      { label: "Agentic AI", href: "/agentic-ai-services/" },
      { label: "Customer Analytics", href: "/customer-analytics-services/" },
      { label: "Marketing Measurement", href: "/marketing-measurement-analytics-services/" },
      { label: "Industry Intelligence", href: "/industry-intelligence-services/" },
    ],
  },
  {
    title: "Salesforce",
    links: [
      { label: "Salesforce Overview", href: "/salesforce/" },
      { label: "Sales Cloud", href: "/sales-cloud-services/" },
      { label: "Marketing Cloud", href: "/marketing-cloud-services/" },
      { label: "Data Cloud", href: "/data-cloud-services/" },
      { label: "Agentforce", href: "/agentforce-services/" },
    ],
  },
  {
    title: "Technology",
    links: [
      { label: "Tableau", href: "/tableau/" },
      { label: "Power BI", href: "/power-bi/" },
      { label: "Databricks", href: "/databricks/" },
      { label: "Marketing Cloud Intelligence", href: "/marketing-cloud-intelligence/" },
    ],
  },
  {
    title: "AI Agents",
    links: [
      { label: "MemoSight 2.0", href: "/marketing-insights/" },
      { label: "CampTag", href: "/camptag/" },
      { label: "MIX-IQ", href: "/mix-iq/" },
      { label: "GA MCP Data Bot", href: "/google-analytics-mcp-data-bot/" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Media Agency", href: "/media-agency/" },
      { label: "Higher Education", href: "/education-industry/" },
      { label: "Healthcare & Pharma", href: "/healthcare-industry/" },
      { label: "Retail & Ecommerce", href: "/retail-industry/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about-us/" },
      { label: "Careers", href: "/careers/" },
      { label: "Contact", href: "/contact/" },
      { label: "Security", href: "https://compliance.decisionfoundry.com", external: true },
      { label: "Resources", href: "/resources/" },
    ],
  },
];

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/decisionfoundry/", icon: "linkedin" },
  { label: "Twitter", href: "https://twitter.com/decisionfoundry", icon: "twitter" },
  { label: "YouTube", href: "https://www.youtube.com/@decisionfoundry", icon: "youtube" },
  { label: "Facebook", href: "https://www.facebook.com/decisionfoundry/", icon: "facebook" },
];

export const legalLinks = [
  { label: "Cookie Policy", href: "/cookie-policy/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms of Service", href: "/terms-of-service/" },
];

export const companyInfo = {
  phone: "+1 646 396 0346",
  email: "sales@decisionfoundry.com",
  description:
    "Decision Foundry is a global Salesforce Crest Partner and Premier Delivery Partner. We deliver comprehensive data and AI solutions — from data engineering and activation to Salesforce implementation — helping organizations turn their data into decisions.",
};
