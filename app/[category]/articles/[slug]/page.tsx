import { notFound } from "next/navigation";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { SmallContactForm } from "@/components/layout/SmallContactForm";
import { resources, findResourceByHref } from "@/content/resources";
import { getArticle } from "@/content/articles";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateStaticParams() {
  return resources
    .filter((r) => r.type === "articles")
    .map((r) => {
      const parts = r.href.split("/").filter(Boolean);
      // pattern: /[category]/articles/[slug]/
      return { category: parts[0], slug: parts[2] };
    });
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const href = `/${category}/articles/${slug}/`;
  const resource = findResourceByHref(href);
  if (!resource) return { title: "Article Not Found" };
  return {
    title: `${resource.title} - Decision Foundry`,
    description: resource.description || `${resource.title} — an article from Decision Foundry.`,
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { category, slug } = await params;
  const href = `/${category}/articles/${slug}/`;
  const resource = findResourceByHref(href);

  if (!resource) notFound();

  const article = getArticle(slug);

  return (
    <>
      <HeroBanner
        headline={article?.title || resource.title}
        subtitle={article?.subtitle || resource.category}
        ctaText=""
        centered
      />

      <article className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            {/* Meta */}
            <div className="mb-8 flex flex-wrap items-center gap-3">
              <Badge>{article?.category || resource.category}</Badge>
              <Badge>Article</Badge>
              {(article?.date || resource.date) && (
                <span className="text-sm text-text-light">
                  {article?.date || resource.date}
                </span>
              )}
              {article?.author && (
                <span className="text-sm text-text-light">
                  By {article.author}
                </span>
              )}
            </div>

            {article ? (
              <div className="prose-custom">
                {article.sections.map((section, i) => (
                  <section key={i} className="mb-10">
                    {section.heading && (
                      <h2 className="mb-4 text-2xl font-bold text-dark-gray">
                        {section.heading}
                      </h2>
                    )}
                    <div className="space-y-4">
                      {section.content.map((paragraph, j) => (
                        <p
                          key={j}
                          className="text-text-secondary leading-relaxed"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}

                {article.takeaways && article.takeaways.length > 0 && (
                  <section className="mt-12 rounded-lg bg-primary/5 p-8">
                    <h2 className="mb-4 text-xl font-bold text-dark-gray">
                      Key Takeaways
                    </h2>
                    <ul className="space-y-3">
                      {article.takeaways.map((t, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="mt-1 text-primary">✓</span>
                          <span className="text-text-secondary leading-relaxed">
                            {t}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            ) : (
              <div className="rounded-lg border border-border bg-light-bg p-8 text-center">
                <h2 className="mb-4 text-xl font-semibold text-dark-gray">
                  Content Coming Soon
                </h2>
                <p className="text-text-secondary">
                  This article is being migrated. Full content will be available
                  shortly.
                </p>
              </div>
            )}
          </div>
        </Container>
      </article>

      <SmallContactForm />
    </>
  );
}
