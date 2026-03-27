import { notFound } from "next/navigation";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { SmallContactForm } from "@/components/layout/SmallContactForm";
import { resources, findResourceByHref } from "@/content/resources";
import { getCaseStudy } from "@/content/case-studies";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateStaticParams() {
  return resources
    .filter((r) => r.type === "case-studies")
    .map((r) => {
      const parts = r.href.split("/").filter(Boolean);
      return { category: parts[0], slug: parts[2] };
    });
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const href = `/${category}/customer-success-story/${slug}/`;
  const resource = findResourceByHref(href);
  if (!resource) return { title: "Case Study Not Found" };
  return {
    title: `${resource.title} - Decision Foundry`,
    description: resource.description || `${resource.title} — a customer success story from Decision Foundry.`,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { category, slug } = await params;
  const href = `/${category}/customer-success-story/${slug}/`;
  const resource = findResourceByHref(href);

  if (!resource) notFound();

  const caseStudy = getCaseStudy(slug);

  return (
    <>
      <HeroBanner
        headline={caseStudy?.title || resource.title}
        subtitle={caseStudy?.industry || resource.category}
        ctaText=""
        centered
      />

      <section className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-4xl">
            {/* Meta badges */}
            <div className="mb-8 flex flex-wrap items-center gap-3">
              <Badge>{caseStudy?.industry || resource.category}</Badge>
              <Badge>Case Study</Badge>
              {caseStudy?.platforms.map((p) => (
                <Badge key={p}>{p}</Badge>
              ))}
              {resource.date && (
                <span className="text-sm text-text-light">{resource.date}</span>
              )}
            </div>

            {caseStudy ? (
              <>
                {/* Metrics bar */}
                {caseStudy.metrics.length > 0 && (
                  <div className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-3">
                    {caseStudy.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-lg border border-border bg-light-bg p-6 text-center"
                      >
                        <div className="text-3xl font-bold text-primary">{m.value}</div>
                        <div className="mt-1 text-sm text-text-secondary">{m.label}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Challenge */}
                <div className="mb-12">
                  <h2 className="mb-4 text-2xl font-bold text-dark-gray">The Challenge</h2>
                  <div className="space-y-3">
                    {caseStudy.challenge.map((p, i) => (
                      <p key={i} className="text-text-secondary leading-relaxed">{p}</p>
                    ))}
                  </div>
                </div>

                {/* Solution */}
                <div className="mb-12">
                  <h2 className="mb-6 text-2xl font-bold text-dark-gray">The Solution</h2>
                  <div className="space-y-6">
                    {caseStudy.solution.map((s) => (
                      <div key={s.heading} className="rounded-lg border border-border p-6">
                        <h3 className="mb-2 text-lg font-semibold text-dark-gray">{s.heading}</h3>
                        <p className="text-text-secondary leading-relaxed">{s.content}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Results */}
                <div className="mb-12">
                  <h2 className="mb-4 text-2xl font-bold text-dark-gray">Results & Impact</h2>
                  <ul className="space-y-3">
                    {caseStudy.results.map((r, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                        <span className="text-text-secondary leading-relaxed">{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Testimonial */}
                {caseStudy.testimonial && (
                  <div className="mb-12 rounded-lg bg-primary/5 p-8">
                    <blockquote className="text-lg italic text-dark-gray leading-relaxed">
                      &ldquo;{caseStudy.testimonial.quote}&rdquo;
                    </blockquote>
                    <p className="mt-4 font-semibold text-primary">
                      — {caseStudy.testimonial.author}
                    </p>
                  </div>
                )}

                {/* Key Takeaways */}
                {caseStudy.keyTakeaways.length > 0 && (
                  <div className="mb-12">
                    <h2 className="mb-4 text-2xl font-bold text-dark-gray">Key Takeaways</h2>
                    <ul className="space-y-3">
                      {caseStudy.keyTakeaways.map((t, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="mt-1 text-primary">✓</span>
                          <span className="text-text-secondary leading-relaxed">{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <div className="rounded-lg border border-border bg-light-bg p-8 text-center">
                <h2 className="mb-4 text-xl font-semibold text-dark-gray">
                  Content Coming Soon
                </h2>
                <p className="text-text-secondary">
                  This case study is being migrated. Full content will be available shortly.
                </p>
              </div>
            )}
          </div>
        </Container>
      </section>

      <SmallContactForm />
    </>
  );
}
