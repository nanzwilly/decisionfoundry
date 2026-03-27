export const data = {
  title: "Elevate Your Company with Tableau Performance Optimization",
  subtitle: "Proven strategies for improving Tableau dashboard performance and user experience.",
  author: "IT Manager",
  date: "July 20, 2024",
  category: "Tableau Consulting",
  sections: [
    {
      heading: "When Dashboards Slow Down",
      content: [
        "Slow Tableau dashboards kill adoption. Users who wait more than a few seconds for a dashboard to load will revert to spreadsheets and manual reports. Performance optimization is essential for sustained BI value."
      ]
    },
    {
      heading: "Data Source Optimization",
      content: [
        "Use extracts instead of live connections for large datasets. Extracts are columnar, compressed, and optimized for Tableau's query engine.",
        "Aggregate data at the source level when detail isn't needed. Filter data at extraction time to exclude irrelevant records. Use custom SQL sparingly — it can bypass database optimizations."
      ]
    },
    {
      heading: "Calculation Optimization",
      content: [
        "Move complex calculations to the data source when possible. Database engines handle aggregation more efficiently than Tableau's in-memory engine for large datasets.",
        "Avoid nested IF statements — use CASE or lookup tables instead. Minimize string operations, which are computationally expensive. Use FIXED LOD expressions judiciously as they can slow performance."
      ]
    },
    {
      heading: "Dashboard Design for Performance",
      content: [
        "Reduce the number of marks rendered in each view. More marks mean more data processing, rendering, and memory consumption.",
        "Limit the number of sheets per dashboard. Each sheet generates a separate query. Use show/hide containers to load secondary views on demand.",
        "Avoid placing high-cardinality dimensions on color or shape shelves — they create too many marks."
      ]
    },
    {
      heading: "Server and Infrastructure",
      content: [
        "Monitor Tableau Server/Cloud performance metrics. Identify peak usage periods and resource bottlenecks.",
        "Configure extract refresh schedules to avoid peak hours. Implement content governance to archive unused workbooks and data sources.",
        "Right-size hardware resources — CPU for concurrent users, RAM for extract processing, and storage for extract files."
      ]
    },
    {
      heading: "Performance Recording and Analysis",
      content: [
        "Use Tableau's built-in Performance Recording to identify exactly which queries, calculations, and rendering operations cause slowness.",
        "Analyze query execution times, row counts, and cache hit rates. The recording reveals whether bottlenecks are in the data source, the calculation layer, or the rendering engine."
      ]
    },
    {
      heading: "Continuous Monitoring",
      content: [
        "Performance isn't a one-time fix — it requires ongoing attention. Monitor load times, set performance thresholds, and investigate regressions proactively.",
        "Decision Foundry provides Tableau performance assessments that identify optimization opportunities and implement improvements systematically."
      ]
    }
  ]
};
