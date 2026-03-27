import { HeroBanner } from "@/components/sections/HeroBanner";
import { IconCardGrid } from "@/components/sections/IconCardGrid";
import { StakeholderBenefits } from "@/components/sections/StakeholderBenefits";
import { ArticleCardRow } from "@/components/sections/ArticleCardRow";
import { CTASection } from "@/components/sections/CTASection";
import { ValueProposition } from "@/components/sections/ValueProposition";

export interface ServicePageData {
  metadata: {
    title: string;
    description: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    description?: string;
    ctaText?: string;
    ctaHref?: string;
    image?: string;
  };
  valueProposition?: {
    title: string;
    description: string;
    image?: string;
  };
  deliverables: {
    sectionTitle?: string;
    cards: {
      icon?: string;
      title: string;
      description: string;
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
  articles?: {
    title: string;
    date?: string;
    category?: string;
    href: string;
  }[];
  cta?: {
    headline?: string;
    subtitle?: string;
  };
}

interface ServicePageTemplateProps {
  data: ServicePageData;
}

export function ServicePageTemplate({ data }: ServicePageTemplateProps) {
  return (
    <>
      <HeroBanner
        headline={data.hero.headline}
        subtitle={data.hero.description ? data.hero.subtitle : undefined}
        description={data.hero.description || data.hero.subtitle}
        ctaText={data.hero.ctaText || "Talk to Us"}
        ctaHref={data.hero.ctaHref || "/book-a-consultation/"}
        backgroundImage={data.hero.image || "/images/hero/hero-slide-1.png"}
        centered
      />

      {data.valueProposition && (
        <ValueProposition
          title={data.valueProposition.title}
          description={data.valueProposition.description}
          image={data.valueProposition.image || data.hero.image}
        />
      )}

      <IconCardGrid
        title={data.deliverables.sectionTitle || "What We Deliver"}
        cards={data.deliverables.cards}
        columns={data.deliverables.cards.length <= 4 ? 4 : 3}
      />

      <StakeholderBenefits
        title={data.stakeholders.sectionTitle || "Why It Matters"}
        stakeholders={data.stakeholders.items}
      />

      {data.articles && data.articles.length > 0 && (
        <ArticleCardRow articles={data.articles} />
      )}

      <CTASection
        headline={data.cta?.headline || "Schedule a call to get started"}
        subtitle={data.cta?.subtitle}
        variant="blue"
      />
    </>
  );
}
