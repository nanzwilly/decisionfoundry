import { ServicePageTemplate } from "@/components/templates/ServicePageTemplate";
import { data } from "@/content/services/data-security-and-governance";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: data.metadata.title,
  description: data.metadata.description,
};

export default function Page() {
  return <ServicePageTemplate data={data} />;
}
