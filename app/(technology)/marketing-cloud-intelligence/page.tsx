import { TechHubPageTemplate } from "@/components/templates/TechHubPageTemplate";
import { data } from "@/content/technology/marketing-cloud-intelligence";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: data.metadata.title,
  description: data.metadata.description,
};

export default function Page() {
  return <TechHubPageTemplate data={data} />;
}
