import { Container } from "@/components/ui/Container";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface Article {
  title: string;
  date?: string;
  category?: string;
  thumbnail?: string;
  href: string;
}

interface ArticleCardRowProps {
  title?: string;
  subtitle?: string;
  articles: Article[];
  showViewAll?: boolean;
  viewAllHref?: string;
  className?: string;
}

export function ArticleCardRow({
  title = "Insights and Resources",
  subtitle,
  articles,
  showViewAll = true,
  viewAllHref = "/resources/",
  className,
}: ArticleCardRowProps) {
  return (
    <section className={cn("py-16 md:py-20", className)}>
      <Container>
        <SectionHeading title={title} subtitle={subtitle} />
        <div className="grid gap-6 md:grid-cols-3">
          {articles.map((article, index) => (
            <ArticleCard key={index} {...article} />
          ))}
        </div>
        {showViewAll && (
          <div className="mt-10 text-center">
            <Button href={viewAllHref} variant="outline">
              Explore All Resources
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
