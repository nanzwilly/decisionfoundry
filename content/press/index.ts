import { data as crestPartner } from "./decision-foundry-crest-partner-salesforce";
import { data as deiStatement } from "./dei-statement";

export const pressReleases: Record<string, typeof crestPartner> = {
  "decision-foundry-crest-partner-salesforce": crestPartner,
  "dei-statement": deiStatement,
};

export function getPressBySlug(slug: string) {
  return pressReleases[slug] ?? null;
}

export function getAllPressSlugs() {
  return Object.keys(pressReleases);
}
