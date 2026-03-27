import type { ServicePageData } from "@/components/templates/ServicePageTemplate";

export const data: ServicePageData = {
  metadata: {
    title: "Data Architecture - Decision Foundry",
    description:
      "Without a solid data architecture, marketing and customer analytics become inconsistent, slow and unusable. Disparate systems, siloed data and ad-hoc pipelines create unreliable insights and limit your ability to activate data for decisions.",
  },
  hero: {
    headline: "Data Architecture Services",
    subtitle:
      "Build the Foundation for Smarter Marketing & Customer Analytics",
    description:
      "Without a solid data architecture, marketing and customer analytics become inconsistent, slow and unusable. Disparate systems, siloed data and ad-hoc pipelines create unreliable insights and limit your ability to activate data for decisions.",
    image: "/images/hero/pages/data-architecture.jpg",
  },
  deliverables: {
    sectionTitle: "What We Deliver",
    cards: [
      {
        icon: "/images/services/data-architecture/cloud-native.svg",
        title: "Cloud-Native Architecture Design",
        description:
          "Define roles, policies and processes for consistent, accountable data usage.",
      },
      {
        icon: "/images/services/data-architecture/metadata.svg",
        title: "Metadata & Governance Frameworks",
        description:
          "Track data sources, transformations and usage to build transparency and trust.",
      },
      {
        icon: "/images/services/data-architecture/customer-centric.svg",
        title: "Customer-Centric Data Models",
        description:
          "Design architectures that unify marketing, sales and customer data into analytics-ready datasets.",
      },
      {
        icon: "/images/services/data-architecture/scalability.svg",
        title: "Future-Proof Scalability",
        description:
          "Flexible designs that adapt as new channels, tools or data sources are added.",
      },
      {
        icon: "/images/services/data-architecture/compliance.svg",
        title: "Compliance by Design",
        description:
          "Architect solutions with GDPR, CCPA, and HIPAA in mind, ensuring privacy and audit readiness.",
      },
    ],
  },
  stakeholders: {
    sectionTitle: "Why It Matters",
    items: [
      {
        role: "Customer Analytics Leaders",
        benefits: [
          "Rely on governed, metadata-driven data inputs for attribution, segmentation and modeling",
          "Accelerate analytics delivery by reducing time spent cleaning and reconciling siloed data",
          "Enable predictive analytics and AI with architectures designed for scale and accuracy",
        ],
      },
      {
        role: "Marketing Leaders",
        benefits: [
          "Gain faster, more reliable insights from a trusted data foundation",
          "Connect omnichannel data for a holistic customer-view",
          "Build confidence that performance reporting is accurate and actionable",
        ],
      },
      {
        role: "Sales Leaders",
        benefits: [
          "Access unified data that links marketing activity to pipeline and revenue",
          "Improve forecasting with consistent, structured data across regions and teams",
          "Strengthen visibility into customer journeys that drive conversions",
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
