import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

interface Stakeholder {
  role: string;
  icon?: string;
  benefits: string[];
}

interface StakeholderBenefitsProps {
  title?: string;
  subtitle?: string;
  stakeholders: Stakeholder[];
  className?: string;
}

export function StakeholderBenefits({
  title = "Why It Matters",
  subtitle,
  stakeholders,
  className,
}: StakeholderBenefitsProps) {
  return (
    <section className={cn("py-16 md:py-20 bg-light-bg", className)}>
      <Container>
        <SectionHeading title={title} subtitle={subtitle} />
        <div className="grid gap-6 md:grid-cols-3">
          {stakeholders.map((stakeholder, index) => (
            <Card key={index} padding="lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-blue/10">
                <svg className="h-6 w-6 text-primary-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="mb-4 text-lg font-semibold text-dark-gray font-heading">
                {stakeholder.role}
              </h3>
              <ul className="space-y-2">
                {stakeholder.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                    <svg className="h-5 w-5 shrink-0 text-primary-blue mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {benefit}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
