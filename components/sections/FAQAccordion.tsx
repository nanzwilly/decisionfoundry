import { Container } from "@/components/ui/Container";
import { Accordion } from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

interface FAQ {
  question: string;
  answer: string;
}

interface FAQAccordionSectionProps {
  title?: string;
  subtitle?: string;
  faqs: FAQ[];
  className?: string;
}

export function FAQAccordionSection({
  title = "Frequently Asked Questions",
  subtitle,
  faqs,
  className,
}: FAQAccordionSectionProps) {
  return (
    <section className={cn("py-16 md:py-20", className)}>
      <Container className="max-w-3xl">
        <SectionHeading title={title} subtitle={subtitle} />
        <Accordion items={faqs} />
      </Container>
    </section>
  );
}
