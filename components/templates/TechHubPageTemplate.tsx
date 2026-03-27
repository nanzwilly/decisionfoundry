import Image from "next/image";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { IconCardGrid } from "@/components/sections/IconCardGrid";
import { StakeholderBenefits } from "@/components/sections/StakeholderBenefits";
import { FAQAccordionSection } from "@/components/sections/FAQAccordion";
import { CTASection } from "@/components/sections/CTASection";
import { ValueProposition } from "@/components/sections/ValueProposition";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

export interface TechHubPageData {
  metadata: {
    title: string;
    description: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    ctaText?: string;
    image?: string;
  };
  expertise?: {
    title: string;
    description: string;
    image?: string;
  };
  whyChooseUs?: {
    sectionTitle?: string;
    items: {
      icon?: string;
      title: string;
      description: string;
    }[];
  };
  services: {
    sectionTitle?: string;
    cards: {
      icon?: string;
      title: string;
      description: string;
    }[];
  };
  stakeholders?: {
    sectionTitle?: string;
    items: {
      icon?: string;
      role: string;
      benefits: string[];
    }[];
  };
  caseStudies?: {
    sectionTitle?: string;
    studies: {
      industry: string;
      title: string;
      description: string;
    }[];
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  cta?: {
    headline?: string;
    subtitle?: string;
  };
}

interface TechHubPageTemplateProps {
  data: TechHubPageData;
}

export function TechHubPageTemplate({ data }: TechHubPageTemplateProps) {
  return (
    <>
      <HeroBanner
        headline={data.hero.headline}
        subtitle={data.hero.subtitle}
        ctaText={data.hero.ctaText || "Talk to Us"}
        ctaHref="/book-a-consultation/"
        backgroundImage={data.hero.image || "/images/hero/hero-data.png"}
        centered
      />

      {data.expertise && (
        <ValueProposition
          title={data.expertise.title}
          description={data.expertise.description}
          image={data.expertise.image}
        />
      )}

      {data.whyChooseUs && (
        <section className="py-16 md:py-20 bg-light-bg">
          <Container>
            <SectionHeading title={data.whyChooseUs.sectionTitle || "Why Choose Decision Foundry"} />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {data.whyChooseUs.items.map((item, index) => (
                <Card key={index} padding="lg" className="text-center">
                  {item.icon && (
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center">
                      <Image
                        src={item.icon}
                        alt=""
                        width={90}
                        height={90}
                        className="object-contain"
                      />
                    </div>
                  )}
                  <h3 className="mb-2 text-lg font-semibold text-dark-gray font-heading">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-secondary">{item.description}</p>
                </Card>
              ))}
            </div>
          </Container>
        </section>
      )}

      <IconCardGrid
        title={data.services.sectionTitle || "Our Services"}
        cards={data.services.cards}
        columns={3}
      />

      {data.stakeholders && (
        <StakeholderBenefits
          title={data.stakeholders.sectionTitle || "Who Benefits"}
          stakeholders={data.stakeholders.items}
        />
      )}

      {data.caseStudies && (
        <section className="py-16 md:py-20">
          <Container>
            <SectionHeading title={data.caseStudies.sectionTitle || "Client Success Stories"} />
            <div className="grid gap-6 md:grid-cols-3">
              {data.caseStudies.studies.map((study, index) => (
                <Card key={index} padding="lg">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary-blue">
                    {study.industry}
                  </span>
                  <h3 className="mt-2 mb-3 text-lg font-semibold text-dark-gray font-heading">
                    {study.title}
                  </h3>
                  <p className="text-sm text-text-secondary">{study.description}</p>
                </Card>
              ))}
            </div>
          </Container>
        </section>
      )}

      <FAQAccordionSection faqs={data.faqs} />

      <CTASection
        headline={data.cta?.headline || "Ready to Get Started?"}
        subtitle={data.cta?.subtitle}
        variant="blue"
      />
    </>
  );
}
