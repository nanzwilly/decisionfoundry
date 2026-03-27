import { notFound } from "next/navigation";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { SmallContactForm } from "@/components/layout/SmallContactForm";
import { resources, findResourceByHref } from "@/content/resources";
import { getPressBySlug } from "@/content/press";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return resources
    .filter((r) => r.type === "press")
    .map((r) => {
      const parts = r.href.split("/").filter(Boolean);
      // pattern: /press/[slug]/
      return { slug: parts[1] };
    });
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const href = `/press/${slug}/`;
  const resource = findResourceByHref(href);
  const pressData = getPressBySlug(slug);
  if (!resource) return { title: "Press Release Not Found" };
  return {
    title: `${pressData?.title ?? resource.title} - Decision Foundry`,
    description:
      resource.description ??
      `${pressData?.title ?? resource.title} — press from Decision Foundry.`,
  };
}

export default async function PressPage({ params }: PageProps) {
  const { slug } = await params;
  const href = `/press/${slug}/`;
  const resource = findResourceByHref(href);

  if (!resource) notFound();

  const pressData = getPressBySlug(slug);

  return (
    <>
      <HeroBanner
        headline={pressData?.title ?? resource.title}
        subtitle="Press"
        ctaText=""
        centered
      />

      <section className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <Badge>Press</Badge>
              {(pressData?.date || resource.date) && (
                <span className="text-sm text-text-light">
                  {pressData?.date ?? resource.date}
                </span>
              )}
            </div>

            {pressData ? (
              <>
                {pressData.sections.map((section, idx) => (
                  <div key={idx} className="mb-8">
                    {section.heading && (
                      <h2 className="mb-4 text-xl font-semibold text-dark-gray">
                        {section.heading}
                      </h2>
                    )}
                    {section.content.length === 1 ? (
                      <p className="leading-relaxed text-text-secondary">
                        {section.content[0]}
                      </p>
                    ) : (
                      <ul className="list-disc space-y-2 pl-5 text-text-secondary">
                        {section.content.map((item, i) => (
                          <li key={i} className="leading-relaxed">
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </>
            ) : (
              <div className="rounded-lg border border-border bg-light-bg p-8 text-center">
                <h2 className="mb-4 text-xl font-semibold text-dark-gray">
                  Content Coming Soon
                </h2>
                <p className="text-text-secondary">
                  This page is being migrated. Full content will be available shortly.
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
