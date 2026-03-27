import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LogoRow } from "@/components/ui/LogoRow";
import { cn } from "@/lib/utils";

interface Logo {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

interface LogoCarouselProps {
  title?: string;
  subtitle?: string;
  logos: Logo[];
  grayscale?: boolean;
  cardStyle?: boolean;
  className?: string;
}

export function LogoCarousel({
  title,
  subtitle,
  logos,
  grayscale = true,
  cardStyle = false,
  className,
}: LogoCarouselProps) {
  return (
    <section className={cn("py-12 md:py-16", className)}>
      <Container>
        {title && <SectionHeading title={title} subtitle={subtitle} />}
        <LogoRow logos={logos} grayscale={grayscale} cardStyle={cardStyle} />
      </Container>
    </section>
  );
}
