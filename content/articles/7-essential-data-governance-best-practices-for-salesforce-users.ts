export const data = {
  title: "7 Essential Data Governance Best Practices for Salesforce Users",
  subtitle: "Practical data governance practices that keep your Salesforce org clean, compliant, and trustworthy.",
  author: "IT Manager",
  date: "July 12, 2024",
  category: "Data",
  sections: [
    {
      heading: "Why Governance Can't Wait",
      content: [
        "Every organization starts with clean Salesforce data. Within months, duplicates accumulate, fields go unused, and data quality erodes. The longer you wait to implement governance, the harder the cleanup becomes."
      ]
    },
    {
      heading: "1. Define Clear Data Ownership",
      content: [
        "Assign data stewards for key objects — Accounts, Contacts, Opportunities, Leads. Stewards are accountable for data quality, field definitions, and access policies.",
        "Without ownership, nobody is responsible for data quality, which means everybody assumes somebody else is handling it."
      ]
    },
    {
      heading: "2. Establish Naming and Formatting Standards",
      content: [
        "Standardize naming conventions for accounts, campaigns, and custom fields. Define formatting rules for phone numbers, addresses, and industry classifications.",
        "Document standards in an accessible data dictionary and enforce them through validation rules where possible."
      ]
    },
    {
      heading: "3. Implement Duplicate Prevention",
      content: [
        "Configure Salesforce's native duplicate rules and matching rules to catch duplicates at creation. Third-party tools like Cloudingo or DemandTools handle bulk deduplication.",
        "Prevention is far cheaper than cleanup. A single duplicate account can cause forecasting errors, missed follow-ups, and confused customer experiences."
      ]
    },
    {
      heading: "4. Manage Field Proliferation",
      content: [
        "Audit custom fields regularly — many organizations have hundreds of unused fields cluttering their org. Unused fields confuse users and complicate reporting.",
        "Require business justification before creating new fields. Retire fields that haven't been populated in 6+ months."
      ]
    },
    {
      heading: "5. Control Data Access Appropriately",
      content: [
        "Apply the principle of least privilege — users should access only the data they need for their role. Review profiles, permission sets, and sharing rules quarterly.",
        "Field-level security ensures sensitive data (compensation, legal status, health information) is only visible to authorized users."
      ]
    },
    {
      heading: "6. Automate Data Quality Monitoring",
      content: [
        "Build reports and dashboards that track data quality metrics: completion rates, duplicate counts, stale records, and validation failures.",
        "Set up automated alerts when quality metrics drop below thresholds. Proactive monitoring prevents quality erosion before it impacts decisions."
      ]
    },
    {
      heading: "7. Regular Data Health Reviews",
      content: [
        "Schedule quarterly data health reviews with stakeholders. Review quality metrics, address emerging issues, and update governance policies as the business evolves.",
        "Treat data governance as a continuous program, not a one-time project. The organizations with the best Salesforce data are those that invest in governance consistently."
      ]
    }
  ]
};
