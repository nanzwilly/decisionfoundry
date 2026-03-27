import type { AgentPageData } from "@/components/templates/AgentPageTemplate";

export const data: AgentPageData = {
  metadata: {
    title:
      "Google Analytics MCP Data Bot - Certified Salesforce Consultants | Marketing Cloud | Decision Foundry",
    description:
      "AI That Understands Your Web Data and Speaks Insights",
  },
  hero: {
    headline: "Google Analytics MCP Data Bot",
    subtitle: "AI That Understands Your Web Data and Speaks Insights",
    image: "/images/hero/pages/ga-data-bot.jpg",
  },
  features: {
    cards: [
      {
        icon: "/images/agents/ga-data-bot/rt-insights.svg",
        title: "Real-Time AI Insights",
        description:
          "Query your analytics data conversationally and get instant responses.",
      },
      {
        icon: "/images/agents/ga-data-bot/cp-narratives.svg",
        title: "Campaign Performance Narratives",
        description:
          "Automated summaries of traffic trends, conversions, and engagement.",
      },
      {
        icon: "/images/agents/ga-data-bot/ab-intelligence.svg",
        title: "Audience Behavior Intelligence",
        description:
          "Detects shifts, patterns, and opportunities in user journeys.",
      },
      {
        icon: "/images/agents/ga-data-bot/ir-engine.svg",
        title: "Integration-Ready Bot Engine",
        description:
          "Seamlessly connects with GA4 and marketing data pipelines.",
      },
      {
        icon: "/images/agents/ga-data-bot/marketing-teams.svg",
        title: "Configured for Marketing Teams",
        description:
          "Tailored to Decision Foundry use cases, optimizing campaign intelligence.",
      },
    ],
  },
  audiences: {
    items: [
      {
        icon: "/images/agents/ga-data-bot/for-marketing.svg",
        role: "Marketing Teams",
        benefits: [
          "Eliminate dashboard fatigue \u2014 receive direct answers to key campaign questions.",
        ],
      },
      {
        icon: "/images/agents/ga-data-bot/for-marketing.svg",
        role: "Analysts",
        benefits: [
          "Spend less time building reports, more time optimizing performance.",
        ],
      },
      {
        icon: "/images/agents/ga-data-bot/for-leadership.svg",
        role: "Leadership",
        benefits: [
          "Gain data-driven clarity faster with AI-powered narrative insights.",
        ],
      },
    ],
  },
};
