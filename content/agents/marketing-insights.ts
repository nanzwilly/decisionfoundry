import type { AgentPageData } from "@/components/templates/AgentPageTemplate";

export const data: AgentPageData = {
  metadata: {
    title:
      "Marketing Insights - Certified Salesforce Consultants | Marketing Cloud | Decision Foundry",
    description:
      "AI That Transforms Marketing Data Into Tailored, Actionable Intelligence",
  },
  hero: {
    headline: "Marketing Insights (MemoSight 2.0)",
    subtitle:
      "AI That Transforms Marketing Data Into Tailored, Actionable Intelligence",
    image: "/images/hero/pages/marketing-insights.jpg",
  },
  features: {
    cards: [
      {
        icon: "/images/agents/marketing-insights/role-based.svg",
        title: "Role-Based Personalization",
        description:
          "Insights are automatically customized to user roles and responsibilities.",
      },
      {
        icon: "/images/agents/marketing-insights/conversational.svg",
        title: "Conversational Data Queries",
        description:
          "Ask business questions in natural language and get AI-generated responses.",
      },
      {
        icon: "/images/agents/marketing-insights/smart-recommendations.svg",
        title: "Smart Recommendations",
        description:
          "Actionable advice on spend allocation, campaign improvement, and performance trends.",
      },
      {
        icon: "/images/agents/marketing-insights/datorama-integration.svg",
        title: "Seamless Datorama Integration",
        description:
          "Embedded directly inside Salesforce Marketing Cloud Intelligence dashboards.",
      },
      {
        icon: "/images/agents/marketing-insights/aws-lambda.svg",
        title: "Automation via AWS Lambda",
        description:
          "Real-time data processing for faster, scalable performance.",
      },
    ],
  },
  audiences: {
    items: [
      {
        icon: "/images/services/for-marketing.svg",
        role: "Marketing Teams",
        benefits: [
          "Get on-demand clarity without waiting for analyst reports.",
        ],
      },
      {
        icon: "/images/services/for-data-analytics.svg",
        role: "Analysts",
        benefits: [
          "Automate recurring insights and focus on deeper analysis.",
        ],
      },
      {
        icon: "/images/services/for-executives.svg",
        role: "Executives",
        benefits: [
          "Access high-level summaries and recommendations instantly within dashboards.",
        ],
      },
    ],
  },
};
