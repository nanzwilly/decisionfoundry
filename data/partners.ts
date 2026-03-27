export interface Partner {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export const clientLogos: Partner[] = [
  { src: "/images/logos/salesforce-client.png", alt: "Salesforce" },
  { src: "/images/logos/unisys-client.png", alt: "Unisys" },
  { src: "/images/logos/blizzard.png", alt: "Activision Blizzard" },
  { src: "/images/logos/pepsi-client.png", alt: "Pepsi" },
  { src: "/images/logos/acuvue.png", alt: "Acuvue" },
];

export const partnerLogos: Partner[] = [
  { src: "/images/logos/salesforce-partner.png", alt: "Salesforce" },
  { src: "/images/logos/snowflake-partner.png", alt: "Snowflake" },
  { src: "/images/logos/databricks-partner.png", alt: "Databricks" },
  { src: "/images/logos/tableau-partner.png", alt: "Tableau" },
  { src: "/images/logos/powerbi-partner.png", alt: "Power BI" },
  { src: "/images/logos/fivetran-partner.png", alt: "Fivetran" },
  { src: "/images/logos/supermetrics-partner.png", alt: "SuperMetrics" },
];
