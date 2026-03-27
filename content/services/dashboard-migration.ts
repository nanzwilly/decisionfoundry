import type { ServicePageData } from "@/components/templates/ServicePageTemplate";

export const data: ServicePageData = {
  metadata: {
    title: "Dashboard Migration - Decision Foundry",
    description:
      "Outdated tools, legacy dashboards and scattered reporting environments hold back marketing and customer analytics use. Migrations can be risky, with one misstep that can lead to data loss, broken reports or wasted time rebuilding.",
  },
  hero: {
    headline: "Data and Dashboard Migration Services",
    subtitle: "Seamless Migration, Zero Disruption",
    description:
      "Outdated tools, legacy dashboards and scattered reporting environments hold back marketing and customer analytics use. Migrations can be risky, with one misstep that can lead to data loss, broken reports or wasted time rebuilding.",
    image: "/images/hero/pages/dashboard-migration.jpg",
  },
  deliverables: {
    sectionTitle: "What We Deliver",
    cards: [
      {
        icon: "/images/services/dashboard-migration/pre-audit.svg",
        title: "Pre-Migration Audit",
        description:
          "Assess data sources, dashboards, and dependencies.",
      },
      {
        icon: "/images/services/dashboard-migration/planning.svg",
        title: "Comprehensive Migration Planning",
        description:
          "Assess current environments, dependencies and risks before migration.",
      },
      {
        icon: "/images/services/dashboard-migration/data-validation.svg",
        title: "Data Migration & Validation",
        description:
          "Move marketing, sales, and customer datasets with zero loss and complete integrity checks.",
      },
      {
        icon: "/images/services/dashboard-migration/dashboard-report.svg",
        title: "Dashboard & Report Migration",
        description:
          "Rebuild or optimize dashboards in modern BI tools (Tableau, Power BI, Looker, etc.).",
      },
      {
        icon: "/images/services/dashboard-migration/performance.svg",
        title: "Performance Optimization",
        description:
          "Improve query speeds and usability during migration for faster insights.",
      },
      {
        icon: "/images/services/dashboard-migration/change-mgmt.svg",
        title: "Change Management & Training",
        description:
          "Equip your teams to adapt quickly to new platforms with confidence.",
      },
      {
        icon: "/images/services/dashboard-migration/post-support.svg",
        title: "Post-Migration Support",
        description:
          "Continuous validation and tuning to ensure stability after go-live.",
      },
    ],
  },
  stakeholders: {
    sectionTitle: "Why It Matters",
    items: [
      {
        role: "Data Analytics Leaders",
        benefits: [
          "Guarantee data models and dashboards remain accurate post-migration",
          "Validate KPIs, metrics and dimensions align with pre-migration standards",
          "Free analytics teams from repetitive cleanup via smooth, validated transfers",
        ],
      },
      {
        role: "Marketing Leaders",
        benefits: [
          "Consolidate fragmented reporting into one trusted view",
          "Enable faster, more flexible campaign and ROI analysis",
          "Access modern, interactive dashboards for campaign performance",
        ],
      },
      {
        role: "Sales Leaders",
        benefits: [
          "Strengthen forecasting with accurate, consistent dashboards",
          "Reduce time spent reconciling siloed reports",
          "Reduce reporting delays before executive reviews",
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
