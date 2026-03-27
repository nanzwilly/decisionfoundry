import { AgentPageTemplate } from "@/components/templates/AgentPageTemplate";
import { data } from "@/content/agents/marketing-insights";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: data.metadata.title,
  description: data.metadata.description,
};

export default function Page() {
  return <AgentPageTemplate data={data} />;
}
