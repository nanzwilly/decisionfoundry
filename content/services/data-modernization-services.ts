import type { ServicePageData } from "@/components/templates/ServicePageTemplate";

export const data: ServicePageData = {
  metadata: {
    title: "Data Modernization Services - Decision Foundry",
    description:
      "Our Data Modernization Services migrate and upgrade legacy systems into cloud-native, future-ready platforms that power real-time analytics, personalization and AI-driven growth.",
  },
  hero: {
    headline: "Data Modernization Services",
    subtitle: "Future-Ready Data Platforms",
    description:
      "Our Data Modernization Services migrate and upgrade legacy systems into cloud-native, future-ready platforms that power real-time analytics, personalization and AI-driven growth.",
    image: "/images/hero/pages/data-modernization.jpg",
  },
  deliverables: {
    sectionTitle: "What We Deliver",
    cards: [
      {
        icon: "/images/services/data-modernization/legacy.svg",
        title: "Legacy Platform Assessment",
        description:
          "Identify risks, inefficiencies and modernization opportunities.",
      },
      {
        icon: "/images/services/data-modernization/migrating.svg",
        title: "Cloud Migration",
        description:
          "Move to scalable platforms like Snowflake, BigQuery, Databricks or Redshift.",
      },
      {
        icon: "/images/services/data-modernization/lakehouse.svg",
        title: "Data Lakehouse Design",
        description:
          "Enable unified access to structured and unstructured data.",
      },
      {
        icon: "/images/services/data-modernization/cost-opt.svg",
        title: "Performance & Cost Optimization",
        description:
          "Tune storage, compute and queries for efficiency.",
      },
      {
        title: "Change Management & Training",
        description:
          "Ensure teams adopt modernized platforms effectively.",
      },
    ],
  },
  stakeholders: {
    sectionTitle: "Why It Matters",
    items: [
      {
        role: "Data Analytics Leaders",
        benefits: [
          "Enable AI/ML capabilities with cloud-scale infrastructure",
          "Reduce technical debt and accelerate delivery",
        ],
      },
      {
        role: "Marketing Leaders",
        benefits: [
          "Gain agility with real-time customer insights",
          "Leverage scalable systems for omnichannel personalization",
        ],
      },
      {
        role: "Sales Leaders",
        benefits: [
          "Improve visibility into revenue drivers with modernized reporting",
          "Support faster, more accurate forecasting",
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
