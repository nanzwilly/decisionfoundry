import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface CTASectionProps {
  headline?: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  variant?: "dark" | "blue" | "light";
  className?: string;
}

const variantClasses = {
  dark: "bg-dark-gray text-white",
  blue: "bg-primary-blue text-white",
  light: "bg-light-bg text-dark-gray",
};

export function CTASection({
  headline = "Schedule a call to get started",
  subtitle,
  ctaText = "Book a Consultation",
  ctaHref = "/book-a-consultation/",
  variant = "dark",
  className,
}: CTASectionProps) {
  return (
    <section className={cn("py-16 md:py-20", variantClasses[variant], className)}>
      <Container className="text-center">
        <h2 className="text-3xl font-bold md:text-4xl font-heading">{headline}</h2>
        {subtitle && (
          <p
            className={cn(
              "mx-auto mt-4 max-w-2xl text-lg",
              variant === "light" ? "text-text-secondary" : "text-white/80"
            )}
          >
            {subtitle}
          </p>
        )}
        <div className="mt-8">
          <Button
            href={ctaHref}
            variant={variant === "light" ? "primary" : "white"}
            size="lg"
          >
            {ctaText}
          </Button>
        </div>
      </Container>
    </section>
  );
}
