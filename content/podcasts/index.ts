import { data as whatIsMarketingCloudIntelligence } from "./what-is-marketing-cloud-intelligence";
import { data as unmapped } from "./unmapped";
import { data as underTheHood } from "./under-the-hood";
import { data as beyondTheDashboard } from "./beyond-the-dashboard";

export interface PodcastData {
  title: string;
  series: string;
  episodeNumber?: number;
  date?: string;
  description: string;
  hosts: { name: string; role: string; bio?: string }[];
  guests: { name: string; role: string; bio?: string }[];
  sections: { heading: string; content: string[] }[];
}

export const podcasts: Record<string, PodcastData> = {
  "what-is-marketing-cloud-intelligence": whatIsMarketingCloudIntelligence,
  unmapped,
  "under-the-hood": underTheHood,
  "beyond-the-dashboard": beyondTheDashboard,
};

export function getPodcastBySlug(slug: string): PodcastData | null {
  return podcasts[slug] ?? null;
}

export function getAllPodcastSlugs() {
  return Object.keys(podcasts);
}
