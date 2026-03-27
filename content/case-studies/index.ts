import { data as nbaFranchise } from "./nba-franchise-global-fan-engagement-marketing-cloud";
import { data as healthcareMultiPlatform } from "./a-multi-platform-healthcare-case-study";
import { data as connectedHealthcare } from "./connected-healthcare-experiences";
import { data as powerBiPipeline } from "./power-bi-model-for-complete-pipeline-visibility";
import { data as pharmaDataOps } from "./transforming-data-operations-for-pharma-company";
import { data as globalEntertainment } from "./global-entertainment-company-transforming-data-into-insights";
import { data as turnkeyReports } from "./standardizing-optimizing-and-automating-reports-turnkey-reports";
import { data as automotiveDatorama } from "./automotive-marketing-intelligence-with-datorama";
import { data as cryptoDatorama } from "./crypto-payment-provider-elevates-people-based-analytics-with-datorama";
import { data as mediaInvestment } from "./media-investment-company-streamlines-reporting";
import { data as gamingDatorama } from "./datorama-dashboards-gaming";
import { data as telecomDatorama } from "./telecom-mobile-device-maker-datorama";

export interface CaseStudyData {
  title: string;
  industry: string;
  companySize: string;
  platforms: string[];
  valueLevers: string[];
  challenge: string[];
  solution: Array<{ heading: string; content: string }>;
  results: string[];
  metrics: Array<{ value: string; label: string }>;
  testimonial?: { quote: string; author: string };
  keyTakeaways: string[];
}

const caseStudies: Record<string, CaseStudyData> = {
  "nba-franchise-global-fan-engagement-marketing-cloud": nbaFranchise,
  "a-multi-platform-healthcare-case-study": healthcareMultiPlatform,
  "connected-healthcare-experiences": connectedHealthcare,
  "power-bi-model-for-complete-pipeline-visibility": powerBiPipeline,
  "transforming-data-operations-for-pharma-company": pharmaDataOps,
  "global-entertainment-company-transforming-data-into-insights": globalEntertainment,
  "standardizing-optimizing-and-automating-reports-turnkey-reports": turnkeyReports,
  "automotive-marketing-intelligence-with-datorama": automotiveDatorama,
  "crypto-payment-provider-elevates-people-based-analytics-with-datorama": cryptoDatorama,
  "media-investment-company-streamlines-reporting": mediaInvestment,
  "datorama-dashboards-gaming": gamingDatorama,
  "telecom-mobile-device-maker-datorama": telecomDatorama,
};

export function getCaseStudy(slug: string): CaseStudyData | undefined {
  return caseStudies[slug];
}

export default caseStudies;
