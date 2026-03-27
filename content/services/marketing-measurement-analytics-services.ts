import type { ServicePageData } from "@/components/templates/ServicePageTemplate";

export const data: ServicePageData = {
  metadata: {
    title: "Marketing Measurement Analytics Services - Decision Foundry",
    description:
      "Our Marketing Measurement & Analytics Services give you clarity. By connecting the dots across channels, campaigns and customer journeys, we help you see what's driving results, and how to optimize for maximum return.",
  },
  hero: {
    headline: "Marketing Measurement Analytics Services",
    subtitle: "Know What Works. Optimize What Matters.",
    description:
      "Our Marketing Measurement & Analytics Services give you clarity. By connecting the dots across channels, campaigns and customer journeys, we help you see what's driving results, and how to optimize for maximum return.",
    image: "/images/hero/pages/marketing-measurement.jpg",
  },
  deliverables: {
    sectionTitle: "What We Deliver",
    cards: [
      {
        icon: "/images/services/marketing-measurement/attribution.svg",
        title: "Attribution Modelling",
        description:
          "From first-touch to multi-touch attribution for accurate ROI.",
      },
      {
        icon: "/images/services/marketing-measurement/cross-channel.svg",
        title: "Cross-Channel Measurement",
        description:
          "Unified reporting across paid, owned and earned channels.",
      },
      {
        icon: "/images/services/marketing-measurement/roi-dashboards.svg",
        title: "ROI Dashboards",
        description:
          "Real-time visibility into campaign performance.",
      },
      {
        icon: "/images/services/marketing-measurement/budget-opt.svg",
        title: "Budget Optimization Insights",
        description:
          "Allocate resources to top-performing channels.",
      },
      {
        icon: "/images/services/marketing-measurement/testing.svg",
        title: "Testing Frameworks",
        description:
          "A/B and lift studies to validate performance.",
      },
    ],
  },
  stakeholders: {
    sectionTitle: "Why It Matters",
    items: [
      {
        role: "CMOs",
        benefits: [
          "Make confident budget allocation decisions",
          "Show marketing's contribution to pipeline and revenue",
          "Cut spend waste by knowing exactly what works",
        ],
      },
      {
        role: "Finance Teams",
        benefits: [
          "Eliminate guesswork with evidence-based ROI reporting",
          "Align marketing budgets with business outcomes",
        ],
      },
      {
        role: "Agencies",
        benefits: [
          "Prove impact to clients with transparent performance reporting",
          "Differentiate with clear, standardized measurement frameworks",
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
