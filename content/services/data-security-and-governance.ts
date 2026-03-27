import type { ServicePageData } from "@/components/templates/ServicePageTemplate";

export const data: ServicePageData = {
  metadata: {
    title: "Data Security & Governance Services - Decision Foundry",
    description:
      "Even the most advanced analytics are ineffective when the underlying data is not trusted. Mishandled data has compliance risks, damages brand reputation and erodes stakeholder confidence.",
  },
  hero: {
    headline: "Data Security & Governance Services",
    subtitle: "Protect Your Data, Strengthen Your Trust",
    description:
      "Even the most advanced analytics are ineffective when the underlying data is not trusted. Mishandled data has compliance risks, damages brand reputation and erodes stakeholder confidence.",
    image: "/images/hero/pages/data-security.jpg",
  },
  deliverables: {
    sectionTitle: "What We Deliver",
    cards: [
      {
        icon: "/images/services/data-security/governance.svg",
        title: "Data Governance Frameworks",
        description:
          "Define roles, policies and processes for consistent, accountable data usage.",
      },
      {
        icon: "/images/services/data-security/metadata-lineage.svg",
        title: "Metadata & Lineage Management",
        description:
          "Track data sources, transformations and usage to build transparency and trust.",
      },
      {
        icon: "/images/services/data-security/access-controls.svg",
        title: "Access & Security Controls",
        description:
          "Implement role-based permissions and encryption to protect sensitive data.",
      },
      {
        icon: "/images/services/data-security/compliance.svg",
        title: "Compliance-Ready Systems",
        description:
          "Architect for GDPR, CCPA, HIPAA, and industry-specific standards.",
      },
      {
        icon: "/images/services/data-security/monitoring.svg",
        title: "Ongoing Monitoring & Auditing",
        description:
          "Automated checks to validate data quality, detect anomalies, and ensure adherence to policies.",
      },
    ],
  },
  stakeholders: {
    sectionTitle: "Why It Matters",
    items: [
      {
        role: "Data Analytics Leaders",
        benefits: [
          "Ensure pipelines receive clean, compliant data",
          "Balance security with accessibility through governance",
          "Prevent wasted effort via clear standards",
        ],
      },
      {
        role: "Marketing Leaders",
        benefits: [
          "Build confidence in campaign performance data",
          "Avoid compliance issues in targeting and personalization",
          "Trust budget optimization insights",
        ],
      },
      {
        role: "Sales Leaders",
        benefits: [
          "Protect client and prospect information",
          "Reduce reputational damage risk from breaches",
        ],
      },
      {
        role: "Agencies",
        benefits: [
          "Increase client trust through secure reporting",
          "Protect against liability in data handling",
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
