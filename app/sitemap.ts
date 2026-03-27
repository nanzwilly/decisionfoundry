import type { MetadataRoute } from "next";

const BASE_URL = "https://www.decisionfoundry.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    // Homepage
    "/",
    // Data Foundation Services
    "/campaign-taxonomy/",
    "/tag-implementation-services/",
    "/data-architecture/",
    "/data-security-and-governance/",
    "/dashboard-migration/",
    "/tech-stack-consulting-services/",
    // Data Unification Services
    "/data-pipeline-services/",
    "/data-engineering-services/",
    "/data-modernization-services/",
    "/mlops-llmops-services/",
    // Data Activation Services
    "/data-visualization-services/",
    "/agentic-ai-services/",
    "/customer-analytics-services/",
    "/marketing-measurement-analytics-services/",
    "/industry-intelligence-services/",
    // Salesforce Services
    "/salesforce/",
    "/sales-cloud-services/",
    "/marketing-cloud-services/",
    "/data-cloud-services/",
    "/agentforce-services/",
    // Technology Services
    "/tableau/",
    "/power-bi/",
    "/databricks/",
    "/marketing-cloud-intelligence/",
    // AI Agents
    "/marketing-insights/",
    "/camptag/",
    "/mix-iq/",
    "/google-analytics-mcp-data-bot/",
    // Industries
    "/media-agency/",
    "/education-industry/",
    "/healthcare-industry/",
    "/retail-industry/",
    // Company
    "/about-us/",
    "/contact/",
    "/careers/",
    "/book-a-consultation/",
    // Resources
    "/resources/",
    // Legal
    "/cookie-policy/",
    "/privacy-policy/",
    "/terms-of-service/",
  ];

  return pages.map((page) => ({
    url: `${BASE_URL}${page}`,
    lastModified: new Date(),
    changeFrequency: page === "/" ? "weekly" : "monthly",
    priority: page === "/" ? 1 : page.includes("salesforce") ? 0.9 : 0.8,
  }));
}
