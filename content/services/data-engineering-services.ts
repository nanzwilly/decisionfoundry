import type { ServicePageData } from "@/components/templates/ServicePageTemplate";

export const data: ServicePageData = {
  metadata: {
    title: "Data Engineering Services - Decision Foundry",
    description:
      "Our Data Engineering Services design and implement robust data ecosystems that unify sources, standardize models and enable governed, analytics-ready datasets across the enterprise.",
  },
  hero: {
    headline: "Data Engineering Services",
    subtitle: "Scalable, Governed Data Ecosystems",
    description:
      "Our Data Engineering Services design and implement robust data ecosystems that unify sources, standardize models and enable governed, analytics-ready datasets across the enterprise.",
    image: "/images/hero/pages/data-engineering.jpg",
  },
  deliverables: {
    sectionTitle: "What We Deliver",
    cards: [
      {
        icon: "/images/services/data-engineering/cloud-native.svg",
        title: "Cloud-Native Data Platforms",
        description:
          "Engineering solutions on Snowflake, Databricks, Redshift, BigQuery or Azure.",
      },
      {
        icon: "/images/services/data-engineering/reusable-models.svg",
        title: "Reusable Data Models",
        description:
          "Standardized layers for consistent KPIs and faster reporting.",
      },
      {
        icon: "/images/services/data-engineering/optimized-storage.svg",
        title: "Optimized Storage & Querying",
        description:
          "Design data lakes and warehouses for performance and cost-efficiency.",
      },
      {
        icon: "/images/services/data-engineering/etl-dev.svg",
        title: "ETL/ELT Development",
        description:
          "Build scalable data pipelines with dbt, Airflow and modern orchestration tools.",
      },
      {
        icon: "/images/services/data-engineering/automation-devops.svg",
        title: "Automation & DevOps",
        description:
          "CI/CD and Infrastructure-as-Code for scalable, reliable deployments.",
      },
    ],
  },
  stakeholders: {
    sectionTitle: "Why It Matters",
    items: [
      {
        role: "Data Analytics Leaders",
        benefits: [
          "Accelerate analytics delivery with engineered, governed datasets",
          "Reduce time spent on data prep and reconciliation",
        ],
      },
      {
        role: "Marketing Leaders",
        benefits: [
          "Unify omnichannel data into one trusted analytics layer",
          "Enable faster ROI and performance insights",
        ],
      },
      {
        role: "Sales Leaders",
        benefits: [
          "Link marketing activity with pipeline and revenue in structured datasets",
          "Improve forecasting with standardized, trusted inputs",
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
