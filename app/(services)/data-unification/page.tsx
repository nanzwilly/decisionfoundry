import Image from "next/image";
import { Metadata } from "next";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { CTASection } from "@/components/sections/CTASection";
import { ArticleCardRow } from "@/components/sections/ArticleCardRow";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Data Unification Services | Decision Foundry",
  description:
    "Unify siloed sales, marketing and customer data into a single source of truth. Data pipeline, engineering, modernization and MLOps services.",
};

const services = [
  {
    icon: "/images/services/data-unification/data-pipeline.svg",
    title: "Data Pipeline",
    description:
      "Automate ingestion and transformation of data from multiple sources into reliable, governed flows that power real-time and batch analytics.",
    href: "/data-pipeline-services/",
  },
  {
    icon: "/images/services/data-unification/data-engineering.svg",
    title: "Data Engineering",
    description:
      "Design governed, scalable ecosystems that unify structured and unstructured data into clean, queryable assets for analytics and AI.",
    href: "/data-engineering-services/",
  },
  {
    icon: "/images/services/data-unification/data-modernization.svg",
    title: "Data Modernization",
    description:
      "Migrate legacy systems into cloud-native platforms that are faster, scalable, and built for modern analytics and AI workloads.",
    href: "/data-modernization-services/",
  },
  {
    icon: "/images/services/data-unification/mlops.svg",
    title: "MLOps & LLMOps",
    description:
      "Operationalize machine learning and large language models with robust pipelines, monitoring, and governance frameworks.",
    href: "/mlops-llmops-services/",
  },
];

const articles = [
  {
    title: "Understanding Marketing KPIs \u2013 An Extensive Compilation",
    date: "January 2025",
    category: "Article",
    thumbnail: "/images/articles/marketing-kpis.png",
    href: "/marketing-data/articles/mastering-marketing-kpis-essential-guide/",
  },
  {
    title: "Harness the Power of AI Data Visualization Tools for Success",
    date: "November 2024",
    category: "Article",
    thumbnail: "/images/articles/ai-data-visualization.png",
    href: "/data/articles/ai-data-visualization-tools-unlocking-success/",
  },
  {
    title: "Data Visualization Examples: Inspiring Design Showcase",
    date: "October 2024",
    category: "Article",
    thumbnail: "/images/articles/data-visualization-examples.png",
    href: "/data/articles/design-inspiration-data-visualization-examples/",
  },
];

export default function DataUnificationPage() {
  return (
    <>
      {/* Hero */}
      <HeroBanner
        headline="Data Unification Services"
        subtitle="Decisions based on siloed sales, marketing and customer data could be risky. When your CRM, campaign platforms, and product data live in disconnected systems, your insights are fragmented. We build unified data ecosystems that connect every source into a single, trusted foundation."
        ctaText="Talk to Us"
        ctaHref="/book-a-consultation/"
        sideImage="/images/services/data-unification/hero.png"
        sideImageAlt="Data Unification"
      />

      {/* Problem / Solution */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-dark-gray md:text-4xl font-heading">
              Unify Your Data. Unify Your Decisions.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-text-secondary">
              Siloed systems create disconnected decisions. When marketing can&apos;t
              see what sales knows, and operations can&apos;t access what finance
              tracks, your organization makes choices based on partial truths.
              Decision Foundry eliminates these barriers through integrated data
              pipelines, engineered architectures, and modernized platforms —
              giving every team a single, trusted view of your business.
            </p>
          </div>
        </Container>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-20 bg-light-bg">
        <Container>
          <SectionHeading
            title="Our Data Unification Services"
            subtitle="Four interconnected services that transform fragmented data into unified intelligence."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Card key={index} padding="lg" className="flex flex-col text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center">
                  <Image
                    src={service.icon}
                    alt=""
                    width={64}
                    height={64}
                    className="object-contain"
                  />
                </div>
                <h3 className="mb-3 text-lg font-semibold text-dark-gray font-heading">
                  {service.title}
                </h3>
                <p className="mb-6 flex-1 text-sm text-text-secondary leading-relaxed">
                  {service.description}
                </p>
                <Button href={service.href} variant="outline" size="sm">
                  Learn More
                </Button>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Resources */}
      <ArticleCardRow articles={articles} />

      {/* CTA */}
      <CTASection
        headline="Unified data unlocks connected insights and enterprise-wide intelligence."
        ctaText="Schedule a Call to Get Started"
        variant="blue"
      />
    </>
  );
}
