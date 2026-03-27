export const data = {
  title: "Salesforce Data Cloud Identity Resolution",
  subtitle: "How Data Cloud's identity resolution creates unified customer profiles from fragmented data sources.",
  author: "IT Manager",
  date: "September 8, 2024",
  category: "Data Cloud",
  sections: [
    {
      heading: "The Identity Challenge",
      content: [
        "A single customer may interact with your brand through email, social media, mobile app, in-store visits, and phone calls — each generating separate records. Without identity resolution, you see five separate people instead of one loyal customer.",
        "Data Cloud's identity resolution matches and merges these fragmented records into unified customer profiles."
      ]
    },
    {
      heading: "How Identity Resolution Works",
      content: [
        "Matching Rules: Define how records are compared — exact matches on email, fuzzy matches on name and address, probabilistic scoring across multiple attributes.",
        "Reconciliation Rules: When duplicate profiles are found, reconciliation determines which values to keep — most recent, most complete, or from preferred source systems.",
        "Unified Profiles: The output is a single, comprehensive customer profile that combines data from all matched records."
      ]
    },
    {
      heading: "Matching Strategies",
      content: [
        "Deterministic Matching: Exact matches on unique identifiers (email, phone, loyalty ID). Highest confidence, but misses records without shared identifiers.",
        "Probabilistic Matching: Statistical models that score similarity across multiple attributes. Catches more matches but requires tuning to minimize false positives.",
        "Hybrid Approach: Combine deterministic matching for high-confidence links with probabilistic matching for broader coverage."
      ]
    },
    {
      heading: "Data Cloud Identity Features",
      content: [
        "Rulesets: Configurable matching and reconciliation rules tailored to your data and business requirements.",
        "Individual Graph: Visual representation of how source records connect to unified profiles.",
        "Identity Insights: Analytics on match rates, duplicate detection, and profile completeness.",
        "Real-Time Processing: Continuous identity resolution as new data arrives, keeping profiles current."
      ]
    },
    {
      heading: "Best Practices",
      content: [
        "Start with high-quality source data — clean and standardize before feeding into identity resolution.",
        "Define matching rules carefully — too aggressive creates false merges, too conservative leaves duplicates.",
        "Monitor match rates and review edge cases regularly. Identity resolution is an ongoing process, not a one-time setup."
      ]
    },
    {
      heading: "Business Impact",
      content: [
        "Unified profiles enable accurate customer counts, complete purchase histories, personalized marketing across channels, and reliable customer lifetime value calculations.",
        "Organizations with strong identity resolution typically see 20-40% improvement in marketing campaign effectiveness through better targeting and personalization."
      ]
    }
  ]
};
