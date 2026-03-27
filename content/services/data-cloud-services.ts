import type { ServicePageData } from "@/components/templates/ServicePageTemplate";

export const data: ServicePageData = {
  metadata: {
    title: "Data Cloud Services - Decision Foundry",
    description:
      "Our Data Cloud Services help you integrate, transform, and operationalize customer data \u2014 unlocking coherent, real-time, omnichannel insights.",
  },
  hero: {
    headline: "Data Cloud Services",
    subtitle:
      "Unify Customer Identity & Enable Real-Time Intelligence",
    description:
      "Our Data Cloud Services help you integrate, transform, and operationalize customer data \u2014 unlocking coherent, real-time, omnichannel insights.",
    image: "/images/hero/pages/data-cloud.jpg",
  },
  deliverables: {
    sectionTitle: "What We Deliver",
    cards: [
      {
        icon: "/images/services/data-cloud/identity.svg",
        title: "Identity Resolution & Stitching",
        description:
          "Match across devices, channels, and systems in real time.",
      },
      {
        icon: "/images/services/data-cloud/ingestion.svg",
        title: "Ingestion Pipelines & ETL/ELT",
        description:
          "Clean, unify, and transform raw customer data at scale.",
      },
      {
        icon: "/images/services/data-cloud/activation.svg",
        title: "Real-Time Data Activation",
        description:
          "Sync CDP audiences, triggers, events into campaigns and systems.",
      },
      {
        icon: "/images/services/data-cloud/unified-customer.svg",
        title: "Unified Customer Profile Architecture",
        description:
          "Harmonize behavioral, demographic, transactional data.",
      },
      {
        icon: "/images/services/data-cloud/analytics-seg.svg",
        title: "Analytics & Segmentation Layers",
        description:
          "Build ready-to-use audiences, features, and insights.",
      },
      {
        icon: "/images/services/data-cloud/privacy.svg",
        title: "Privacy Controls & Governance",
        description:
          "Implement consent, masking, and data policies in the platform.",
      },
    ],
  },
  stakeholders: {
    sectionTitle: "Why It Matters",
    items: [
      {
        role: "Marketing & Analytics Teams",
        benefits: [
          "Enable responsive automation \u2014 agents that act faster than manual handoffs",
        ],
      },
      {
        role: "Sales & Service Teams",
        benefits: [
          "Use richer, unified profiles to personalize outreach, recommendations, and support",
        ],
      },
      {
        role: "Leadership",
        benefits: [
          "Drive cross-channel consistency and real-time messaging \u2014 not delayed batch updates",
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
