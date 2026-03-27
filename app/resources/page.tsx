"use client";

import { useState, useMemo } from "react";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tabs } from "@/components/ui/Tabs";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { Button } from "@/components/ui/Button";
import { resources, getThumbnail } from "@/content/resources";

const tabs = [
  { label: "All", value: "all" },
  { label: "Articles", value: "articles" },
  { label: "Case Studies", value: "case-studies" },
  { label: "Webinars", value: "webinars" },
  { label: "Press & Media", value: "press" },
  { label: "Podcasts", value: "podcasts" },
];

const ITEMS_PER_PAGE = 9;

export default function ResourcesPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const filteredResources = useMemo(() => {
    if (activeTab === "all") return resources;
    return resources.filter((r) => r.type === activeTab);
  }, [activeTab]);

  const visibleResources = filteredResources.slice(0, visibleCount);
  const hasMore = visibleCount < filteredResources.length;

  function handleTabChange(value: string) {
    setActiveTab(value);
    setVisibleCount(ITEMS_PER_PAGE);
  }

  return (
    <>
      {/* Hero */}
      <HeroBanner
        headline="Resources"
        subtitle="Decision Foundry's designated location for housing Marketing Cloud articles, webinars, and white papers including Tableau, Datorama, Tableau CRMA, MuleSoft, Journey and Email."
        ctaText=""
        centered
      />

      {/* Resources Grid */}
      <section className="py-16 md:py-20">
        <Container>
          <SectionHeading
            title="Explore Our Content"
            subtitle="Filter by type to find exactly what you need."
          />

          {/* Tabs */}
          <div className="mb-10 flex justify-center">
            <Tabs
              tabs={tabs}
              defaultValue="all"
              onChange={handleTabChange}
            />
          </div>

          {/* Grid */}
          {visibleResources.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleResources.map((resource, index) => (
                <ArticleCard
                  key={index}
                  title={resource.title}
                  date={resource.date}
                  category={resource.category}
                  href={resource.href}
                  thumbnail={getThumbnail(resource)}
                />
              ))}
            </div>
          ) : (
            <div className="py-12 text-center">
              <p className="text-lg text-text-secondary">
                No resources found for this category. Check back soon!
              </p>
            </div>
          )}

          {/* Load More */}
          {hasMore && (
            <div className="mt-10 text-center">
              <Button
                variant="outline"
                size="lg"
                onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
              >
                Load More
              </Button>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
