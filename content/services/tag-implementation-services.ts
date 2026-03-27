import type { ServicePageData } from "@/components/templates/ServicePageTemplate";

export const data: ServicePageData = {
  metadata: {
    title: "Tag Implementation Services - Decision Foundry",
    description:
      "Incomplete or inconsistent tagging leads to data gaps. Customer journey information is broken, and marketing spend is wasted.",
  },
  hero: {
    headline: "Tag Implementation Services",
    subtitle: "Capture the Right Data, Every Time",
    description:
      "Incomplete or inconsistent tagging leads to data gaps. Customer journey information is broken, and marketing spend is wasted.",
    image: "/images/hero/pages/tag-implementation.jpg",
  },
  deliverables: {
    sectionTitle: "What We Deliver",
    cards: [
      {
        icon: "/images/services/tag-implementation/tagging-strategy.svg",
        title: "Comprehensive Tagging Strategy",
        description:
          "Review current marketing, sales and analytics tools for utilization, overlap and ROI.",
      },
      {
        icon: "/images/services/tag-implementation/website-app.svg",
        title: "Website & App Tagging",
        description:
          "Identify missing capabilities holding back customer analytics, attribution, or personalization.",
      },
      {
        icon: "/images/services/tag-implementation/ad-platform.svg",
        title: "Ad Platform Pixel Setup",
        description:
          "Recommend the right-fit platforms (CDPs, BI, data warehouses, analytics tools etc.).",
      },
      {
        icon: "/images/services/tag-implementation/tms.svg",
        title: "Tag Management System (TMS) Implementation",
        description:
          "Ensure seamless connections across CRM, campaign platforms and customer data sources.",
      },
      {
        icon: "/images/services/tag-implementation/qa-monitoring.svg",
        title: "Automated QA & Monitoring",
        description:
          "Rationalize licenses, consolidate tools and reduce costs while improving performance.",
      },
    ],
  },
  stakeholders: {
    sectionTitle: "Why It Matters",
    items: [
      {
        role: "Marketing Leaders",
        benefits: [
          "Ensure every conversion and interaction is tracked correctly",
          "Optimize campaign budgets with confidence in performance data",
          "Reduce wasted spend with accurate attribution",
        ],
      },
      {
        role: "Sales Leaders",
        benefits: [
          "Get reliable tracking of marketing-sourced leads",
          "Build confidence in ROI attribution across channels",
          "Trust pipeline reports grounded in verified customer actions",
        ],
      },
      {
        role: "Customer Analytics Leaders",
        benefits: [
          "Build confidence in the integrity of customer journey data",
          "Ensure attribution, segmentation and predictive models use clean inputs",
          "Reduce time spent reconciling datasets and accelerate insights",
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
