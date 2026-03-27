import type { IndustryPageData } from "@/components/templates/IndustryPageTemplate";

export const data: IndustryPageData = {
  metadata: {
    title:
      "Media Agency - Certified Salesforce Consultants | Marketing Cloud | Decision Foundry",
    description:
      "Rising client expectations, performance-driven contracts \u2013 marketing agencies today must deliver measurable growth. Decision Foundry helps marketing and advertising agencies unlock the full potential of their client and marketing data through AI-powered analytics, automation and insight activation.",
  },
  hero: {
    headline: "Smarter Campaigns. Sharper Insights. Powered by AI.",
    subtitle: "Plug in intelligent Agents that optimize spend.",
    image: "/images/hero/pages/media-agency.jpg",
  },
  painPoints: {
    cards: [
      {
        icon: "/images/industries/media-agency/fragmented-data.svg",
        title: "Fragmented Client Data",
        description:
          "Campaign, CRM and media platform data often live in silos \u2014 making it difficult to get a unified, client-level view.",
      },
      {
        icon: "/images/industries/media-agency/limited-measurement.svg",
        title: "Limited Measurement Precision",
        description:
          "Attribution remains inconsistent, preventing accurate ROI and performance benchmarking.",
      },
      {
        icon: "/images/industries/media-agency/manual-workflows.svg",
        title: "Manual Workflows",
        description:
          "Reporting, tagging and data integration depends on repetitive manual tasks that limit scale.",
      },
      {
        icon: "/images/industries/media-agency/rising-expectations.svg",
        title: "Rising Client Expectations",
        description:
          "Agencies need to offer strategic insights, not just execution to retain clients and grow accounts.",
      },
      {
        icon: "/images/industries/media-agency/shrinking-margins.svg",
        title: "Shrinking Margins",
        description:
          "Inefficient data workflows reduce productivity and eat into profitability.",
      },
    ],
  },
  approach: {
    pillars: [
      {
        title: "Data Foundation",
        description:
          "Establish a governed, marketing-ready data environment. From campaign taxonomy, tag governance to cloud data architecture, we help agencies ensure compliance and scalability.",
      },
      {
        title: "Data Unification",
        description:
          "Eliminate data silos. Merge marketing, CRM and media data into a single source of truth. Enable consistent reporting, identity resolution and audience understanding across all channels.",
      },
      {
        title: "Data Activation & Advanced Analytics",
        description:
          "Turn unified data into action with dashboards, predictive analytics, and marketing measurement. Enable faster, more informed client decisions and improved ROI visibility.",
      },
      {
        title: "Salesforce Services",
        description:
          "Leverage customer data insights within Salesforce. Integrate marketing, sales, and service data to drive smarter cross-channel strategies.",
      },
    ],
  },
  aiAgents: {
    agents: [
      {
        name: "Memosight Insights (MI)",
        description:
          "Transforms dashboards into storytelling tools that explain performance trends and anomalies.",
        href: "/marketing-insights/",
      },
      {
        name: "Campaign Spend Optimizer",
        description:
          "Dynamically reallocates budgets across channels to maximize ROI.",
        href: "/book-a-consultation/",
      },
      {
        name: "MIX-IQ (Marketing Mix Modeling Agent)",
        description:
          "Predicts optimal media mix and future performance scenarios.",
        href: "/mix-iq/",
      },
      {
        name: "CampTag (CT)",
        description:
          "Automates campaign tagging and naming conventions for accurate analytics.",
        href: "/camptag/",
      },
      {
        name: "RapidCase (RC)",
        description:
          "Instantly generates polished, standardized case studies from project data.",
        href: "/book-a-consultation/",
      },
      {
        name: "PitchPal (PP)",
        description:
          "Empowers sales teams with real-time solution and pricing insights for faster proposals.",
        href: "/book-a-consultation/",
      },
      {
        name: "QuickStack (QS)",
        description:
          "Modernizes agency tech stacks into AI-ready cloud environments for scalability and cost efficiency.",
        href: "/book-a-consultation/",
      },
    ],
  },
  stakeholders: {
    items: [
      {
        role: "CEOs & Agency Partners",
        benefits: [
          "Build a scalable, AI-enabled data operation that enhances service value and drives recurring revenue.",
        ],
      },
      {
        role: "Client Analytics & Strategy Teams",
        benefits: [
          "Deliver richer insights, more accurate ROI models, and faster campaign optimization.",
        ],
      },
      {
        role: "Account & Media Teams",
        benefits: [
          "Spend less time on manual reporting and more time delivering strategic, measurable outcomes to clients.",
        ],
      },
    ],
  },
};
