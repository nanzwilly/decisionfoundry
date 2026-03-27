import type { ServicePageData } from "@/components/templates/ServicePageTemplate";

export const data: ServicePageData = {
  metadata: {
    title: "Agentic AI Services - Decision Foundry",
    description:
      "AI has moved beyond static models. With Agentic AI, your business can deploy intelligent agents that analyze data, recommend actions and even execute workflows.",
  },
  hero: {
    headline: "Agentic AI Services",
    subtitle: "AI That Analyzes, Advises and Acts",
    description:
      "AI has moved beyond static models. With Agentic AI, your business can deploy intelligent agents that analyze data, recommend actions and even execute workflows.",
    image: "/images/hero/pages/agentic-ai.jpg",
  },
  deliverables: {
    sectionTitle: "What We Deliver",
    cards: [
      {
        icon: "/images/services/agentic-ai/ai-insights.svg",
        title: "AI-Powered Insights",
        description:
          "Agents that surface patterns and anomalies faster than humans.",
      },
      {
        icon: "/images/services/agentic-ai/automated-reports.svg",
        title: "Automated Decision Support",
        description:
          "From budget allocation to campaign optimization, AI recommends the best move.",
      },
      {
        icon: "/images/services/agentic-ai/conversational-ai.svg",
        title: "Conversational AI Dashboards",
        description:
          "Ask questions in natural language and get instant answers.",
      },
      {
        icon: "/images/services/agentic-ai/task-automation.svg",
        title: "Task Automation",
        description:
          "AI agents that can trigger actions such as campaign adjustments, reporting or segmentation updates.",
      },
      {
        icon: "/images/services/agentic-ai/integration-ready.svg",
        title: "Integration-Ready Solutions",
        description:
          "Plug into your existing CRM, analytics or cloud stacks.",
      },
    ],
  },
  stakeholders: {
    sectionTitle: "Why It Matters",
    items: [
      {
        role: "CMOs",
        benefits: [
          "Optimize spend in real time with AI-led recommendations",
        ],
      },
      {
        role: "Sales Leaders",
        benefits: [
          "AI-guided lead prioritization and pipeline forecasting",
        ],
      },
      {
        role: "Operations",
        benefits: [
          "Free up resources by automating repetitive analysis",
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
