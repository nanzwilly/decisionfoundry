import type { IndustryPageData } from "@/components/templates/IndustryPageTemplate";

export const data: IndustryPageData = {
  metadata: {
    title:
      "Healthcare Industry - Certified Salesforce Consultants | Marketing Cloud | Decision Foundry",
    description:
      "Optimize and personalize engagement, improve campaign ROI.",
  },
  hero: {
    headline: "Activate Data for Smart, Compliant Healthcare Marketing.",
    subtitle: "Optimize and personalize engagement, improve campaign ROI.",
    image: "/images/hero/pages/healthcare.jpg",
  },
  painPoints: {
    cards: [
      {
        icon: "/images/industries/healthcare/disconnected.svg",
        title: "Disconnected Ecosystems",
        description:
          "Patient, EHR, CRM and claims data reside in silos, preventing 360\u00b0 visibility.",
      },
      {
        icon: "/images/industries/healthcare/data-quality.svg",
        title: "Limited Data Quality",
        description:
          "Inconsistent inputs and manual workflows compromise trust and efficiency.",
      },
      {
        icon: "/images/industries/healthcare/compliance.svg",
        title: "Complex Compliance Requirements",
        description:
          "Strict HIPAA, GDPR and HITRUST frameworks complicate analytics.",
      },
      {
        icon: "/images/industries/healthcare/slow-insight.svg",
        title: "Slow Insight Delivery",
        description:
          "Manual reporting limits agility for brand and marketing teams.",
      },
      {
        icon: "/images/industries/healthcare/unclear-roi.svg",
        title: "Unclear ROI",
        description:
          "Multi-channel attribution and commercial effectiveness remain difficult to measure.",
      },
      {
        icon: "/images/industries/healthcare/talent.svg",
        title: "Talent Constraints",
        description:
          "Shortage of data engineering and AI skills in regulated environments.",
      },
    ],
  },
  approach: {
    pillars: [
      {
        title: "Data Foundation",
        description:
          "Build governed, audit-ready datasets for multiple workflows. Design HIPAA-compliant architectures and campaign taxonomies.",
      },
      {
        title: "Data Unification",
        description:
          "Bring EHR, CRM, claims, digital touchpoints and third-party data into a single, governed cloud environment.",
      },
      {
        title: "Data Activation & Advanced Analytics",
        description:
          "Turn unified data into measurable action for predictive, personalized marketing across DTC and HCP channels.",
      },
      {
        title: "Salesforce for Healthcare",
        description:
          "Create connected patient and provider journeys with Salesforce Health Cloud enhanced with AI-driven insights.",
      },
    ],
  },
  aiAgents: {
    agents: [
      {
        name: "Memosight Insights",
        description:
          "Transforms dashboards into narrative-driven performance stories for healthcare leaders.",
        href: "/marketing-insights/",
      },
      {
        name: "MIX-IQ",
        description:
          "Predicts marketing effectiveness and recommends optimal spend by brand, therapy, or region.",
        href: "/mix-iq/",
      },
      {
        name: "Campaign Spend Optimizer",
        description:
          "Projects sales trends and regional performance for agile planning.",
        href: "/book-a-consultation/",
      },
      {
        name: "RapidCase",
        description:
          "Automatically generates case studies or accreditation reports from institutional data.",
        href: "/book-a-consultation/",
      },
      {
        name: "Data Dictionary Agent",
        description:
          "Maintains consistent definitions and metadata across departments.",
        href: "/book-a-consultation/",
      },
      {
        name: "QuickStack",
        description:
          "Modernizes legacy systems to cloud-native, AI-ready environments.",
        href: "/book-a-consultation/",
      },
    ],
  },
  stakeholders: {
    items: [
      {
        role: "Healthcare Executives",
        benefits: [
          "Achieve a unified, compliant view of operations, patient journeys and ROI.",
        ],
      },
      {
        role: "Life Sciences Marketing & Brand Leaders",
        benefits: [
          "Get faster visibility into campaign impact, prescribing behavior and audience engagement.",
        ],
      },
      {
        role: "Analytics & IT Teams",
        benefits: [
          "Reduce reporting lag, ensure data quality and operationalize AI models confidently.",
        ],
      },
    ],
  },
};
