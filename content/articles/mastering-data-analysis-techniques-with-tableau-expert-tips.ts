export const data = {
  title: "Mastering Data Analysis Techniques with Tableau: Expert Tips",
  subtitle: "Advanced Tableau analysis techniques that transform dashboards from reports into decision tools.",
  author: "IT Manager",
  date: "July 30, 2024",
  category: "Tableau Consulting",
  sections: [
    {
      heading: "Beyond Basic Charts",
      content: [
        "Most Tableau users scratch the surface — building bar charts and line graphs that could be done in Excel. Mastering Tableau means leveraging its unique analytical capabilities to uncover insights that simpler tools can't reveal."
      ]
    },
    {
      heading: "Table Calculations",
      content: [
        "Running totals, percent of total, moving averages, and rank calculations transform static views into dynamic analysis. Table calculations operate on the result set after aggregation, enabling analysis patterns impossible with raw SQL.",
        "Master the concepts of addressing and partitioning — they control how calculations traverse your data and are the key to advanced Tableau analysis."
      ]
    },
    {
      heading: "Level of Detail Expressions",
      content: [
        "LOD expressions (FIXED, INCLUDE, EXCLUDE) compute values at specific granularity levels regardless of what's shown in the view.",
        "Use cases: customer-level metrics in transaction-level views, cohort analysis, outlier detection, and comparing individual performance against group averages."
      ]
    },
    {
      heading: "Advanced Filtering Techniques",
      content: [
        "Context filters establish a primary filter that downstream filters operate within. Set actions enable dynamic filtering through user interaction.",
        "Parameter-driven filters let users control analysis dimensions, measures, and thresholds without editing the workbook."
      ]
    },
    {
      heading: "Statistical Analysis",
      content: [
        "Trend lines, reference lines, and forecasting built into Tableau enable quick statistical analysis. Cluster analysis groups data points by similarity without external tools.",
        "For advanced statistics, Tableau's R and Python integration enables running custom statistical models directly within visualizations."
      ]
    },
    {
      heading: "Performance Optimization",
      content: [
        "Extract data when possible rather than live connections for large datasets. Aggregate to the appropriate level — don't bring detail you don't need.",
        "Minimize the number of marks rendered in a view. Use data source filters to reduce the data Tableau processes. Profile query performance to identify bottlenecks."
      ]
    },
    {
      heading: "Dashboard Design for Analysis",
      content: [
        "Design dashboards that guide users through an analytical workflow — from overview to detail, from question to answer.",
        "Use dashboard actions (filter, highlight, URL, set) to create interactive analysis experiences. Connected dashboards that respond to user exploration are far more valuable than static views."
      ]
    }
  ]
};
