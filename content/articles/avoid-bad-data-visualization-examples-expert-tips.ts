export const data = {
  title: "Avoid Bad Data Visualization: Expert Tips and Examples",
  subtitle: "Common data visualization mistakes to avoid and best practices for clear, effective charts.",
  author: "IT Manager",
  date: "November 8, 2024",
  category: "Data",
  sections: [
    {
      heading: "When Visualizations Go Wrong",
      content: [
        "Bad data visualizations don't just look unprofessional — they actively mislead. Truncated axes, inappropriate chart types, and cluttered designs can distort the story data is trying to tell, leading to poor decisions."
      ]
    },
    {
      heading: "Common Mistakes",
      content: [
        "Truncated Y-Axes: Starting a bar chart at a value other than zero exaggerates differences, making small variations appear dramatic. Always start bar charts at zero.",
        "3D Charts: Three-dimensional effects distort perception of values and make accurate comparison impossible. Stick to 2D representations.",
        "Too Many Colors: Using rainbow color schemes without purpose creates visual noise. Limit colors to what's meaningful — highlight what matters.",
        "Pie Charts Overuse: Pie charts are difficult to read with more than 3-4 segments. Use bar charts for precise comparisons.",
        "Missing Context: Numbers without benchmarks, comparisons, or time periods leave viewers guessing what's good or bad."
      ]
    },
    {
      heading: "Misleading Practices",
      content: [
        "Cherry-picking time ranges to show favorable trends. Using dual axes that imply correlation where none exists. Inconsistent scales across related charts.",
        "Overcrowding dashboards with too many metrics, diluting focus. Using decorative elements (icons, images, gradients) that don't add information."
      ]
    },
    {
      heading: "Best Practices for Clear Visualizations",
      content: [
        "Match chart type to data type and question being answered. Use consistent scales and axes. Label clearly and directly — avoid forcing viewers to reference legends.",
        "Design for your audience — executives need different views than analysts. Test your visualization: if someone can't understand it in 10 seconds, simplify."
      ]
    },
    {
      heading: "The Data-Ink Ratio",
      content: [
        "Edward Tufte's principle: maximize the share of ink used to present actual data. Remove gridlines, borders, backgrounds, and decoration that don't communicate information.",
        "Every pixel on screen should either convey data or provide essential context. Everything else is clutter."
      ]
    },
    {
      heading: "Accessibility Considerations",
      content: [
        "Design for color-blind users — approximately 8% of men have some form of color vision deficiency. Use patterns, shapes, or direct labels in addition to color.",
        "Ensure sufficient contrast ratios. Provide alt text for digital visualizations. Test with accessibility tools before publishing."
      ]
    }
  ]
};
