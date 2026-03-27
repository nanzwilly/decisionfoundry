import type { TechHubPageData } from "@/components/templates/TechHubPageTemplate";

export const data: TechHubPageData = {
  metadata: {
    title: "Premier Databricks Partner | Decision Foundry",
    description:
      "Turn raw data into reliable intelligence. Plan, implement and scale Databricks as a modern data and AI foundation with Decision Foundry.",
  },
  hero: {
    headline: "Build a Trusted Foundation for Analytics and AI",
    subtitle:
      "Turn raw data into reliable intelligence. Operationalize Databricks with Decision Foundry.",
    image: "/images/hero/pages/databricks.jpg",
  },
  expertise: {
    title: "Our Databricks Expertise",
    description:
      "Plan, implement and scale Databricks as a modern data and AI foundation with Decision Foundry. With deep expertise across Lakehouse architecture, data engineering, analytics and AI enablement, we ensure Databricks environments are performant, governed and business aligned.",
    image: "/images/services/databricks/expertise.webp",
  },
  whyChooseUs: {
    sectionTitle: "Why Decision Foundry",
    items: [
      {
        icon: "/images/services/databricks/specialists.png",
        title: "Databricks Specialists",
        description:
          "Deep expertise across Spark, Delta Lake, Unity Catalog, MLflow and cloud-native architectures.",
      },
      {
        icon: "/images/services/databricks/business-first.png",
        title: "Business-First Data Platforms",
        description:
          "Our certified engineers design platforms around decisions, not just data movement.",
      },
      {
        icon: "/images/services/databricks/delivery.png",
        title: "Established Delivery Capability",
        description:
          "Proven experience delivering Databricks at scale across regulated, complex environments.",
      },
      {
        icon: "/images/services/databricks/future-focused.png",
        title: "Future-Focused Architecture",
        description:
          "From real-time analytics to generative AI, we prepare your platform for what's next.",
      },
    ],
  },
  services: {
    sectionTitle: "End-to-End Databricks Services",
    cards: [
      {
        icon: "/images/services/databricks/lakehouse.png",
        title: "Lakehouse Architecture & Platform Strategy",
        description:
          "Design secure, future-proof, scalable Databricks architectures aligned to data maturity, cloud strategy, business goals and AI roadmaps.",
      },
      {
        icon: "/images/services/databricks/data-engineering.png",
        title: "Data Engineering & Modernization",
        description:
          "Design, migrate and modernize data pipelines on Databricks with confidence. Move from legacy warehouses and fragmented data platforms to a modern AI-ready Lakehouse architecture.",
      },
      {
        icon: "/images/services/databricks/jumpstarts.webp",
        title: "Analytics Enablement",
        description:
          "Power BI and Tableau-ready data models optimized for trusted, high-performance analytics.",
      },
      {
        icon: "/images/services/databricks/governance.png",
        title: "Governance, Security & Cost Optimization",
        description:
          "Implement Unity Catalog, access controls, observability and cost-efficient scaling.",
      },
      {
        icon: "/images/services/databricks/ai-ml.png",
        title: "AI & Machine Learning Foundations",
        description:
          "Enable ML workflows, feature stores and model lifecycle management using Databricks ML and Mosaic AI.",
      },
    ],
  },
  faqs: [
    {
      question: "Where should we start with Databricks?",
      answer:
        "Start with a clear view of your business goals, current data landscape and a future analytics or AI roadmap. We assess your existing platforms, workloads and teams to define a Databricks strategy that delivers value quickly, while scaling for the long term.",
    },
    {
      question: "Is Databricks right for our organization?",
      answer:
        "Databricks is ideal for organizations looking to unify data engineering, analytics and AI on a single platform. Decision Foundry helps determine whether Databricks fits your use cases today\u2014and how it should evolve as your data maturity grows.",
    },
    {
      question:
        "How do we migrate from legacy data platforms to Databricks?",
      answer:
        "We design and execute phased, low-risk migrations from traditional data warehouses, Hadoop ecosystems and fragmented lake architectures. Our approach ensures data quality, continuity for downstream analytics, and minimal disruption during transition.",
    },
    {
      question:
        "How does Databricks support analytics, AI and machine learning together?",
      answer:
        "Databricks brings analytics, machine learning and AI from a unified and governed data foundation. Analytics-ready data models, scalable ML workflows and production-grade AI are all enabled in a common platform, without creating new silos.",
    },
    {
      question:
        "How do we ensure governance, security and trust at scale?",
      answer:
        "We embed governance in the data architecture using Unity Catalog, implement role-based access controls along with data lineage tracking with audit-ready policies.",
    },
    {
      question: "What's the fastest way to see value from Databricks?",
      answer:
        "Focus on a high-impact use case\u2014analytics modernization, migration or an AI initiative and build from there. A brief conversation with our experts can quickly clarify architecture, migration approach and next steps to accelerate outcomes.",
    },
  ],
};
