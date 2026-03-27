import type { AgentPageData } from "@/components/templates/AgentPageTemplate";

export const data: AgentPageData = {
  metadata: {
    title:
      "MIX-IQ - Certified Salesforce Consultants | Marketing Cloud | Decision Foundry",
    description:
      "AI That Optimizes Marketing Mix Decisions with Scientific Precision",
  },
  hero: {
    headline: "Data Science Agent \u2013 MIX-IQ (MMM Agent)",
    subtitle:
      "AI That Optimizes Marketing Mix Decisions with Scientific Precision",
    image: "/images/hero/pages/mix-iq.jpg",
  },
  features: {
    cards: [
      {
        icon: "/images/agents/mix-iq/ai-modelling.svg",
        title: "AI-Driven MMM Modeling",
        description:
          "Advanced machine learning models that identify optimal channel investments.",
      },
      {
        icon: "/images/agents/mix-iq/scenario-sim.svg",
        title: "Scenario Simulation Engine",
        description:
          "Test \u2018what-if\u2019 strategies across channels, budgets, and timelines.",
      },
      {
        icon: "/images/agents/mix-iq/data-processing.svg",
        title: "Automated Data Processing",
        description:
          "Ingests media, spend, and performance data from multiple sources.",
      },
      {
        icon: "/images/agents/mix-iq/dynamic-recs.svg",
        title: "Dynamic Recommendations",
        description:
          "Real-time optimization insights for planners and strategists.",
      },
      {
        icon: "/images/agents/mix-iq/dashboard.svg",
        title: "Dashboard Integration",
        description:
          "Visualizes ROI forecasts and marginal contribution trends interactively.",
      },
    ],
  },
  audiences: {
    items: [
      {
        icon: "/images/agents/camptag/for-agencies.svg",
        role: "Agencies",
        benefits: [
          "Deliver data-backed media recommendations to clients with confidence.",
        ],
      },
      {
        icon: "/images/agents/camptag/for-enterprises.svg",
        role: "Enterprises",
        benefits: [
          "Align marketing investment with measurable business outcomes.",
        ],
      },
      {
        icon: "/images/agents/mix-iq/for-analytics.svg",
        role: "Analysts",
        benefits: [
          "Eliminate manual modeling cycles with automated AI-driven analysis.",
        ],
      },
    ],
  },
};
