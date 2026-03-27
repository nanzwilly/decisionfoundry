import type { TechHubPageData } from "@/components/templates/TechHubPageTemplate";

export const data: TechHubPageData = {
  metadata: {
    title: "Marketing Cloud Intelligence | Decision Foundry",
    description:
      "Unify cross-channel marketing data with Salesforce Marketing Cloud Intelligence. Turn marketing data into decisive action with Decision Foundry.",
  },
  hero: {
    headline: "Turn Marketing Data into Decisive Action",
    subtitle:
      "Unify cross-channel marketing data with Salesforce Marketing Cloud Intelligence.",
    ctaText: "Talk to an MCI Expert",
    image: "/images/hero/pages/mci.jpg",
  },
  expertise: {
    title: "Marketing Intelligence Built for Speed, Scale and Action",
    description:
      "Smart marketing starts with data insights. Decision Foundry enables marketing leaders move beyond reports to operational intelligence using Salesforce Marketing Cloud Intelligence (MCI). No more disconnected data across media platforms and delays in decision making. Converge data from campaigns, web and social into a single view with clear customer insights that drive action.",
  },
  whyChooseUs: {
    sectionTitle: "Our Expertise with Marketing Cloud Intelligence",
    items: [
      {
        title: "Unified Data & Governance",
        description:
          "We help you bring every marketing touchpoint: paid, owned, earned and CRM \u2014 into a single data and decision-ready environment. This means harmonized campaign data, consistent KPIs, and a single source of truth for reporting and optimization.",
      },
      {
        title: "Automation & AI Integration",
        description:
          "Stop wasting time on manual data prep. Our data experts configure MCI using Einstein AI and Agentforce to automate ingestion, normalization and enrichment. Detect anomalies, enrich datasets, and receive AI recommendations for optimization.",
      },
      {
        title: "Strategic Implementation & Adoption",
        description:
          "We tailor MCI to your business model, attribution approach and operating goals. The result: faster time to value, higher adoption and dashboards that reflect how your teams actually make decisions.",
      },
      {
        title: "Real-Time Insights & Automation",
        description:
          "Move from time-lagged reports to always-on intelligence. Use automated dashboards, AI-summarized insights and alerts to surface trends, anomalies and opportunities as they emerge.",
      },
      {
        title: "Attribution & Optimization",
        description:
          "Enable built-in multi-touch attribution, unified spend reporting and end-to-end visibility that ties marketing activity to business outcomes. Optimize budgets and improve ROI with confidence.",
      },
      {
        title: "Custom Integrations & Data Enrichment",
        description:
          "When native connectors aren't enough, we extend MCI with custom pipelines and enriched datasets \u2014 ensuring your intelligence reflects the full marketing ecosystem, not partial views.",
      },
    ],
  },
  services: {
    sectionTitle: "The Marketing Cloud Intelligence Advantages",
    cards: [
      {
        title: "Single Source of Truth",
        description:
          "A unified, trusted foundation for decision-making within Salesforce.",
      },
      {
        title: "Real-Time Optimization",
        description:
          "Optimize campaigns while they are in motion. Surface trends, risks and opportunities as they appear.",
      },
      {
        title: "Performance Engine",
        description:
          "Activate intelligence natively within Salesforce workflows. Elevate marketing performance continuously.",
      },
    ],
  },
  caseStudies: {
    sectionTitle: "Client Success Stories",
    studies: [
      {
        industry: "Technology",
        title: "Data-Driven Edge for Sports",
        description:
          "Helped trainers better understand customers and retain them.",
      },
      {
        industry: "Healthcare",
        title: "Tableau-Led Healthcare Data Transformation",
        description:
          "Tableau dashboards enabled secure, connected patient insights.",
      },
      {
        industry: "Marketing Agency",
        title: "Automated Multi-Client Tableau Dashboards",
        description: "Tableau automation cut reporting turnaround by 35%.",
      },
    ],
  },
  faqs: [
    {
      question: "What is Salesforce Marketing Cloud Intelligence?",
      answer:
        "It's Salesforce's analytics platform for unifying and analyzing marketing performance data across channels, campaigns and systems.",
    },
    {
      question: "How quickly can teams see value?",
      answer:
        "With Decision Foundry, organizations typically achieve usable dashboards and automated insights within 8\u201312 weeks.",
    },
    {
      question: "Can MCI work alongside Tableau?",
      answer:
        "Yes. MCI excels at real-time, marketing-specific intelligence, while Tableau supports deeper exploration and cross-domain analytics. Decision Foundry helps align both into a cohesive analytics strategy.",
    },
    {
      question: "Can it integrate with non-Salesforce platforms?",
      answer:
        "Absolutely. MCI connects with platforms like Google Analytics, Meta, LinkedIn, and more \u2014 creating a holistic view of marketing performance.",
    },
  ],
};
