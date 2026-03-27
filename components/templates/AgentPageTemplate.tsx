import { HeroBanner } from "@/components/sections/HeroBanner";
import { IconCardGrid } from "@/components/sections/IconCardGrid";
import { StakeholderBenefits } from "@/components/sections/StakeholderBenefits";
import { CTASection } from "@/components/sections/CTASection";

export interface AgentPageData {
  metadata: {
    title: string;
    description: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    image?: string;
  };
  features: {
    sectionTitle?: string;
    cards: {
      icon?: string;
      title: string;
      description: string;
    }[];
  };
  audiences: {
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

interface AgentPageTemplateProps {
  data: AgentPageData;
}

export function AgentPageTemplate({ data }: AgentPageTemplateProps) {
  return (
    <>
      <HeroBanner
        headline={data.hero.headline}
        subtitle={data.hero.subtitle}
        ctaText="Learn More"
        ctaHref="/book-a-consultation/"
        backgroundImage={data.hero.image || "/images/hero/hero-slide-2.png"}
        centered
      />

      <IconCardGrid
        title={data.features.sectionTitle || "Key Features"}
        cards={data.features.cards}
        columns={data.features.cards.length <= 4 ? 4 : 3}
      />

      <StakeholderBenefits
        title={data.audiences.sectionTitle || "Who Benefits"}
        stakeholders={data.audiences.items}
      />

      <CTASection
        headline={data.cta?.headline || "See It in Action"}
        subtitle={data.cta?.subtitle || "Schedule a demo to experience how this AI agent can transform your workflows."}
        variant="blue"
      />
    </>
  );
}
