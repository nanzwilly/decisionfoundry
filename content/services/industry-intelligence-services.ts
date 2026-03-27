import type { ServicePageData } from "@/components/templates/ServicePageTemplate";

export const data: ServicePageData = {
  metadata: {
    title: "Industry Intelligence Services - Decision Foundry",
    description:
      "Our Industry Intelligence Services combine market benchmarking, competitor insights, and predictive analytics to help your business anticipate change and act with confidence.",
  },
  hero: {
    headline: "Industry Intelligence Services",
    subtitle: "Turn Market Signals into Strategic Advantage",
    description:
      "Our Industry Intelligence Services combine market benchmarking, competitor insights, and predictive analytics to help your business anticipate change and act with confidence.",
    image: "/images/hero/pages/industry-intelligence.jpg",
  },
  deliverables: {
    sectionTitle: "What We Deliver",
    cards: [
      {
        icon: "/images/services/industry-intelligence/icon1.svg",
        title: "Benchmarking Reports",
        description:
          "Compare performance against competitors and industry averages.",
      },
      {
        icon: "/images/services/industry-intelligence/icon2.svg",
        title: "Trend Analysis",
        description:
          "Identify shifts in customer preferences, digital adoption and market dynamics.",
      },
      {
        icon: "/images/services/industry-intelligence/icon3.svg",
        title: "Competitive Intelligence",
        description:
          "Insights on competitor strategies, positioning and spend.",
      },
      {
        icon: "/images/services/industry-intelligence/icon4.svg",
        title: "Market Forecasting",
        description:
          "Predict industry changes with scenario modelling and advanced analytics.",
      },
      {
        icon: "/images/services/industry-intelligence/icon5.svg",
        title: "Executive-Ready Briefings",
        description:
          "Regular intelligence reports for leadership decision-making.",
      },
    ],
  },
  stakeholders: {
    sectionTitle: "Why It Matters",
    items: [
      {
        role: "Executives",
        benefits: [
          "Anticipate shifts before competitors",
          "Build forward-looking strategies instead of reactive moves",
        ],
      },
      {
        role: "Product Teams",
        benefits: [
          "Spot trends for new product development and market entry",
          "Stay aligned with customer expectations and industry adoption cycles",
        ],
      },
      {
        role: "Marketing Teams",
        benefits: [
          "Adapt positioning and messaging to resonate with evolving market realities",
          "Align campaigns with external opportunities and threats",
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
