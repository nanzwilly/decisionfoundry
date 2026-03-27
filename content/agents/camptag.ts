import type { AgentPageData } from "@/components/templates/AgentPageTemplate";

export const data: AgentPageData = {
  metadata: {
    title:
      "CampTag - Certified Salesforce Consultants | Marketing Cloud | Decision Foundry",
    description: "AI That Brings Order to Your Campaign Data Chaos",
  },
  hero: {
    headline: "CampTag",
    subtitle: "AI That Brings Order to Your Campaign Data Chaos",
    image: "/images/hero/pages/camptag.jpg",
  },
  features: {
    cards: [
      {
        icon: "/images/agents/camptag/utm-management.svg",
        title: "Centralized UTM Management",
        description:
          "Create, validate, and manage all campaign tags in one place.",
      },
      {
        icon: "/images/agents/camptag/naming-conventions.svg",
        title: "Standardized Naming Conventions",
        description:
          "Enforce organization-wide consistency across marketing teams.",
      },
      {
        icon: "/images/agents/camptag/error-reduction.svg",
        title: "Error Reduction",
        description:
          "Eliminate manual tagging mistakes and mismatched parameters.",
      },
      {
        icon: "/images/agents/camptag/collaboration.svg",
        title: "Collaboration Ready",
        description:
          "Designed for teams managing multiple campaigns, brands, or regions.",
      },
      {
        icon: "/images/agents/camptag/analytics-output.svg",
        title: "Analytics-Optimized Output",
        description:
          "Ensure every tag syncs perfectly with your reporting and BI dashboards.",
      },
    ],
  },
  audiences: {
    items: [
      {
        icon: "/images/agents/camptag/for-agencies.svg",
        role: "Agencies",
        benefits: [
          "Scale campaign tracking across clients without spreadsheet chaos.",
        ],
      },
      {
        icon: "/images/agents/camptag/for-enterprises.svg",
        role: "Enterprises",
        benefits: [
          "Maintain clean data pipelines across global marketing operations.",
        ],
      },
      {
        icon: "/images/agents/camptag/for-analytics.svg",
        role: "Analysts",
        benefits: [
          "Improve campaign attribution and reduce time spent cleaning inconsistent data.",
        ],
      },
    ],
  },
};
