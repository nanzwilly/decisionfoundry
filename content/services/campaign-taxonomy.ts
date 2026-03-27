import type { ServicePageData } from "@/components/templates/ServicePageTemplate";

export const data: ServicePageData = {
  metadata: {
    title: "Campaign Taxonomy - Decision Foundry",
    description:
      "Fragmented campaign naming and inconsistent tagging create confusion with messy reports. A standardized framework is the baseline for comparing performance across channels and optimizing budgets, or taking campaign scaling decisions.",
  },
  hero: {
    headline: "Campaign Taxonomy Services",
    subtitle: "Bring Order and Clarity to Your Marketing Data",
    description:
      "Fragmented campaign naming and inconsistent tagging create confusion with messy reports. A standardized framework is the baseline for comparing performance across channels and optimizing budgets, or taking campaign scaling decisions.",
    image: "/images/hero/pages/campaign-taxonomy.jpg",
  },
  deliverables: {
    sectionTitle: "What We Deliver",
    cards: [
      {
        icon: "/images/services/campaign-taxonomy/standardized-framework.svg",
        title: "Standardized Campaign Framework",
        description:
          "Custom taxonomies aligned to your business goals, channels and KPIs.",
      },
      {
        icon: "/images/services/campaign-taxonomy/naming-conventions.svg",
        title: "Consistent Naming Conventions",
        description:
          "Reduce errors and confusion across marketing, sales and customer analytics teams.",
      },
      {
        icon: "/images/services/campaign-taxonomy/tagging-strategy.svg",
        title: "Governed Tagging Strategy",
        description:
          "Clear rules for campaign, channel and audience-level tagging to maintain accuracy.",
      },
      {
        icon: "/images/services/campaign-taxonomy/cross-channel.svg",
        title: "Cross-Channel Comparability",
        description:
          "Enable apples-to-apples performance reporting across platforms like Google Ads, Meta, LinkedIn and CRM systems.",
      },
      {
        icon: "/images/services/campaign-taxonomy/scalable-structure.svg",
        title: "Scalable Structure",
        description:
          "Future-proof your campaigns with a flexible system that adapts to new channels and formats.",
      },
    ],
  },
  stakeholders: {
    sectionTitle: "Why It Matters",
    items: [
      {
        icon: "/images/services/campaign-taxonomy/for-marketing-11.svg",
        role: "Marketing Leaders",
        benefits: [
          "Easily view which campaigns drive the most pipeline",
          "Optimize ad spend with accurate comparisons",
          "Report ROI with confidence",
        ],
      },
      {
        icon: "/images/services/campaign-taxonomy/for-sales-11.svg",
        role: "Sales Leaders",
        benefits: [
          "Trust that marketing-sourced leads are tracked correctly",
          "Align better with marketing on campaign ROI",
          "Save time reconciling numbers",
        ],
      },
      {
        icon: "/images/services/campaign-taxonomy/for-agencies-11.svg",
        role: "Agencies",
        benefits: [
          "Standardized taxonomy = cleaner cross-client reporting",
          "Easier to compare campaigns across markets and channels",
          "Builds client trust with reliable, consistent reports",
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
