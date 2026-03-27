import type { ServicePageData } from "@/components/templates/ServicePageTemplate";

export const data: ServicePageData = {
  metadata: {
    title: "Data Pipeline Services - Decision Foundry",
    description:
      "Our Data Pipeline Services deliver automated, scalable and reliable data flows that unify sources across marketing, sales, and customer platforms into analytics-ready datasets.",
  },
  hero: {
    headline: "Data Pipeline Services",
    subtitle: "Reliable, Scalable Data Flows",
    description:
      "Slow, unreliable data flows can bring analytics to a halt. Our Data Pipeline Services ensure your data moves seamlessly across every platform \u2014 marketing, sales, CRM, and customer systems \u2014 so insights are always current, accurate, and actionable.",
    image: "/images/hero/pages/data-pipeline.jpg",
  },
  deliverables: {
    sectionTitle: "What We Deliver",
    cards: [
      {
        icon: "/images/services/data-pipeline/ingestion.svg",
        title: "Automated Data Ingestion",
        description:
          "Connect and extract data from CRM, marketing, sales and cloud applications.",
      },
      {
        icon: "/images/services/data-pipeline/transformation.svg",
        title: "Data Transformation & Cleansing",
        description:
          "Apply ETL/ELT processes for consistency and accuracy.",
      },
      {
        icon: "/images/services/data-pipeline/realtime-batch.svg",
        title: "Real-time & Batch Pipelines",
        description:
          "Architect pipelines that meet your latency, performance and volume needs.",
      },
      {
        icon: "/images/services/data-pipeline/monitoring.svg",
        title: "Monitoring & Error Handling",
        description:
          "Proactive alerts and recovery mechanisms to ensure uptime.",
      },
      {
        icon: "/images/services/data-pipeline/orchestration.svg",
        title: "Scalable Orchestration",
        description:
          "Build workflows on Airflow, dbt, or cloud-native services.",
      },
    ],
  },
  stakeholders: {
    sectionTitle: "Why It Matters",
    items: [
      {
        role: "Data Analytics Leaders",
        benefits: [
          "Accelerate time-to-insights with automated, validated pipelines",
          "Eliminate manual data prep, enabling faster dashboard and model delivery",
        ],
      },
      {
        role: "Marketing Leaders",
        benefits: [
          "Gain timely, unified campaign data across all platforms",
          "Trust that performance metrics are accurate and comparable",
        ],
      },
      {
        role: "Sales Leaders",
        benefits: [
          "Access accurate pipeline attribution data without reconciliation delays",
          "Strengthen forecasting with reliable, up-to-date datasets",
        ],
      },
    ],
  },
  articles: [
    {
      title: "Understanding Marketing KPIs \u2013 An Extensive Compilation",
      category: "Article",
      href: "/resources/",
    },
    {
      title: "Harness the Power of AI Data Visualization Tools for Success",
      category: "Article",
      href: "/resources/",
    },
    {
      title: "Data Visualization Examples: Inspiring Design Showcase",
      category: "Article",
      href: "/resources/",
    },
  ],
};
