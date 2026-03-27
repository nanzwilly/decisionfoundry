import type { ServicePageData } from "@/components/templates/ServicePageTemplate";

export const data: ServicePageData = {
  metadata: {
    title: "Sales Cloud Services - Decision Foundry",
    description:
      "Our Sales Cloud Services enable you to architect, configure, and optimize your CRM in a way that drives consistency, predictability, and high performance.",
  },
  hero: {
    headline: "Sales Cloud Services",
    subtitle: "Turn Opportunity into Outcome",
    description:
      "Our Sales Cloud Services enable you to architect, configure, and optimize your CRM in a way that drives consistency, predictability, and high performance.",
    image: "/images/hero/pages/sales-cloud.jpg",
  },
  deliverables: {
    sectionTitle: "What We Deliver",
    cards: [
      {
        icon: "/images/services/sales-cloud/lead-opp.svg",
        title: "Lead & Opportunity Management",
        description:
          "Unified tracking of leads through conversion, with funnel visibility, opportunity stages, and pipeline controls.",
      },
      {
        icon: "/images/services/sales-cloud/automation.svg",
        title: "Sales Automation & Workflows",
        description:
          "Automate task assignment, reminders, lead routing, approval processes and alerts.",
      },
      {
        icon: "/images/services/sales-cloud/ai-insights.svg",
        title: "AI-Powered Insights & Forecasting",
        description:
          "Use Einstein predictions and dashboards for scoring, trend spotting, and forecast accuracy.",
      },
      {
        icon: "/images/services/sales-cloud/pipeline.svg",
        title: "Pipeline Analytics & Reporting",
        description:
          "Real-time dashboards to monitor funnel health, win/loss ratio, deal velocity, and revenue projections.",
      },
      {
        icon: "/images/services/sales-cloud/cadence.svg",
        title: "Sales Cadence & Playbooks",
        description:
          "Structured engagement models and best-practice sequences you can deploy across rep teams.",
      },
      {
        icon: "/images/services/sales-cloud/integration.svg",
        title: "Integration & Customization",
        description:
          "Seamless connections with marketing automation, ERP, CPQ, and external systems to unify data flows.",
      },
    ],
  },
  stakeholders: {
    sectionTitle: "Why It Matters",
    items: [
      {
        role: "Sales Leaders",
        benefits: [
          "Gain visibility into every deal, enforce consistency, and hold teams accountable to processes and targets",
        ],
      },
      {
        role: "Revenue Ops & Analytics Teams",
        benefits: [
          "Trust that pipeline, forecast, and performance data are accurate, aligned, and reportable",
        ],
      },
      {
        role: "Executives & GTM Leaders",
        benefits: [
          "See early signals\u2014when pipeline growth falters, margins compress, or deals stall\u2014and intervene before revenue is lost",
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
