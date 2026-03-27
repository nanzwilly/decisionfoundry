import { HeroBanner } from "@/components/sections/HeroBanner";
import { IconCardGrid } from "@/components/sections/IconCardGrid";
import { StakeholderBenefits } from "@/components/sections/StakeholderBenefits";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export interface IndustryPageData {
  metadata: {
    title: string;
    description: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    image?: string;
  };
  painPoints?: {
    sectionTitle?: string;
    cards: {
      icon?: string;
      title: string;
      description: string;
    }[];
  };
  approach: {
    sectionTitle?: string;
    pillars: {
      title: string;
      description: string;
    }[];
  };
  aiAgents?: {
    sectionTitle?: string;
    agents: {
      name: string;
      description: string;
      href: string;
    }[];
  };
  stakeholders: {
    sectionTitle?: string;
    items: {
      icon?: string;
      role: string;
      benefits: string[];
    }[];
  };
  cta?: {
    headline?: string;
    subtitle?: string;
  };
}

interface IndustryPageTemplateProps {
  data: IndustryPageData;
}

export function IndustryPageTemplate({ data }: IndustryPageTemplateProps) {
  return (
    <>
      <HeroBanner
        headline={data.hero.headline}
        subtitle={data.hero.subtitle}
        ctaText="Talk to Us"
        ctaHref="/book-a-consultation/"
        backgroundImage={data.hero.image || "/images/hero/hero-marketing.png"}
        centered
      />

      {data.painPoints && (
        <IconCardGrid
          title={data.painPoints.sectionTitle || "The Challenges You Face"}
          cards={data.painPoints.cards}
          columns={data.painPoints.cards.length <= 4 ? 4 : 3}
        />
      )}

      {/* 4-Pillar Approach */}
      <section className="py-16 md:py-20 bg-light-bg">
        <Container>
          <SectionHeading
            title={data.approach.sectionTitle || "Our Approach"}
            subtitle="A proven methodology tailored to your industry."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {data.approach.pillars.map((pillar, index) => (
              <Card key={index} padding="lg" className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-blue text-white font-bold text-lg">
                  {index + 1}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-dark-gray font-heading">
                  {pillar.title}
                </h3>
                <p className="text-sm text-text-secondary">{pillar.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* AI Agents Showcase */}
      {data.aiAgents && (
        <section className="py-16 md:py-20">
          <Container>
            <SectionHeading
              title={data.aiAgents.sectionTitle || "AI Agents for Your Industry"}
              subtitle="Purpose-built AI solutions to automate and accelerate your workflows."
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {data.aiAgents.agents.map((agent, index) => (
                <Card key={index} padding="lg" className="flex flex-col">
                  <h3 className="mb-2 text-lg font-semibold text-dark-gray font-heading">
                    {agent.name}
                  </h3>
                  <p className="mb-4 flex-1 text-sm text-text-secondary">{agent.description}</p>
                  <Button href={agent.href} variant="outline" size="sm">
                    Learn More
                  </Button>
                </Card>
              ))}
            </div>
          </Container>
        </section>
      )}

      <StakeholderBenefits
        title={data.stakeholders.sectionTitle || "Who Benefits"}
        stakeholders={data.stakeholders.items}
      />

      <CTASection
        headline={data.cta?.headline || "Ready to Transform Your Industry?"}
        subtitle={data.cta?.subtitle}
        variant="blue"
      />
    </>
  );
}
