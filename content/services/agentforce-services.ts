import type { ServicePageData } from "@/components/templates/ServicePageTemplate";

export const data: ServicePageData = {
  metadata: {
    title: "Agentforce Services - Decision Foundry",
    description:
      "Our Agentforce Services bridge the gap between prediction and automation, embedding agents that reason, act, and integrate within your CRM and workflows.",
  },
  hero: {
    headline: "Agentforce Services",
    subtitle: "AI Agents That Automate Action in Your Systems",
    description:
      "Our Agentforce Services bridge the gap between prediction and automation, embedding agents that reason, act, and integrate within your CRM and workflows.",
    image: "/images/hero/pages/agentforce.jpg",
  },
  deliverables: {
    sectionTitle: "What We Deliver",
    cards: [
      {
        icon: "/images/services/agentforce/strategy.svg",
        title: "Agent Strategy & Design",
        description:
          "Define agent types, rules, and business objectives.",
      },
      {
        icon: "/images/services/agentforce/workflow.svg",
        title: "Workflow Automation Integration",
        description:
          "Trigger flows, updates, alerts, and records within Salesforce.",
      },
      {
        icon: "/images/services/agentforce/predictive.svg",
        title: "Predictive & Prescriptive Logic",
        description:
          "Agents use AI models to decide next-best actions.",
      },
      {
        icon: "/images/services/agentforce/monitoring.svg",
        title: "Monitoring, Audit, & Safety Layers",
        description:
          "Oversight, alerting, rollback, and human-in-the-loop guardrails.",
      },
      {
        icon: "/images/services/agentforce/conversational.svg",
        title: "Conversational & UI Agents",
        description:
          "Interface agents that respond to commands or queries.",
      },
      {
        icon: "/images/services/agentforce/scalability.svg",
        title: "Scalability & Governance",
        description:
          "Architect agent infrastructure with permissioning and safety.",
      },
    ],
  },
  stakeholders: {
    sectionTitle: "Why It Matters",
    items: [
      {
        role: "Sales & Operations Leaders",
        benefits: [
          "Enable responsive automation\u2014agents that act faster than manual handoffs",
        ],
      },
      {
        role: "Analytics & AI Teams",
        benefits: [
          "Deploy predictive logic into real-world systems without re-engineering workflows",
        ],
      },
      {
        role: "Executives",
        benefits: [
          "Scale intelligence across your business\u2014not just in niche models",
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
