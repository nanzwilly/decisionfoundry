export const data = {
  title: "Power BI Model for Complete Pipeline Visibility",
  industry: "Legal Research & Analytics",
  companySize: "Enterprise",
  platforms: ["Power BI", "Snowflake"],
  valueLevers: ["Pipeline Visibility", "Performance Optimization", "Data Integration"],
  challenge: [
    "The existing Market Link data model lacked integration connecting Leads, Opportunities, Opportunity Products, and associated Contact and Employee information.",
    "This fragmented structure prevented complete pipeline analysis, evaluation of sales touches, and consistent connection of lead and opportunity lifecycles.",
    "Query execution was slow, taking 10–15 minutes, hindering day-to-day reporting and decision-making."
  ],
  solution: [
    {
      heading: "Custom Lead–Opportunity Data Model",
      content: "Built a customized Lead–Opportunity Data Model in Power BI with performance optimization reducing query execution from 10–15 minutes to approximately 5 minutes."
    },
    {
      heading: "Medallion Architecture",
      content: "Leveraged medallion architecture to streamline data processing. Consolidated Fact Lead, Fact Opportunity, and Fact Opportunity Product into a unified structure."
    },
    {
      heading: "Resolved Data Conflicts",
      content: "Maintained separate Contact and Employee tables for Leads versus Opportunities, resolving identifier conflicts. Created complete lead-opportunity mapping incorporating all leads and opportunities, eliminating data gaps."
    },
    {
      heading: "Daily Data Refresh",
      content: "Implemented daily data refresh with accuracy cross-checks, ensuring reliable and up-to-date reporting across the organization."
    }
  ],
  results: [
    "Enhanced reporting reliability eliminating Excel-dependent transformations",
    "Centralized database access facilitating ad-hoc analytics and faster decision-making",
    "Holistic business overview supporting strategic insights",
    "Client interest in automating ad-hoc analytics and exploring additional data sources"
  ],
  metrics: [
    { value: "67%", label: "reduction in query execution time" },
    { value: "5 min", label: "query execution (down from 10–15 min)" }
  ],
  testimonial: {
    quote: "Excellent work! The dashboard provides comprehensive visibility into all leads and greatly supports planning for campaigns and overall marketing strategy. We're delighted with the detail.",
    author: "Client Stakeholder"
  },
  keyTakeaways: [
    "Custom Power BI models resolve structural data limitations",
    "Consolidating fact tables improves query performance dramatically",
    "Enhanced pipeline visibility drives better strategic decisions"
  ]
};
