import type { ServicePageData } from "@/components/templates/ServicePageTemplate";

export const data: ServicePageData = {
  metadata: {
    title: "Customer Analytics Services - Decision Foundry",
    description:
      "Understand Your Customers, Drive Loyalty. Every click, purchase, and interaction tells a story. But without the right analytics, those stories stay hidden.",
  },
  hero: {
    headline: "Customer Analytics Services",
    subtitle: "Understand Your Customers, Drive Loyalty",
    description:
      "Unlock the 'why' behind customer behavior and use it to drive growth. Every click, purchase, and interaction tells a story. But without the right analytics, those stories stay hidden.",
    image: "/images/hero/pages/customer-analytics.jpg",
  },
  deliverables: {
    sectionTitle: "What We Deliver",
    cards: [
      {
        icon: "/images/services/customer-analytics/journey-mapping.svg",
        title: "Customer Journey Mapping",
        description:
          "Track touchpoints from awareness to conversion.",
      },
      {
        icon: "/images/services/customer-analytics/segmentation.svg",
        title: "Segmentation & Cohort Analysis",
        description:
          "Identify high-value customers and optimize targeting.",
      },
      {
        icon: "/images/services/customer-analytics/churn.svg",
        title: "Churn Prediction Models",
        description:
          "Spot at-risk customers before they leave.",
      },
      {
        icon: "/images/services/customer-analytics/personalization.svg",
        title: "Personalization Insights",
        description:
          "Power customized experiences and offers.",
      },
      {
        icon: "/images/services/customer-analytics/ltv.svg",
        title: "Lifetime Value Analytics",
        description:
          "Maximize revenue from each customer relationship.",
      },
    ],
  },
  stakeholders: {
    sectionTitle: "Why It Matters",
    items: [
      {
        role: "Marketing Teams",
        benefits: [
          "Target the right audience with the right message",
        ],
      },
      {
        role: "Sales Teams",
        benefits: [
          "Identify cross-sell and upsell opportunities",
        ],
      },
      {
        role: "Customer Success",
        benefits: [
          "Reduce churn with proactive engagement strategies",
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
