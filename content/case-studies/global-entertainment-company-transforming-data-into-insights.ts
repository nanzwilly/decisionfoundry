export const data = {
  title: "Global Entertainment Company: Transforming Data into Insights",
  industry: "Media & Entertainment",
  companySize: "Enterprise",
  platforms: ["Azure Data Factory", "Azure Functions", "Power BI", "Netsuite", "Azure Cloud", "SharePoint"],
  valueLevers: ["Data Integration", "Revenue Analysis", "Data Warehouse", "Strategic Insights"],
  challenge: [
    "A Los Angeles-based multiplatform media company specializing in distribution, development, and production of content across physical media (DVD, Blu-ray) and digital streaming via a proprietary FAST service faced a fragmented data landscape.",
    "Data was scattered across multiple platforms including Netsuite, Azure Cloud, and SharePoint, requiring complex transformations with sluggish query performance that made consolidated reporting nearly impossible.",
    "The primary objective was integrating diverse data sources to support daily reporting for revenue analysis and sales performance tracking across distribution channels: AVOD, TVOD, SVOD, FAST, and Licensing."
  ],
  solution: [
    {
      heading: "Comprehensive Infrastructure Assessment",
      content: "Conducted a thorough evaluation of the existing data infrastructure to identify bottlenecks, gaps, and optimization opportunities across all platforms."
    },
    {
      heading: "Centralized Data Warehouse",
      content: "Built a centralized data warehouse using Azure Data Factory, consolidating data from Netsuite, Azure Cloud, and SharePoint into a single source of truth."
    },
    {
      heading: "Medallion Architecture",
      content: "Implemented medallion architecture for streamlined data processing, with daily data refresh mechanisms and accuracy cross-checks to ensure reporting reliability at gigabyte scale."
    },
    {
      heading: "Optimized Power BI Dashboards",
      content: "Delivered optimized Power BI dashboards for revenue analysis across all distribution channels — AVOD, TVOD, SVOD, FAST, and Licensing — with data table and process optimization for maximum query performance."
    }
  ],
  results: [
    "Enhanced reporting reliability, completely eliminating the need for manual Excel transformations",
    "Centralized database access enabling self-service ad-hoc analytics across the organization",
    "Holistic business overview supporting strategic insights across all five distribution channels",
    "Foundation laid for automating additional analytics and incorporating new data sources"
  ],
  metrics: [
    { value: "5+", label: "Data Sources Unified" },
    { value: "5", label: "Distribution Channels" },
    { value: "Daily", label: "Data Refresh Cycle" },
    { value: "100%", label: "Automated Reporting" }
  ],
  testimonial: {
    quote: "Great feedback; eager to include additional sources and suggested ideas where we can get more from the data we had. We are interested in automating ad-hoc analytics and keen to see more reports.",
    author: "Client Stakeholder"
  },
  keyTakeaways: [
    "Centralizing scattered data sources into a unified warehouse eliminates manual transformation overhead and reduces errors",
    "Medallion architecture streamlines processing for entertainment industry data volumes at scale",
    "Real-time distribution channel analytics across AVOD, TVOD, SVOD, FAST, and Licensing drive smarter content decisions",
    "Daily refresh cycles with accuracy cross-checks build stakeholder trust and encourage expanded analytics adoption"
  ]
};
