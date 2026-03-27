import type { ServicePageData } from "@/components/templates/ServicePageTemplate";

export const data: ServicePageData = {
  metadata: {
    title: "Tech Stack Consulting Services - Decision Foundry",
    description:
      "Most organizations struggle with bloated, disconnected tech stacks \u2014 multiple tools doing the same job, underutilized licenses and costly integrations that don't deliver value.",
  },
  hero: {
    headline: "Tech Stack Consulting Services",
    subtitle: "Optimize Your Tools, Maximize Your ROI",
    description:
      "Most organizations struggle with bloated, disconnected tech stacks \u2014 multiple tools doing the same job, underutilized licenses and costly integrations that don't deliver value.",
    image: "/images/hero/pages/tech-stack.jpg",
  },
  deliverables: {
    sectionTitle: "What We Deliver",
    cards: [
      {
        icon: "/images/services/tech-stack/stack-audit.svg",
        title: "Stack Assessment & Audit",
        description:
          "Review current marketing, sales and analytics tools for utilization, overlap and ROI.",
      },
      {
        icon: "/images/services/tech-stack/gap-analysis.svg",
        title: "Gap Analysis",
        description:
          "Identify missing capabilities holding back customer analytics, attribution, or personalization.",
      },
      {
        icon: "/images/services/tech-stack/vendor-selection.svg",
        title: "Vendor & Tool Selection",
        description:
          "Recommend the right-fit platforms (CDPs, BI, data warehouses, analytics tools etc.).",
      },
      {
        icon: "/images/services/tech-stack/integration.svg",
        title: "Integration Strategy",
        description:
          "Ensure seamless connections across CRM, campaign platforms and customer data sources.",
      },
      {
        icon: "/images/services/tech-stack/optimization.svg",
        title: "Optimization Roadmap",
        description:
          "Rationalize licenses, consolidate tools and reduce costs while improving performance.",
      },
      {
        icon: "/images/services/tech-stack/future-proofing.svg",
        title: "Future-Proofing",
        description:
          "Design stacks that scale with new channels, data volumes and AI-driven use cases.",
      },
    ],
  },
  stakeholders: {
    sectionTitle: "Why It Matters",
    items: [
      {
        role: "Marketing Leaders",
        benefits: [
          "Eliminate wasted spend on underutilized tools",
          "Build a connected stack enabling omnichannel personalization",
          "Unlock ROI by aligning tools with campaign and customer strategies",
        ],
      },
      {
        role: "Data Analytics Leaders",
        benefits: [
          "Gain a stack optimized for segmentation, attribution and predictive analytics",
          "Ensure clean, governed data flows into dashboards and models",
          "Deliver insights faster by removing silos and tool inefficiencies",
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
