export const data = {
  title: "Standardizing, Optimizing and Automating Reports — Turnkey Reports",
  industry: "Digital Marketing Agency",
  companySize: "Mid-market",
  platforms: ["Tableau", "Tableau Server", "DBT"],
  valueLevers: ["Report Standardization", "Turnaround Time", "Scalability", "Row-Level Security"],
  challenge: [
    "A performance-driven digital marketing agency offering SEM, SEO, Shopping & Feed Management, Performance Display, Paid Social, CRO, and Insights & Analytics services needed to scale its client reporting capabilities.",
    "The agency was manually creating cross-channel analytical dashboards for each customer showing campaign performance across Paid Search, Social, and Marketplaces — a process that was time-consuming, error-prone, and couldn't keep up with client growth.",
    "Key pain points included lack of standardized reporting offerings, slow turnaround times for report delivery, and the inability to templatize and automate the dashboard creation process."
  ],
  solution: [
    {
      heading: "Data Architecture Consolidation",
      content: "Instead of creating separate databases per customer, consolidated transformed data for multiple customers into a single repository with customer identifiers using DBT transformation models."
    },
    {
      heading: "Row-Level Security with Tableau",
      content: "Leveraged Tableau's User Filter functionality to display only customer-specific data based on matching client names with Tableau Server user groups, eliminating the need for redundant dashboard creation."
    },
    {
      heading: "Three-View Dashboard Structure",
      content: "Segmented reporting into three clear views: a KPI overview with key metrics and trends, a performance breakdown by channel and platform, and a pacing summary comparing actuals to targets."
    },
    {
      heading: "User Experience & Export",
      content: "Built intuitive navigation between views with interactive filters and controls, brand-consistent design elements, and Excel/CSV and PDF export options for maximum client flexibility."
    }
  ],
  results: [
    "35% reduction in turnaround time for report delivery to clients",
    "20+ hours saved per customer deliverable through templated automation",
    "Near-zero error rate achieved in the dashboard setup process",
    "Transformed the reporting offering into a scalable 'TurnKey' product enabling upsell opportunities"
  ],
  metrics: [
    { value: "35%", label: "Faster Turnaround" },
    { value: "20+", label: "Hours Saved Per Client" },
    { value: "~0%", label: "Error Rate" },
    { value: "3", label: "Standardized Views" }
  ],
  testimonial: undefined,
  keyTakeaways: [
    "Data consolidation with customer identifiers enables scalable multi-tenant reporting without duplicating infrastructure",
    "Tableau's user filtering provides secure row-level access without creating separate dashboards for each client",
    "Thoughtful dashboard segmentation into KPI overview, channel breakdown, and pacing creates coherent data narratives",
    "Templated reporting approaches significantly reduce costs and timelines while creating new revenue opportunities"
  ]
};
