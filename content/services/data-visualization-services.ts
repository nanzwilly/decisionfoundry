import type { ServicePageData } from "@/components/templates/ServicePageTemplate";

export const data: ServicePageData = {
  metadata: {
    title: "Data Visualization Services - Decision Foundry",
    description:
      "Our Data Visualization Services turn complexity into clarity with dashboards that drive action.",
  },
  hero: {
    headline: "Data Visualization Services",
    subtitle: "See Through the Data. Decide Faster.",
    description:
      "Our Data Visualization Services turn complexity into clarity with dashboards that drive action.",
    image: "/images/hero/pages/data-visualization.jpg",
  },
  deliverables: {
    sectionTitle: "What We Deliver",
    cards: [
      {
        icon: "/images/services/data-visualization/custom-dashboards.svg",
        title: "Custom Dashboards",
        description:
          "Tailored to your KPIs, functions, and business workflows.",
      },
      {
        icon: "/images/services/data-visualization/self-service.svg",
        title: "Self-Service Reporting",
        description:
          "Empower teams with user-friendly, drill-down reports.",
      },
      {
        icon: "/images/services/data-visualization/cross-platform.svg",
        title: "Cross-Platform Integration",
        description:
          "Unified views across CRM, marketing, sales, finance and operations.",
      },
      {
        icon: "/images/services/data-visualization/real-time.svg",
        title: "Real-Time Tracking",
        description:
          "Live dashboards to monitor campaigns, sales and customer activity.",
      },
      {
        icon: "/images/services/data-visualization/storytelling.svg",
        title: "Storytelling with Data",
        description:
          "Design that highlights insights, not numbers.",
      },
    ],
  },
  stakeholders: {
    sectionTitle: "Why It Matters",
    items: [
      {
        role: "Marketing Teams",
        benefits: [
          "Get a single source of truth for faster decisions",
          "Easily compare campaign effectiveness across channels",
        ],
      },
      {
        role: "Sales Teams",
        benefits: [
          "Track pipeline and conversion rates in real time",
        ],
      },
      {
        role: "Analysts",
        benefits: [
          "Spend less time on manual reporting and more on strategic insights",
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
