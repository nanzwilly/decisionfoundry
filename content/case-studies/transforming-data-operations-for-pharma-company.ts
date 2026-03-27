export const data = {
  title: "Transforming Data Operations for a Pharma Company",
  industry: "Health Supplement Manufacturing",
  companySize: "Mid-market",
  platforms: ["Snowflake", "Azure Data Factory", "Azure Functions", "Power BI"],
  valueLevers: ["Data Centralization", "Reporting Reliability", "Scalability"],
  challenge: [
    "The client grappled with inconsistent reporting, a lack of a centralized data warehouse, and sluggish query performance.",
    "Their data was scattered across multiple platforms including Netsuite, Amazon Seller Central, Keepa, Recharge, and Shopify.",
    "This fragmentation led to incorrect data and challenges with ad-hoc reporting. The primary objective was to integrate data from these diverse sources to support daily reporting needs and ad-hoc analyses, as well as to incorporate additional data sources for business growth."
  ],
  solution: [
    {
      heading: "Assessment and Planning",
      content: "Conducted a comprehensive evaluation of existing data infrastructure, selecting Snowflake, Azure Data Factory, Azure Functions, and Power BI as the optimal technology stack."
    },
    {
      heading: "Centralized Data Warehouse",
      content: "Built a centralized data warehouse using Snowflake, unifying data from Netsuite, Amazon Seller Central, Keepa, Recharge, and Shopify into a single source of truth."
    },
    {
      heading: "Automated Data Pipeline",
      content: "Implemented daily refresh and seven-day data pull mechanism. Leveraged medallion architecture for streamlined data processing and optimized data tables for gigabyte-scale data handling."
    },
    {
      heading: "Phased Implementation",
      content: "Followed a phased approach to minimize operational disruption while delivering incremental value throughout the engagement."
    }
  ],
  results: [
    "Enhanced reporting reliability, eliminating Excel-dependent workflows",
    "Centralized database access enabling ad-hoc analytics and faster decision-making",
    "Holistic business overview supporting strategic insights and growth opportunities",
    "Client interest in automating ad-hoc analytics and exploring additional data sources"
  ],
  metrics: [],
  testimonial: {
    quote: "Great feedback; eager to include additional sources and suggested ideas where we can get more from the data we had. We are interested in automating ad-hoc analytics and keen to see more reports.",
    author: "Client Stakeholder"
  },
  keyTakeaways: [
    "Data centralization across platforms eliminates inconsistencies",
    "Snowflake and Azure provide a scalable analytics foundation",
    "Phased implementation minimizes business disruption"
  ]
};
