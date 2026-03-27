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
  title: "Data Activation & Advanced Analytics Services | Decision Foundry",
  description:
    "Turn unified data into real-time intelligence. Data visualization, agentic AI, customer analytics, marketing measurement and industry intelligence.",
};

const services = [
  {
    icon: "/images/services/data-activation/data-visualization.svg",
    title: "Data Visualization",
    description:
      "Transform complex datasets into intuitive, interactive dashboards that provide clarity on trends, patterns and opportunities across your business.",
    href: "/data-visualization-services/",
  },
  {
    icon: "/images/services/data-activation/agentic-ai.svg",
    title: "Agentic AI",
    description:
      "Deploy AI agents that analyze, recommend and execute tasks — from campaign optimization to conversational insights and automated decision-making.",
    href: "/agentic-ai-services/",
  },
  {
    icon: "/images/services/data-activation/customer-analytics.svg",
    title: "Customer Analytics",
    description:
      "Unlock behavioral insights, journey understanding, and preference analysis to improve retention, personalization and engagement.",
    href: "/customer-analytics-services/",
  },
  {
    icon: "/images/services/data-activation/marketing-measurement.svg",
    title: "Marketing Measurement Analytics",
    description:
      "Track the real drivers of ROI using attribution modeling, multi-touch measurement and performance visibility across every channel.",
    href: "/marketing-measurement-analytics-services/",
  },
  {
    icon: "/images/services/data-activation/industry-intelligence.svg",
    title: "Industry Intelligence",
    description:
      "Leverage benchmarking, trend analysis, and competitive intelligence to gain strategic advantage in your market.",
    href: "/industry-intelligence-services/",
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

export default function DataActivationPage() {
  return (
    <>
      <HeroBanner
        headline="Data Activation & Advanced Analytics Services"
        subtitle="Clean, connected data is only the beginning. The real question is: what can you do with it? We transform refined, unified data into real-time intelligence that drives growth, personalization and smarter decisions."
        ctaText="Talk to Us"
        ctaHref="/book-a-consultation/"
        sideImage="/images/services/data-activation/hero.png"
        sideImageAlt="Data Activation"
      />

      <section className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-dark-gray md:text-4xl font-heading">
              Turn Data Into Decisions That Drive Growth
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-text-secondary">
              Collecting data is easy. Acting on it is what separates market leaders from
              everyone else. Decision Foundry bridges the gap between information and
              impact — helping you recognize patterns, predict outcomes, and evolve from
              reactive reporting to proactive strategy. From interactive dashboards to AI
              agents that recommend and execute in real time, we turn your data into your
              most powerful competitive advantage.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20 bg-light-bg">
        <Container>
          <SectionHeading
            title="Our Data Activation Services"
            subtitle="Five services that transform unified data into actionable intelligence."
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
        headline="Connected insights drive enterprise-wide intelligence and growth."
        ctaText="Schedule a Call to Get Started"
        variant="blue"
      />
    </>
  );
}
