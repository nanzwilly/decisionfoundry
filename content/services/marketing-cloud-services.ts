import type { ServicePageData } from "@/components/templates/ServicePageTemplate";

export const data: ServicePageData = {
  metadata: {
    title: "Marketing Cloud Services - Decision Foundry",
    description:
      "Our Marketing Cloud Services help you set up, optimize, and scale the customer engagement engine that turns interactions into loyalty.",
  },
  hero: {
    headline: "Marketing Cloud Services",
    subtitle: "Engage Customers Across Every Channel",
    description:
      "Our Marketing Cloud Services help you set up, optimize, and scale the customer engagement engine that turns interactions into loyalty.",
    image: "/images/hero/pages/marketing-cloud.jpg",
  },
  deliverables: {
    sectionTitle: "What We Deliver",
    cards: [
      {
        icon: "/images/services/marketing-cloud/journey.svg",
        title: "Journey Builder & Orchestration",
        description:
          "Map and automate cross-channel customer paths.",
      },
      {
        icon: "/images/services/marketing-cloud/email-mobile.svg",
        title: "Email & Mobile Marketing",
        description:
          "Craft dynamic campaigns with A/B testing and behavior triggers.",
      },
      {
        icon: "/images/services/marketing-cloud/personalization.svg",
        title: "Personalization & Segmentation",
        description:
          "AI-powered content targeting based on real-time data.",
      },
      {
        icon: "/images/services/marketing-cloud/interaction.svg",
        title: "Interaction Studio / Engagement",
        description:
          "Real-time behavioral tracking, adaptive experiences.",
      },
      {
        icon: "/images/services/marketing-cloud/analytics.svg",
        title: "Marketing Analytics & Journey Insights",
        description:
          "Dashboards and reports to measure touchpoint effects.",
      },
      {
        icon: "/images/services/marketing-cloud/integration-crm.svg",
        title: "Integration with CRM & CDP",
        description:
          "Data sync, audience sharing, lead handoffs, unified profiles.",
      },
    ],
  },
  stakeholders: {
    sectionTitle: "Why It Matters",
    items: [
      {
        role: "Marketing Leaders",
        benefits: [
          "Deliver the right message to the right person at the right time\u2014and stop wasting reach on irrelevant content",
        ],
      },
      {
        role: "Sales & Revenue Teams",
        benefits: [
          "Hand over better-qualified leads and context-rich engagement data",
        ],
      },
      {
        role: "Executives",
        benefits: [
          "See attribution and influence across campaigns instead of siloed channel metrics",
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
