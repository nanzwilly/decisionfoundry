import type { IndustryPageData } from "@/components/templates/IndustryPageTemplate";

export const data: IndustryPageData = {
  metadata: {
    title:
      "Retail Industry - Certified Salesforce Consultants | Marketing Cloud | Decision Foundry",
    description:
      "Connect marketing, sales and product data to drive smarter merchandising and growth.",
  },
  hero: {
    headline: "Data-Driven Retail Starts Here.",
    subtitle:
      "Connect marketing, sales and product data to drive smarter merchandising and growth.",
    image: "/images/hero/pages/retail.jpg",
  },
  painPoints: {
    cards: [
      {
        title: "Disconnected Data Silos",
        description:
          "Customer, product, and campaign data exist across multiple platforms \u2014 CRM, POS, e-commerce, and marketing clouds. This prevents a unified customer view.",
      },
      {
        title: "Inconsistent Attribution & ROI Measurement",
        description:
          "Lack of multi-touch visibility makes it hard to track which campaigns, offers or channels drive true conversions.",
      },
      {
        title: "Demand Volatility & Forecasting Gaps",
        description:
          "Rapid shifts in consumer behavior and seasonal trends require AI-powered forecasting to stay ahead of demand.",
      },
      {
        title: "Inefficient Personalization",
        description:
          "Without unified profiles, engagement efforts remain generic \u2014 leading to missed upsell and retention opportunities.",
      },
      {
        title: "Manual Reporting & Slow Insights",
        description:
          "Disconnected analytics tools create delays in performance visibility, slowing decision-making across merchandising and marketing teams.",
      },
    ],
  },
  approach: {
    pillars: [
      {
        title: "Data Foundation",
        description:
          "Build reliable, governed data pipelines that connect sales, marketing, and inventory systems. Standardize product taxonomy, campaign tagging and customer data collection to improve accuracy, compliance and downstream analytics.",
      },
      {
        title: "Data Unification",
        description:
          "Break down silos by integrating CRM, e-commerce, and fulfillment data into a unified, cloud-native environment. Enable a 360\u00b0 customer view across acquisition, engagement and loyalty.",
      },
      {
        title: "Data Activation & Advanced Analytics",
        description:
          "Turn unified data into personalized experiences and predictive insights. Forecast demand, analyze conversion drivers, and measure true marketing ROI with AI-powered models and real-time dashboards.",
      },
      {
        title: "Salesforce for Retail",
        description:
          "Empower teams with Salesforce Commerce Cloud and Marketing Cloud to personalize offers, optimize buyer journeys, and enable AI-driven recommendations.",
      },
    ],
  },
  aiAgents: {
    agents: [
      {
        name: "Pricing Agent (PA)",
        description:
          "Dynamically adjusts prices using AI to maximize margin and competitiveness.",
        href: "/book-a-consultation/",
      },
      {
        name: "Stocking Agent (SA)",
        description:
          "Predicts demand and optimizes inventory to reduce overstock and stockouts.",
        href: "/book-a-consultation/",
      },
      {
        name: "Forecasting Agent (FA)",
        description:
          "Projects sales trends and regional performance for agile planning.",
        href: "/book-a-consultation/",
      },
      {
        name: "Campaign Spend Optimizer (CO)",
        description:
          "Rebalances ad budgets in real time to boost ROI across channels.",
        href: "/book-a-consultation/",
      },
      {
        name: "Memosight Insights (MI)",
        description:
          "Turns dashboards into narrative-driven performance stories for business leaders.",
        href: "/marketing-insights/",
      },
      {
        name: "QuickStack (QS)",
        description:
          "Modernizes legacy systems to cloud-native, AI-ready environments.",
        href: "/book-a-consultation/",
      },
    ],
  },
  stakeholders: {
    items: [
      {
        role: "CMOs & Marketing Leaders",
        benefits: [
          "Gain full visibility into campaign performance and customer behavior.",
          "Optimize ad spend and personalize at scale.",
        ],
      },
      {
        role: "Merchandising & Supply Chain Teams",
        benefits: [
          "Forecast demand accurately, plan inventory efficiently and minimize lost sales.",
        ],
      },
      {
        role: "E-commerce & Growth Teams",
        benefits: [
          "Uncover cross-sell opportunities, improve customer journeys and accelerate conversions with predictive analytics.",
        ],
      },
    ],
  },
};
