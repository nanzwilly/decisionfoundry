import { notFound } from "next/navigation";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { SmallContactForm } from "@/components/layout/SmallContactForm";
import { resources, findResourceByHref } from "@/content/resources";
import { getPodcastBySlug } from "@/content/podcasts";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ series: string; episode: string }>;
}

export async function generateStaticParams() {
  return resources
    .filter((r) => r.type === "podcasts")
    .map((r) => {
      const parts = r.href.split("/").filter(Boolean);
      // pattern: /podcast/[series]/[episode]/
      return { series: parts[1], episode: parts[2] };
    });
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { series, episode } = await params;
  const href = `/podcast/${series}/${episode}/`;
  const resource = findResourceByHref(href);
  const podcastData = getPodcastBySlug(episode);
  if (!resource) return { title: "Podcast Not Found" };
  return {
    title: `${podcastData?.title ?? resource.title} - Decision Foundry`,
    description:
      podcastData?.description ??
      resource.description ??
      `${resource.title} — a podcast episode from Decision Foundry.`,
  };
}

export default async function PodcastPage({ params }: PageProps) {
  const { series, episode } = await params;
  const href = `/podcast/${series}/${episode}/`;
  const resource = findResourceByHref(href);

  if (!resource) notFound();

  const podcastData = getPodcastBySlug(episode);

  return (
    <>
      <HeroBanner
        headline={podcastData?.title ?? resource.title}
        subtitle={podcastData?.series ?? resource.category}
        ctaText=""
        centered
      />

      <section className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            {/* Badges & meta */}
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <Badge>{podcastData?.series ?? resource.category}</Badge>
              <Badge>Podcast</Badge>
              {podcastData?.date && (
                <span className="text-sm text-text-light">{podcastData.date}</span>
              )}
              {podcastData?.episodeNumber && (
                <span className="text-sm text-text-light">
                  Episode {podcastData.episodeNumber}
                </span>
              )}
            </div>

            {podcastData ? (
              <>
                {/* Description */}
                <p className="mb-8 text-lg leading-relaxed text-text-secondary">
                  {podcastData.description}
                </p>

                {/* Speakers */}
                {(podcastData.hosts.length > 0 || podcastData.guests.length > 0) && (
                  <div className="mb-10 rounded-lg border border-border bg-light-bg p-6">
                    <h2 className="mb-4 text-lg font-semibold text-dark-gray">
                      Speakers
                    </h2>
                    <div className="space-y-3">
                      {podcastData.hosts.map((h: { name: string; role: string; bio?: string }) => (
                        <div key={h.name}>
                          <span className="font-medium text-dark-gray">{h.name}</span>
                          <span className="text-text-secondary"> &mdash; {h.role}</span>
                          {h.bio && (
                            <p className="mt-1 text-sm text-text-light">{h.bio}</p>
                          )}
                        </div>
                      ))}
                      {podcastData.guests.map((g) => (
                        <div key={g.name}>
                          <span className="font-medium text-dark-gray">{g.name}</span>
                          <span className="text-text-secondary"> — {g.role}</span>
                          {g.bio && (
                            <p className="mt-1 text-sm text-text-light">{g.bio}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Content sections */}
                {podcastData.sections.map((section, idx) => (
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
