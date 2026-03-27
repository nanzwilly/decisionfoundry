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
  title: "Data Foundation Services | Decision Foundry",
  description:
    "Build trustworthy, scalable data foundations. Campaign taxonomy, tag implementation, data architecture, governance, migration and tech stack consulting.",
};

const services = [
  {
    icon: "/images/services/data-foundations/camp-taxonomy.svg",
    title: "Campaign Taxonomy",
    description:
      "Create a clear, standardized framework for naming and tagging campaigns. This makes it easy to compare results across channels, avoid messy reporting and scale campaigns without confusion.",
    href: "/campaign-taxonomy/",
  },
  {
    icon: "/images/services/data-foundations/tag-implementation.svg",
    title: "Tag Implementation",
    description:
      "Enable accurate campaign tracking with tags. Audit, set up and validate tags across your site and tools to ensure every event is captured.",
    href: "/tag-implementation-services/",
  },
  {
    icon: "/images/services/data-foundations/data-architecture.svg",
    title: "Data Architecture",
    description:
      "Design scalable systems that connect marketing, sales and analytics. Build a strong data architecture that ensures seamless data flow.",
    href: "/data-architecture/",
  },
  {
    icon: "/images/services/data-foundations/data-security.svg",
    title: "Data Security & Governance",
    description:
      "Install the right controls, policies and privacy measures for compliance and trust.",
    href: "/data-security-and-governance/",
  },
  {
    icon: "/images/services/data-foundations/data-dashboard.svg",
    title: "Data & Dashboard Migration",
    description:
      "Remove the pain of moving to new tools. We clean, map and validate your data so that dashboards stay accurate and useful during migration.",
    href: "/dashboard-migration/",
  },
  {
    icon: "/images/services/data-foundations/tech-stack.svg",
    title: "Tech Stack Consulting",
    description:
      "Use our expertise to assess your needs, audit your existing tools and get unbiased recommendations on the best-fit solutions for your sales and marketing workflows.",
    href: "/tech-stack-consulting-services/",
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

export default function DataFoundationsPage() {
  return (
    <>
      <HeroBanner
        headline="Data Foundation Services"
        subtitle="Sales and marketing success depends on trustworthy data. Without that, campaign results are driven by educated guesses. Dashboards tell conflicting stories, and teams waste time debating numbers instead of driving results."
        ctaText="Talk to Us"
        ctaHref="/book-a-consultation/"
        sideImage="/images/services/data-foundations/hero.png"
        sideImageAlt="Data Foundation"
      />

      <section className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-dark-gray md:text-4xl font-heading">
              Build the Groundwork for Trusted, Actionable Insights
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-text-secondary">
              Every successful marketing and sales decision starts with one thing — reliable
              data. When data is fragmented, misnamed, or inconsistent, dashboards lose meaning
              and teams lose confidence. Our Data Foundation Services eliminate that chaos. We
              help you create a single, trustworthy source of truth where every campaign, lead,
              and metric connects seamlessly across platforms.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20 bg-light-bg">
        <Container>
          <SectionHeading
            title="Our Data Foundation Services"
            subtitle="Six interconnected services that build a rock-solid data foundation."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Card key={index} padding="lg" className="flex flex-col text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center">
                  <Image src={service.icon} alt="" width={64} height={64} className="object-contain" />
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

      <ArticleCardRow articles={articles} />

      <CTASection
        headline="Reliable data is the foundation of every smart decision."
        ctaText="Schedule a Call to Get Started"
        variant="blue"
      />
    </>
  );
}
