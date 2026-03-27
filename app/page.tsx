import Image from "next/image";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { StatsBar } from "@/components/sections/StatsBar";
import { IconCardGrid } from "@/components/sections/IconCardGrid";
import { LogoCarousel } from "@/components/sections/LogoCarousel";
import { TestimonialSection } from "@/components/sections/TestimonialSection";
import { CTASection } from "@/components/sections/CTASection";
import { ArticleCardRow } from "@/components/sections/ArticleCardRow";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { testimonials } from "@/data/testimonials";
import { clientLogos, partnerLogos } from "@/data/partners";

const heroStats = [
  { value: "20+", label: "Years Delivering Solutions", icon: "/images/icons/stat-years.svg" },
  { value: "3", label: "Global Offices", icon: "/images/icons/stat-offices.svg" },
  { value: "125+", label: "Certified Data & Salesforce Experts", icon: "/images/icons/stat-experts.svg" },
  { value: "800+", label: "Projects Delivered", icon: "/images/icons/rocket.svg" },
];

const metrics = [
  { value: "20-40%", label: "Faster Go-to-Market", icon: "/images/icons/rocket.svg" },
  { value: "Up to 40%", label: "Cost Savings", icon: "/images/icons/piggy-bank.svg" },
  { value: "4.8/5", label: "Client Satisfaction", icon: "/images/icons/team.svg" },
];

const serviceCategories = [
  {
    title: "Data Foundation",
    description:
      "Build scalable, marketing-ready data pipes with modern tech stack.",
    href: "/campaign-taxonomy/",
    color: "bg-primary-blue",
    icon: "/images/icons/data-foundation.svg",
  },
  {
    title: "Data Unification",
    description:
      "Centralize fragmented data into a single source of truth.",
    href: "/data-pipeline-services/",
    color: "bg-cyan",
    icon: "/images/icons/data-unification.svg",
  },
  {
    title: "Data Activation & Analytics",
    description:
      "Unlock AI, ML, and predictive insights.",
    href: "/data-visualization-services/",
    color: "bg-magenta",
    icon: "/images/icons/data-activation.svg",
  },
  {
    title: "Salesforce Implementation",
    description:
      "CRM set-up, Marketing Automation & Customer Intelligence.",
    href: "/salesforce/",
    color: "bg-dark-gray",
    icon: "/images/logos/salesforce-partner.png",
  },
];

const accelerators = [
  {
    title: "Pre-built Dashboards",
    description: "Industry-specific dashboards ready for deployment with your data sources.",
    icon: "/images/icons/dashboard.svg",
  },
  {
    title: "Data Connectors",
    description: "Pre-configured connectors for popular platforms and data sources.",
    icon: "/images/icons/connectors.svg",
  },
  {
    title: "AI/ML Kits",
    description: "Ready-to-deploy machine learning models for common business use cases.",
    icon: "/images/icons/ai-ml.svg",
  },
  {
    title: "Salesforce Bundles",
    description: "Pre-configured Salesforce solutions for rapid implementation.",
    icon: "/images/icons/salesforce-bundle.svg",
  },
];

const industryVerticals = [
  {
    title: "Media",
    description: "Driving Engagement and Retention. Gain sharper insights into consumer behavior, unify subscriber data and create efficiencies with our audience intelligence and performance optimization solutions.",
    href: "/media-agency/",
    icon: "/images/icons/industry-media.svg",
  },
  {
    title: "Education",
    description: "Empowering Learning Through Data Intelligence. Transform student data, enrollment metrics and learning outcomes into actionable insights through predictive modeling.",
    href: "/education-industry/",
    icon: "/images/icons/industry-education.svg",
  },
  {
    title: "Healthcare & Life Sciences",
    description: "Data-Driven Decisions for better outcomes. Turn siloed patient, HCP and billing data into a unified ecosystem. Our AI-powered solutions deliver timely insights and improve ROI.",
    href: "/healthcare-industry/",
    icon: "/images/icons/industry-healthcare.svg",
  },
  {
    title: "Retail",
    description: "From Shelf to Screen: Unified Retail Intelligence. Build true omni-channel insights from fragmented sales, supply chain and customer data.",
    href: "/retail-industry/",
    icon: "/images/icons/industry-retail.svg",
  },
];

const latestArticles = [
  {
    title: "How Agentic AI Is Transforming Enterprise Data Operations",
    date: "March 2026",
    category: "Article",
    thumbnail: "/images/hero/agentic-marketing.png",
    href: "/resources/?articles",
  },
  {
    title: "The Complete Guide to Salesforce Data Cloud Implementation",
    date: "February 2026",
    category: "Case Study",
    thumbnail: "/images/articles/case-study-hope.png",
    href: "/resources/?caseStudies",
  },
  {
    title: "Maximizing ROI with Marketing Measurement Analytics",
    date: "January 2026",
    category: "Webinar",
    thumbnail: "/images/articles/marketing-kpis.png",
    href: "/resources/?webinars",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative overflow-hidden py-14 md:py-20 text-white"
        style={{
          backgroundImage: "linear-gradient(to right, rgba(0,0,0,0.5), rgba(0,0,0,0.05)), url(/images/hero/hero-slide-1.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Container className="relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold leading-[1.15] md:text-4xl lg:text-[2.75rem] font-heading">
              Experience the Power of{" "}
              <span className="bg-gradient-to-r from-[#6366f1] via-[#818cf8] to-[#6366f1] bg-clip-text text-transparent">
                Unified, AI-Driven Dashboards
              </span>
            </h1>
            <p className="mt-4 max-w-lg text-base text-white/70 leading-relaxed">
              Connect data, accelerate decisions, and outpace your competition with next-generation analytics
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/data-unification/"
                className="inline-flex items-center rounded-md border-2 border-white/40 bg-transparent px-6 py-2.5 text-sm font-semibold text-white transition-all hover:border-white hover:bg-white/10"
              >
                Unify Your Data
              </a>
              <a
                href="/salesforce/"
                className="inline-flex items-center gap-2 rounded-md bg-[#3b5bdb] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#4c6ef5]"
              >
                Explore Solutions
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Stats Bar */}
      <StatsBar stats={heroStats} />

      {/* We Deliver Metrics */}
      <section className="py-16 md:py-20">
        <Container>
          <SectionHeading
            title="We Deliver Measurable Results"
            subtitle="Our solutions consistently drive tangible business outcomes for our clients."
          />
          <div className="grid gap-8 md:grid-cols-3">
            {metrics.map((metric, index) => (
              <div key={index} className="text-center flex flex-col items-center">
                <Image src={metric.icon} alt="" width={56} height={56} className="mb-4" />
                <p className="text-4xl font-bold text-primary-blue md:text-5xl font-heading">
                  {metric.value}
                </p>
                <p className="mt-2 text-lg text-text-secondary">{metric.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Trusted by Global Leaders */}
      <LogoCarousel
        title="Trusted by Global Leaders"
        logos={clientLogos}
        className="bg-light-bg"
      />

      {/* Client Testimonials */}
      <TestimonialSection testimonials={testimonials} />

      {/* Service Categories */}
      <section className="py-16 md:py-20">
        <Container>
          <SectionHeading
            title="Do More with Your Data"
            subtitle="End-to-end services spanning data foundation, unification, activation, and Salesforce."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {serviceCategories.map((category, index) => (
              <Card key={index} padding="lg" className="flex flex-col">
                <Image src={category.icon} alt="" width={48} height={48} className="mb-4" />
                <div className={`mb-3 h-1.5 w-12 rounded-full ${category.color}`} />
                <h3 className="mb-3 text-xl font-semibold text-dark-gray font-heading">
                  {category.title}
                </h3>
                <p className="mb-6 flex-1 text-sm text-text-secondary leading-relaxed">
                  {category.description}
                </p>
                <Button href={category.href} variant="outline" size="sm">
                  Learn More
                </Button>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Accelerate Time-to-Value */}
      <IconCardGrid
        title="Accelerate Time-to-Value"
        subtitle="Our pre-built accelerators help you get to value faster with proven, ready-to-deploy solutions."
        cards={accelerators}
        columns={4}
        className="bg-light-bg"
      />

      {/* Industry Verticals */}
      <section className="py-16 md:py-20">
        <Container>
          <SectionHeading
            title="Industry Expertise"
            subtitle="Deep domain knowledge across key industries, tailored to your unique challenges."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {industryVerticals.map((industry, index) => (
              <Card key={index} padding="lg" className="flex flex-col items-start">
                <Image src={industry.icon} alt="" width={44} height={44} className="mb-4" />
                <h3 className="mb-3 text-lg font-semibold text-dark-gray font-heading">
                  {industry.title}
                </h3>
                <p className="mb-6 flex-1 text-sm text-text-secondary">{industry.description}</p>
                <Button href={industry.href} variant="outline" size="sm">
                  Explore
                </Button>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Strategic Partnerships */}
      <LogoCarousel
        title="Strategic Partnerships"
        subtitle="We partner with the world's leading technology platforms."
        logos={partnerLogos}
        cardStyle
        className="bg-light-bg"
      />

      {/* Latest Resources */}
      <ArticleCardRow articles={latestArticles} />

      {/* Final CTA */}
      <CTASection
        headline="Ready to Turn Your Data Into Decisions?"
        subtitle="Schedule a call with our experts to explore how Decision Foundry can accelerate your data and AI journey."
        variant="blue"
      />
    </>
  );
}
