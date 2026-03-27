import { ServicePageTemplate } from "@/components/templates/ServicePageTemplate";
import { data } from "@/content/services/customer-analytics-services";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: data.metadata.title,
  description: data.metadata.description,
};

export default function Page() {
  return <ServicePageTemplate data={data} />;
}
