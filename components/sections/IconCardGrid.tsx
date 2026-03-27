import { Container } from "@/components/ui/Container";
import { IconCard } from "@/components/ui/IconCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

interface IconCardItem {
  icon?: string;
  title: string;
  description: string;
}

interface IconCardGridProps {
  title?: string;
  subtitle?: string;
  cards: IconCardItem[];
  columns?: 2 | 3 | 4 | 5;
  className?: string;
}

const columnClasses = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  5: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
};

export function IconCardGrid({
  title,
  subtitle,
  cards,
  columns = 3,
  className,
}: IconCardGridProps) {
  return (
    <section className={cn("py-16 md:py-20", className)}>
      <Container>
        {title && <SectionHeading title={title} subtitle={subtitle} />}
        <div className={cn("grid gap-6", columnClasses[columns])}>
          {cards.map((card, index) => (
            <IconCard
              key={index}
              icon={card.icon}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
