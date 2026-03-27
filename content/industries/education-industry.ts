import type { IndustryPageData } from "@/components/templates/IndustryPageTemplate";

export const data: IndustryPageData = {
  metadata: {
    title:
      "Education Industry - Certified Salesforce Consultants | Marketing Cloud | Decision Foundry",
    description:
      "Gain a 360\u00b0 view of the student journey \u2014 from prospect to alum.",
  },
  hero: {
    headline: "Unify and Activate Student Data for Institutional Growth.",
    subtitle:
      "Gain a 360\u00b0 view of the student journey \u2014 from prospect to alum.",
    image: "/images/hero/pages/education.jpg",
  },
  painPoints: {
    cards: [
      {
        icon: "/images/industries/education/fragmented-data.svg",
        title: "Fragmented Data Ecosystems",
        description:
          "CRMs, LMS, Student information services and marketing systems operate in silos, limiting visibility into the full student lifecycle.",
      },
      {
        icon: "/images/industries/education/data-quality.svg",
        title: "Poor Data Quality & Taxonomy",
        description:
          "Inconsistent tagging, manual campaign tracking, and unclear naming conventions disrupt reporting and ROI measurement.",
      },
      {
        icon: "/images/industries/education/manual-reporting.svg",
        title: "Manual, Reactive Reporting",
        description:
          "Slow insight delivery prevents timely action in recruitment, counselling or skill-development.",
      },
      {
        icon: "/images/industries/education/incomplete-visibility.svg",
        title: "Incomplete Attribution & ROI Visibility",
        description:
          "Disconnected engagement tracking makes it difficult to identify which campaigns or touchpoints drive enrollments and retention.",
      },
      {
        icon: "/images/industries/education/unexploited.svg",
        title: "Unexploited Personalization",
        description:
          "Limited segmentation and outdated systems hinder tailored student experiences.",
      },
    ],
  },
  approach: {
    pillars: [
      {
        title: "Data Foundation",
        description:
          "Establish clean, consistent, and privacy-compliant data environments. Standardize campaign tracking and student data collection across platforms. Eliminate discrepancies and data gaps with automated quality checks.",
      },
      {
        title: "Data Unification",
        description:
          "Create a single, unified source of truth across multiple student interaction systems. Integrate CRM, LMS and financial data into modern, cloud-native platforms. Implement master data management and centralized governance.",
      },
      {
        title: "Data Activation & Advanced Analytics",
        description:
          "Turn your unified data into real-time insights and predictive outcomes. Apply AI and machine learning to forecast enrollment yield, identify at-risk students and enable targeted interventions through counselors.",
      },
      {
        title: "Salesforce for Education",
        description:
          "Empower engagement across the student lifecycle with Salesforce Education Cloud. Use AI-powered recommendations to enable counselors gain full visibility into conversion, retention and student outcome.",
      },
    ],
  },
  aiAgents: {
    agents: [
      {
        name: "Memosight Insights",
        description:
          "Transforms dashboards into narrative-driven performance stories for institutional leaders.",
        href: "/marketing-insights/",
      },
      {
        name: "Forecasting Agent",
        description:
          "Predicts demand and optimizes resource allocation to improve enrollment outcomes.",
        href: "/book-a-consultation/",
      },
      {
        name: "Campaign Spend Optimizer",
        description:
          "Projects recruitment campaign trends and regional performance for agile planning.",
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
          "Maintains consistent definitions and metadata across all departments.",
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
        role: "University Leadership",
        benefits: [
          "Gain institution-wide visibility to guide strategy and optimize resources.",
        ],
      },
      {
        role: "Admissions & Marketing Leaders",
        benefits: [
          "Target the right students, track campaign ROI, and improve enrollment yield.",
        ],
      },
      {
        role: "Academic & Retention Teams",
        benefits: [
          "Predict and prevent attrition with early alerts and actionable insights.",
        ],
      },
    ],
  },
};
