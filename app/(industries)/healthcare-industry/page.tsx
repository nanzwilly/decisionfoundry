import { IndustryPageTemplate } from "@/components/templates/IndustryPageTemplate";
import { data } from "@/content/industries/healthcare-industry";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: data.metadata.title,
  description: data.metadata.description,
};

export default function Page() {
  return <IndustryPageTemplate data={data} />;
}
