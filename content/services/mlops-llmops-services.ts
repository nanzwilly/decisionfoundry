import type { ServicePageData } from "@/components/templates/ServicePageTemplate";

export const data: ServicePageData = {
  metadata: {
    title: "MLOps & LLMOps Services - Decision Foundry",
    description:
      "Our MLOps & LLMOps Services operationalize machine learning and large language models with frameworks that ensure reliability, scalability and compliance from experiment to production.",
  },
  hero: {
    headline: "MLOps & LLMOps Services",
    subtitle: "Make AI Work \u2014 Reliably, Responsibly, and at Scale",
    description:
      "Developing AI models is just the beginning. The real challenge lies in deploying, monitoring, and maintaining them so they perform consistently in real-world conditions. Our MLOps & LLMOps Services bridge the gap between experimentation and production \u2014 enabling organizations to operationalize AI with reliability, scalability, and governance built in from the start.",
    image: "/images/hero/pages/mlops.jpg",
  },
  deliverables: {
    sectionTitle: "What We Deliver",
    cards: [
      {
        icon: "/images/services/mlops/deployment.svg",
        title: "Model Deployment Pipelines",
        description:
          "Automate model delivery with CI/CD workflows.",
      },
      {
        icon: "/images/services/mlops/drift-detection.svg",
        title: "Monitoring & Drift Detection",
        description:
          "Track model performance, detect drift and trigger retraining.",
      },
      {
        icon: "/images/services/mlops/model-governance.svg",
        title: "Data & Model Governance",
        description:
          "Ensure reproducibility, compliance and lineage.",
      },
      {
        icon: "/images/services/mlops/llmops.svg",
        title: "LLMOps Frameworks",
        description:
          "Optimize training, fine-tuning and serving of large language models.",
      },
      {
        icon: "/images/services/mlops/cost-perf.svg",
        title: "Cost & Performance Management",
        description:
          "Monitor compute usage and optimize workloads.",
      },
    ],
  },
  stakeholders: {
    sectionTitle: "Why It Matters",
    items: [
      {
        role: "Data Science Leaders",
        benefits: [
          "Accelerate model deployment with reliable pipelines",
          "Ensure ongoing model performance with monitoring and retraining",
        ],
      },
      {
        role: "Business Leaders",
        benefits: [
          "Operationalize AI initiatives for real-world impact",
          "Reduce risks of unreliable or biased models",
        ],
      },
      {
        role: "IT Leaders",
        benefits: [
          "Enable scalable, secure infrastructure for AI workloads",
          "Control costs while ensuring compliance with governance frameworks",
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
