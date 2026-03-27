import { Metadata } from "next";
import Image from "next/image";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { StatsBar } from "@/components/sections/StatsBar";
import { FAQAccordionSection } from "@/components/sections/FAQAccordion";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Salesforce Services | Decision Foundry",
  description:
    "Your dedicated Salesforce transformation partner. From Sales Cloud to Agentforce, our 85+ certified experts help enterprise teams unify data, automate processes, and make smarter decisions.",
};

const stats = [
  { value: "85+", label: "Salesforce Certifications" },
  { value: "800+", label: "Projects Delivered" },
  { value: "10+", label: "Years in Business" },
  { value: "4.8/5", label: "Client Satisfaction" },
];

const services = [
  {
    title: "Sales & Service Cloud",
    icon: "/images/salesforce/vector-sales.png",
    description:
      "Streamline your revenue engine and customer success operations. We configure Sales Cloud for pipeline visibility, Service Cloud for faster resolution, Experience Cloud for partner portals, and CPQ for error-free quoting.",
    offerings: ["Sales Cloud", "Service Cloud", "Experience Cloud", "CPQ"],
    engagements: ["Implementation", "Integration", "Managed Services"],
  },
  {
    title: "Marketing Cloud Suite",
    icon: "/images/salesforce/email-marketing.png",
    description:
      "Orchestrate every customer moment across email, mobile, advertising, and web. We build connected marketing journeys powered by unified data.",
    offerings: ["Marketing Cloud", "MC Intelligence", "Pardot", "MC Engagement", "MC Personalization"],
    engagements: ["Implementation", "Integration", "Managed Services"],
  },
  {
    title: "Data Cloud & AI",
    icon: "/images/salesforce/data-cloud-ai.png",
    description:
      "Break down data silos with Salesforce Data Cloud as your unified data foundation, then activate that intelligence with Agentforce AI agents.",
    offerings: ["Data Cloud", "Agentforce", "Einstein AI"],
    engagements: ["Implementation", "Integration", "Managed Services"],
  },
];

const engagementModels = [
  {
    title: "Salesforce Implementation",
    subtitle: "From Scratch",
    items: [
      "Requirements Discovery",
      "Data Modelling & Architecture",
      "Org Configuration & Custom Dev",
      "Data Migration",
      "User Training & Adoption",
      "Go-Live Support",
    ],
  },
  {
    title: "Salesforce Integration",
    subtitle: "Connect Everything",
    items: [
      "API Architecture Design",
      "Middleware & ETL Pipelines",
      "Real-Time Sync Configuration",
      "Error Monitoring & Alerting",
      "Integration Documentation",
    ],
  },
  {
    title: "Salesforce Managed Services",
    subtitle: "Ongoing Support",
    items: [
      "Dedicated Admin Support",
      "Monthly Enhancement Cycles",
      "Performance Monitoring",
      "Release Management",
      "User Support Desk",
      "Quarterly Roadmap Reviews",
    ],
  },
];

const whyChooseDF = [
  {
    icon: "/images/salesforce/crest-premier.webp",
    title: "Crest & Premier Status",
    description:
      "The highest Salesforce partner tier, earned through consistent delivery excellence and customer success.",
  },
  {
    icon: "/images/salesforce/data-first.webp",
    title: "Data-First Approach",
    description:
      "Every implementation designed with data strategy at its core.",
  },
  {
    icon: "/images/salesforce/full-ecosystem.webp",
    title: "Full Ecosystem Coverage",
    description:
      "Complete Salesforce stack implementation and management.",
  },
  {
    icon: "/images/salesforce/ai-ready.webp",
    title: "AI-Ready Architecture",
    description:
      "Orgs designed with Agentforce and Einstein AI as first-class citizens.",
  },
];

const faqs = [
  {
    question: "What Salesforce clouds do you specialize in?",
    answer:
      "We specialize in Sales Cloud, Service Cloud, Marketing Cloud (including Account Engagement, Marketing Cloud Engagement, and Intelligence), Data Cloud, Experience Cloud, CPQ, and Agentforce. Our 85+ certifications span the full Salesforce ecosystem.",
  },
  {
    question: "How long does a typical Salesforce implementation take?",
    answer:
      "Implementation timelines vary based on complexity. A focused Sales Cloud or Service Cloud project can take 6-10 weeks, while multi-cloud implementations with integrations typically range from 3-6 months. We always start with a discovery phase to provide an accurate timeline.",
  },
  {
    question: "Do you offer ongoing support after go-live?",
    answer:
      "Absolutely. Our Managed Services model provides dedicated admin support, monthly enhancement cycles, performance monitoring, release management, a user support desk, and quarterly roadmap reviews to ensure your Salesforce org continues to evolve with your business.",
  },
  {
    question: "What makes Decision Foundry different from other Salesforce partners?",
    answer:
      "Our data-first approach sets us apart. As both data engineers and Salesforce specialists, we don't just configure your CRM — we architect complete customer intelligence ecosystems. Combined with our Crest partner status and 800+ projects delivered, we bring unmatched depth to every engagement.",
  },
  {
    question: "Can you integrate Salesforce with our existing tech stack?",
    answer:
      "Yes. Integration is one of our core competencies. We design API architectures, build middleware and ETL pipelines, configure real-time sync, and set up error monitoring. We work with platforms like Snowflake, Databricks, Tableau, and many more.",
  },
];

export default function SalesforcePage() {
  return (
    <>
      {/* Hero */}
      <HeroBanner
        headline="Your Dedicated Salesforce Transformation Partner"
        subtitle="We don't just implement Salesforce — we architect complete customer intelligence ecosystems. From Sales Cloud to Agentforce, from Marketing Cloud to Data Cloud, our 85+ certified experts help enterprise teams unify their data, automate their processes, and make smarter decisions at every level."
        ctaText="Talk to a Salesforce Expert"
        ctaHref="/book-a-consultation/"
        secondaryCtaText="Book a Free Assessment"
        secondaryCtaHref="/book-a-consultation/"
        sideImage="/images/hero/salesforce-service.jpg"
        sideImageAlt="Salesforce Services"
      />

      {/* Stats */}
      <StatsBar stats={stats} />

      {/* Partner Tier */}
      <section className="py-12 md:py-16 bg-light-bg">
        <Container className="text-center">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary-blue">
            Official Implementation & Integration Partner
          </h2>
          <div className="mx-auto mt-6 max-w-2xl">
            <Image
              src="/images/salesforce/partner-tier.jpg"
              alt="Salesforce Partner Tiers"
              width={858}
              height={293}
              className="rounded-lg shadow-md w-full"
            />
          </div>
        </Container>
      </section>

      {/* Service Overview */}
      <section className="py-16 md:py-20">
        <Container>
          <SectionHeading
            title="Every Salesforce Cloud. One Expert Partner."
            subtitle="End-to-end Salesforce solutions across the full platform ecosystem."
          />
          <div className="grid gap-8 lg:grid-cols-3">
            {services.map((service, index) => (
              <Card key={index} padding="lg" className="flex flex-col">
                <Image
                  src={service.icon}
                  alt=""
                  width={55}
                  height={54}
                  className="mb-4"
                />
                <h3 className="mb-3 text-xl font-semibold text-dark-gray font-heading">
                  {service.title}
                </h3>
                <p className="mb-4 text-sm text-text-secondary leading-relaxed">
                  {service.description}
                </p>
                <div className="mb-4 flex flex-wrap gap-2">
                  {service.offerings.map((offering) => (
                    <span
                      key={offering}
                      className="rounded-full bg-primary-blue/10 px-3 py-1 text-xs font-medium text-primary-blue"
                    >
                      {offering}
                    </span>
                  ))}
                </div>
                <div className="mt-auto border-t border-gray-100 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-2">Engagement Types</p>
                  <div className="flex flex-wrap gap-2">
                    {service.engagements.map((eng) => (
                      <span
                        key={eng}
                        className="rounded-full border border-gray-200 px-3 py-1 text-xs text-text-secondary"
                      >
                        {eng}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Engagement Models */}
      <section className="py-16 md:py-20 bg-light-bg">
        <Container>
          <SectionHeading
            title="Three Ways to Engage"
            subtitle="Choose the engagement model that fits your needs — or combine them."
          />
          <div className="grid gap-8 lg:grid-cols-3">
            {engagementModels.map((model, index) => (
              <Card key={index} padding="lg" className="flex flex-col">
                <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary-blue">
                  {model.subtitle}
                </div>
                <h3 className="mb-4 text-xl font-semibold text-dark-gray font-heading">
                  {model.title}
                </h3>
                <ul className="flex-1 space-y-2">
                  {model.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-text-secondary"
                    >
                      <span className="mt-1 block h-1.5 w-1.5 shrink-0 rounded-full bg-primary-blue" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Why Choose DF */}
      <section className="py-16 md:py-20">
        <Container>
          <SectionHeading
            title="Why Choose Decision Foundry as Your Salesforce Partner?"
            subtitle="What sets us apart."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {whyChooseDF.map((item, index) => (
              <Card key={index} padding="lg" className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center">
                  <Image
                    src={item.icon}
                    alt=""
                    width={65}
                    height={65}
                    className="object-contain"
                  />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-dark-gray font-heading">
                  {item.title}
                </h3>
                <p className="text-sm text-text-secondary">{item.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Customer Quote */}
      <section className="py-16 md:py-20 bg-primary-blue text-white">
        <Container className="text-center">
          <blockquote className="mx-auto max-w-3xl">
            <p className="text-xl font-medium leading-relaxed md:text-2xl italic">
              &ldquo;Decision Foundry transformed how our marketing and sales
              teams share data. For the first time, we have a true 360&deg; view
              of every account &mdash; and Salesforce is the nerve centre of
              everything we do.&rdquo;
            </p>
            <footer className="mt-6 text-sm text-white/80">
              &mdash; Senior VP of Revenue Operations, Enterprise B2B SaaS
            </footer>
          </blockquote>
        </Container>
      </section>

      {/* FAQ */}
      <FAQAccordionSection faqs={faqs} />

      {/* CTA */}
      <CTASection
        headline="Ready to Transform Your Salesforce Experience?"
        subtitle="Book a free assessment with our Salesforce experts and discover what's possible."
        ctaText="Book a Free Assessment"
        variant="dark"
      />
    </>
  );
}
