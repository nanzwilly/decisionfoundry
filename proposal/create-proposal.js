const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat, ExternalHyperlink,
  BorderStyle, WidthType, ShadingType, HeadingLevel, PageNumber, PageBreak,
  TabStopType, TabStopPosition
} = require('docx');
const fs = require('fs');

// Colors
const BRAND_BLUE = "1B3A5C";
const ACCENT_BLUE = "2E75B6";
const LIGHT_BLUE = "D5E8F0";
const DARK_TEXT = "333333";
const MEDIUM_TEXT = "555555";
const WHITE = "FFFFFF";
const LIGHT_BG = "F5F7FA";
const ACCENT_GREEN = "27AE60";
const BORDER_COLOR = "CCCCCC";

const border = { style: BorderStyle.SINGLE, size: 1, color: BORDER_COLOR };
const borders = { top: border, bottom: border, left: border, right: border };
const noBorders = {
  top: { style: BorderStyle.NONE, size: 0 },
  bottom: { style: BorderStyle.NONE, size: 0 },
  left: { style: BorderStyle.NONE, size: 0 },
  right: { style: BorderStyle.NONE, size: 0 }
};
const cellMargins = { top: 80, bottom: 80, left: 120, right: 120 };

// Helper: spacer paragraph
function spacer(pts = 200) {
  return new Paragraph({ spacing: { after: pts }, children: [] });
}

// Helper: heading with blue accent
function sectionHeading(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 200 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: ACCENT_BLUE, space: 4 } },
    children: [new TextRun({ text, bold: true, size: 28, font: "Arial", color: BRAND_BLUE })]
  });
}

function subHeading(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 120 },
    children: [new TextRun({ text, bold: true, size: 24, font: "Arial", color: ACCENT_BLUE })]
  });
}

function bodyText(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 120 },
    alignment: opts.align || AlignmentType.LEFT,
    children: [new TextRun({ text, size: 21, font: "Arial", color: opts.color || DARK_TEXT, ...opts })]
  });
}

function bodyTextRuns(runs) {
  return new Paragraph({
    spacing: { after: 120 },
    children: runs.map(r => new TextRun({ size: 21, font: "Arial", color: DARK_TEXT, ...r }))
  });
}

// Table helper
function makeCell(content, opts = {}) {
  const children = typeof content === 'string'
    ? [new Paragraph({
        alignment: opts.align || AlignmentType.LEFT,
        children: [new TextRun({
          text: content,
          size: opts.fontSize || 20,
          font: "Arial",
          bold: opts.bold || false,
          color: opts.fontColor || DARK_TEXT
        })]
      })]
    : content;

  return new TableCell({
    borders: opts.borders || borders,
    width: { size: opts.width || 4680, type: WidthType.DXA },
    shading: opts.shading ? { fill: opts.shading, type: ShadingType.CLEAR } : undefined,
    margins: cellMargins,
    verticalAlign: opts.vAlign || undefined,
    children
  });
}

// ===================== BUILD DOCUMENT =====================

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 21 } } },
    paragraphStyles: [
      {
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, font: "Arial", color: BRAND_BLUE },
        paragraph: { spacing: { before: 360, after: 200 }, outlineLevel: 0 }
      },
      {
        id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, font: "Arial", color: ACCENT_BLUE },
        paragraph: { spacing: { before: 240, after: 160 }, outlineLevel: 1 }
      },
    ]
  },
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "bullets2",
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "bullets3",
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "bullets4",
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "bullets5",
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "bullets6",
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "bullets7",
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "numbers",
        levels: [{
          level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
    ]
  },
  sections: [
    // ============ COVER PAGE ============
    {
      properties: {
        page: {
          size: { width: 12240, height: 15840 },
          margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
        }
      },
      children: [
        spacer(600),
        spacer(600),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 100 },
          children: [new TextRun({ text: "DIGITAL MARKETING", size: 48, bold: true, font: "Arial", color: BRAND_BLUE })]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 100 },
          children: [new TextRun({ text: "SERVICE PROPOSAL", size: 48, bold: true, font: "Arial", color: ACCENT_BLUE })]
        }),
        spacer(100),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          border: { top: { style: BorderStyle.SINGLE, size: 6, color: ACCENT_BLUE, space: 8 }, bottom: { style: BorderStyle.SINGLE, size: 6, color: ACCENT_BLUE, space: 8 } },
          spacing: { before: 200, after: 200 },
          children: [new TextRun({ text: "Prepared for Decision Foundry", size: 28, font: "Arial", color: MEDIUM_TEXT })]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 60 },
          children: [new TextRun({ text: "www.decisionfoundry.com", size: 24, font: "Arial", color: ACCENT_BLUE })]
        }),
        spacer(600),
        spacer(600),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 60 },
          children: [new TextRun({ text: "Prepared by: [Your Name]", size: 22, font: "Arial", color: MEDIUM_TEXT })]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 60 },
          children: [new TextRun({ text: "Email: [your.email@example.com]", size: 22, font: "Arial", color: MEDIUM_TEXT })]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 60 },
          children: [new TextRun({ text: "Phone: [+91 XXXXX XXXXX]", size: 22, font: "Arial", color: MEDIUM_TEXT })]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 60 },
          children: [new TextRun({ text: "Date: March 24, 2026", size: 22, font: "Arial", color: MEDIUM_TEXT })]
        }),
        spacer(200),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "CONFIDENTIAL", size: 20, bold: true, font: "Arial", color: "999999", italics: true })]
        }),
      ]
    },

    // ============ MAIN CONTENT ============
    {
      properties: {
        page: {
          size: { width: 12240, height: 15840 },
          margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
        }
      },
      headers: {
        default: new Header({
          children: [new Paragraph({
            border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: ACCENT_BLUE, space: 4 } },
            tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
            children: [
              new TextRun({ text: "Digital Marketing Proposal", size: 18, font: "Arial", color: MEDIUM_TEXT, italics: true }),
              new TextRun({ text: "\tDecision Foundry", size: 18, font: "Arial", color: ACCENT_BLUE, bold: true }),
            ]
          })]
        })
      },
      footers: {
        default: new Footer({
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            border: { top: { style: BorderStyle.SINGLE, size: 2, color: BORDER_COLOR, space: 4 } },
            children: [
              new TextRun({ text: "Confidential  |  Page ", size: 16, font: "Arial", color: "999999" }),
              new TextRun({ children: [PageNumber.CURRENT], size: 16, font: "Arial", color: "999999" }),
            ]
          })]
        })
      },
      children: [

        // ===== 1. EXECUTIVE SUMMARY =====
        sectionHeading("1. Executive Summary"),
        bodyText("This proposal outlines a comprehensive Digital Marketing engagement for Decision Foundry, a global Salesforce Crest Partner delivering data and AI solutions across 3 offices worldwide. The scope covers end-to-end digital marketing management including website rebuild, SEO, competitor analysis, lead generation, campaign management, and email marketing."),
        spacer(60),
        bodyTextRuns([
          { text: "Investment: ", bold: true, color: BRAND_BLUE },
          { text: "INR 1,00,000 per month (exclusive of ad spend and third-party tool subscriptions)" }
        ]),
        bodyTextRuns([
          { text: "Engagement Type: ", bold: true, color: BRAND_BLUE },
          { text: "Monthly retainer with quarterly reviews" }
        ]),
        bodyTextRuns([
          { text: "Commencement: ", bold: true, color: BRAND_BLUE },
          { text: "Upon agreement execution" }
        ]),

        // ===== 2. UNDERSTANDING OF DECISION FOUNDRY =====
        sectionHeading("2. Understanding of Decision Foundry"),
        bodyText("Decision Foundry is a global consulting firm founded in 2016, specializing in data, AI, and Salesforce solutions. Key facts:"),
        new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Salesforce Crest Partner and Premier Delivery Partner", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "125+ certified data and Salesforce experts", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "800+ projects delivered with 4.8/5 client satisfaction", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "3 global offices: New York (HQ), Ontario (Canada), Bangalore (India)", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Great Place to Work certified (2024-2025 Global, 2025-2026 Canada)", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "20 service offerings across Data Foundation, Data Unification, Data Activation, and Salesforce", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "4 proprietary AI agents (MemoSight 2.0, CampTag, MIX-IQ, GA MCP Data Bot)", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "4 industry verticals: Media & Agencies, Education, Healthcare, Retail", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 120 }, children: [new TextRun({ text: "Technology partnerships: Tableau, Power BI, Databricks, Marketing Cloud Intelligence", size: 21, font: "Arial", color: DARK_TEXT })] }),

        bodyText("The target audience is enterprise decision-makers (CIOs, CDOs, CMOs, VPs of Data/Analytics) at mid-to-large organizations across North America, Canada, and India seeking data transformation, Salesforce implementation, and AI-driven analytics solutions."),

        // ===== 3. SCOPE OF WORK =====
        sectionHeading("3. Scope of Work"),

        // 3.1 Website
        subHeading("3.1 Website Management & Rebuild (Next.js)"),
        bodyText("The current website will be rebuilt in Next.js (already in progress) with all existing URLs preserved to maintain SEO equity. Ongoing responsibilities include:"),
        new Paragraph({ numbering: { reference: "bullets2", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Maintain and update the Next.js website (content updates, new pages, blog posts)", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets2", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Ensure 1:1 URL mapping from old site to new site (59+ static routes, dynamic article/case study/podcast routes)", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets2", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Implement and maintain 301 redirects where URL structure changes are unavoidable", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets2", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Performance optimization: Core Web Vitals, image optimization (WebP/AVIF), lazy loading", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets2", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Landing page creation for campaigns and lead generation", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets2", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Monthly content publishing: articles, case studies, press releases, podcast pages", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets2", level: 0 }, spacing: { after: 120 }, children: [new TextRun({ text: "Uptime monitoring, bug fixes, and cross-browser/device testing", size: 21, font: "Arial", color: DARK_TEXT })] }),

        // 3.2 SEO
        subHeading("3.2 Search Engine Optimization (SEO)"),
        bodyTextRuns([{ text: "On-Page SEO", bold: true }]),
        new Paragraph({ numbering: { reference: "bullets3", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Keyword research and mapping for all 20 service pages, 4 industry pages, 4 technology pages, and 4 AI agent pages", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets3", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Meta title/description optimization (using the existing \"%s | Decision Foundry\" template)", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets3", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Schema markup (Organization, Service, Article, FAQ, BreadcrumbList, LocalBusiness for 3 offices)", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets3", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Internal linking strategy across service, industry, and resource pages", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets3", level: 0 }, spacing: { after: 120 }, children: [new TextRun({ text: "Content optimization for target keywords (Salesforce consulting, data engineering, Tableau/Power BI, etc.)", size: 21, font: "Arial", color: DARK_TEXT })] }),

        bodyTextRuns([{ text: "Technical SEO", bold: true }]),
        new Paragraph({ numbering: { reference: "bullets4", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Sitemap management (currently 59 static routes + dynamic content)", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets4", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Robots.txt optimization and crawl budget management", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets4", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Page speed optimization (target: 90+ Lighthouse score)", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets4", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Google Search Console monitoring, index coverage, and error resolution", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets4", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Canonical tags, hreflang (for US/Canada/India audiences), and duplicate content prevention", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets4", level: 0 }, spacing: { after: 120 }, children: [new TextRun({ text: "Monthly SEO audit report with keyword rankings, traffic trends, and action items", size: 21, font: "Arial", color: DARK_TEXT })] }),

        bodyTextRuns([{ text: "Off-Page SEO & Content Marketing", bold: true }]),
        new Paragraph({ numbering: { reference: "bullets5", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Backlink strategy: guest posts, Salesforce ecosystem blogs, data/AI publications", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets5", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "4 SEO-optimized blog articles per month targeting high-intent keywords", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets5", level: 0 }, spacing: { after: 120 }, children: [new TextRun({ text: "Salesforce AppExchange and partner directory profile optimization", size: 21, font: "Arial", color: DARK_TEXT })] }),

        // 3.3 Competitor Analysis
        subHeading("3.3 Competitor Analysis"),
        new Paragraph({ numbering: { reference: "bullets6", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Monthly competitive intelligence report covering key competitors in Salesforce consulting, data engineering, and BI services", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets6", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "SEO gap analysis: identify keywords competitors rank for that Decision Foundry does not", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets6", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Content gap analysis: identify topics and content formats competitors are using effectively", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets6", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Paid ad intelligence: monitor competitor ad strategies (Google Ads, LinkedIn Ads)", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets6", level: 0 }, spacing: { after: 120 }, children: [new TextRun({ text: "Quarterly strategic recommendations based on competitive landscape shifts", size: 21, font: "Arial", color: DARK_TEXT })] }),

        // 3.4 Lead Generation
        new Paragraph({ children: [new PageBreak()] }),
        subHeading("3.4 Lead Generation"),
        bodyText("Inbound lead generation strategy targeting enterprise buyers:"),
        new Paragraph({ numbering: { reference: "bullets7", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Optimize existing CTAs and consultation booking flow (book-a-consultation page)", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets7", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Gated content strategy: whitepapers, industry reports, webinar recordings", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets7", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Landing page A/B testing for conversion rate optimization", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets7", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "LinkedIn lead generation campaigns targeting CIOs, CDOs, CMOs, and VPs of Data", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets7", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Google Ads campaigns for high-intent keywords (Salesforce implementation partner, data engineering services, etc.)", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets7", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Lead scoring and qualification framework integrated with CRM", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets7", level: 0 }, spacing: { after: 120 }, children: [new TextRun({ text: "Monthly lead generation report with MQLs, SQLs, and conversion metrics", size: 21, font: "Arial", color: DARK_TEXT })] }),

        // 3.5 Campaign Management
        subHeading("3.5 Campaign Management"),
        bodyText("End-to-end planning and execution of digital campaigns:"),

        new Table({
          width: { size: 9360, type: WidthType.DXA },
          columnWidths: [2340, 7020],
          rows: [
            new TableRow({ children: [
              makeCell("Channel", { width: 2340, bold: true, fontColor: WHITE, shading: BRAND_BLUE }),
              makeCell("Activities", { width: 7020, bold: true, fontColor: WHITE, shading: BRAND_BLUE }),
            ]}),
            new TableRow({ children: [
              makeCell("Google Ads", { width: 2340, bold: true, shading: LIGHT_BG }),
              makeCell("Search, Display, and Remarketing campaigns for Salesforce consulting, data services, and AI solutions", { width: 7020, shading: LIGHT_BG }),
            ]}),
            new TableRow({ children: [
              makeCell("LinkedIn Ads", { width: 2340, bold: true }),
              makeCell("Sponsored content, InMail campaigns, and lead gen forms targeting enterprise decision-makers", { width: 7020 }),
            ]}),
            new TableRow({ children: [
              makeCell("Content Campaigns", { width: 2340, bold: true, shading: LIGHT_BG }),
              makeCell("Thought leadership articles, case study promotions, webinar registrations, podcast promotions", { width: 7020, shading: LIGHT_BG }),
            ]}),
            new TableRow({ children: [
              makeCell("Retargeting", { width: 2340, bold: true }),
              makeCell("Website visitor retargeting across Google Display Network and LinkedIn", { width: 7020 }),
            ]}),
          ]
        }),
        spacer(120),
        bodyTextRuns([
          { text: "Note: ", bold: true, italics: true },
          { text: "Ad spend is not included in the retainer fee and will be billed separately based on agreed budgets.", italics: true }
        ]),

        // 3.6 Email Marketing
        subHeading("3.6 Email Marketing"),
        bodyText("Strategic email marketing to nurture leads and engage existing clients:"),

        new Table({
          width: { size: 9360, type: WidthType.DXA },
          columnWidths: [2800, 6560],
          rows: [
            new TableRow({ children: [
              makeCell("Program", { width: 2800, bold: true, fontColor: WHITE, shading: BRAND_BLUE }),
              makeCell("Description", { width: 6560, bold: true, fontColor: WHITE, shading: BRAND_BLUE }),
            ]}),
            new TableRow({ children: [
              makeCell("Newsletter", { width: 2800, bold: true, shading: LIGHT_BG }),
              makeCell("Bi-weekly newsletter featuring latest articles, case studies, industry insights, and company updates", { width: 6560, shading: LIGHT_BG }),
            ]}),
            new TableRow({ children: [
              makeCell("Drip Campaigns", { width: 2800, bold: true }),
              makeCell("Automated nurture sequences for leads by service interest (Salesforce, Data, AI) and industry vertical", { width: 6560 }),
            ]}),
            new TableRow({ children: [
              makeCell("Re-engagement", { width: 2800, bold: true }),
              makeCell("Win-back campaigns for dormant leads and inactive subscribers", { width: 6560 }),
            ]}),
            new TableRow({ children: [
              makeCell("Segmentation", { width: 2800, bold: true, shading: LIGHT_BG }),
              makeCell("List segmentation by industry, service interest, geography, and engagement level", { width: 6560, shading: LIGHT_BG }),
            ]}),
          ]
        }),

        // ===== 4. MONTHLY DELIVERABLES =====
        new Paragraph({ children: [new PageBreak()] }),
        sectionHeading("4. Monthly Deliverables"),

        new Table({
          width: { size: 9360, type: WidthType.DXA },
          columnWidths: [3200, 2080, 4080],
          rows: [
            new TableRow({ children: [
              makeCell("Deliverable", { width: 3200, bold: true, fontColor: WHITE, shading: BRAND_BLUE }),
              makeCell("Frequency", { width: 2080, bold: true, fontColor: WHITE, shading: BRAND_BLUE, align: AlignmentType.CENTER }),
              makeCell("Details", { width: 4080, bold: true, fontColor: WHITE, shading: BRAND_BLUE }),
            ]}),
            new TableRow({ children: [
              makeCell("Website Updates", { width: 3200, bold: true, shading: LIGHT_BG }),
              makeCell("Ongoing", { width: 2080, align: AlignmentType.CENTER, shading: LIGHT_BG }),
              makeCell("Content updates, new pages, bug fixes, performance monitoring", { width: 4080, shading: LIGHT_BG }),
            ]}),
            new TableRow({ children: [
              makeCell("SEO Audit Report", { width: 3200, bold: true }),
              makeCell("Monthly", { width: 2080, align: AlignmentType.CENTER }),
              makeCell("Keyword rankings, traffic analysis, technical health, action items", { width: 4080 }),
            ]}),
            new TableRow({ children: [
              makeCell("Blog Articles (SEO)", { width: 3200, bold: true, shading: LIGHT_BG }),
              makeCell("4/month", { width: 2080, align: AlignmentType.CENTER, shading: LIGHT_BG }),
              makeCell("SEO-optimized thought leadership content", { width: 4080, shading: LIGHT_BG }),
            ]}),
            new TableRow({ children: [
              makeCell("Competitor Analysis Report", { width: 3200, bold: true }),
              makeCell("Monthly", { width: 2080, align: AlignmentType.CENTER }),
              makeCell("Keyword gaps, content gaps, ad intelligence, strategic recommendations", { width: 4080 }),
            ]}),
            new TableRow({ children: [
              makeCell("Campaign Performance Report", { width: 3200, bold: true, shading: LIGHT_BG }),
              makeCell("Monthly", { width: 2080, align: AlignmentType.CENTER, shading: LIGHT_BG }),
              makeCell("Google Ads + LinkedIn Ads performance, spend, ROI analysis", { width: 4080, shading: LIGHT_BG }),
            ]}),
            new TableRow({ children: [
              makeCell("Lead Generation Report", { width: 3200, bold: true }),
              makeCell("Monthly", { width: 2080, align: AlignmentType.CENTER }),
              makeCell("MQLs, SQLs, conversion rates, lead source attribution", { width: 4080 }),
            ]}),
            new TableRow({ children: [
              makeCell("Email Campaign Report", { width: 3200, bold: true, shading: LIGHT_BG }),
              makeCell("Monthly", { width: 2080, align: AlignmentType.CENTER, shading: LIGHT_BG }),
              makeCell("Open rates, CTR, unsubscribes, A/B test results", { width: 4080, shading: LIGHT_BG }),
            ]}),
            new TableRow({ children: [
              makeCell("Email Campaigns", { width: 3200, bold: true }),
              makeCell("2-4/month", { width: 2080, align: AlignmentType.CENTER }),
              makeCell("Newsletters, drip sequences, nurture campaigns", { width: 4080 }),
            ]}),
            new TableRow({ children: [
              makeCell("Strategy Review Call", { width: 3200, bold: true, shading: LIGHT_BG }),
              makeCell("Quarterly", { width: 2080, align: AlignmentType.CENTER, shading: LIGHT_BG }),
              makeCell("Comprehensive review, goal realignment, next quarter planning", { width: 4080, shading: LIGHT_BG }),
            ]}),
          ]
        }),

        // ===== 5. 90-DAY ROADMAP =====
        sectionHeading("5. 90-Day Roadmap"),

        subHeading("Month 1: Foundation & Audit"),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Complete website migration to Next.js with full URL preservation and 301 redirect mapping", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Comprehensive SEO audit of all 59+ pages (technical, on-page, content)", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Set up Google Analytics 4, Google Search Console, and Google Tag Manager", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Competitor landscape mapping and baseline keyword ranking report", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Email marketing platform setup and list segmentation", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 120 }, children: [new TextRun({ text: "Schema markup implementation across all page types", size: 21, font: "Arial", color: DARK_TEXT })] }),

        subHeading("Month 2: Optimization & Launch"),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Execute on-page SEO optimizations based on audit findings", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Launch first Google Ads and LinkedIn Ads campaigns", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Publish first batch of SEO-optimized articles", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Launch email newsletter and first drip campaign", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Create and deploy lead capture landing pages", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 120 }, children: [new TextRun({ text: "Implement website retargeting pixels", size: 21, font: "Arial", color: DARK_TEXT })] }),

        subHeading("Month 3: Scale & Refine"),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Analyze campaign performance and optimize bids, targeting, and creatives", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Scale winning campaigns, pause underperformers", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "A/B test landing pages and CTAs based on initial data", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "First quarterly strategy review with comprehensive performance report", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 120 }, children: [new TextRun({ text: "Goal setting for next quarter based on data-driven insights", size: 21, font: "Arial", color: DARK_TEXT })] }),

        // ===== 6. INVESTMENT =====
        new Paragraph({ children: [new PageBreak()] }),
        sectionHeading("6. Investment"),

        new Table({
          width: { size: 9360, type: WidthType.DXA },
          columnWidths: [5460, 3900],
          rows: [
            new TableRow({ children: [
              makeCell("Component", { width: 5460, bold: true, fontColor: WHITE, shading: BRAND_BLUE }),
              makeCell("Monthly Cost (INR)", { width: 3900, bold: true, fontColor: WHITE, shading: BRAND_BLUE, align: AlignmentType.RIGHT }),
            ]}),
            new TableRow({ children: [
              makeCell("Website Management & Maintenance", { width: 5460, shading: LIGHT_BG }),
              makeCell("20,000", { width: 3900, align: AlignmentType.RIGHT, shading: LIGHT_BG }),
            ]}),
            new TableRow({ children: [
              makeCell("SEO (On-Page, Technical, Off-Page, Content)", { width: 5460 }),
              makeCell("25,000", { width: 3900, align: AlignmentType.RIGHT }),
            ]}),
            new TableRow({ children: [
              makeCell("Competitor Analysis & Intelligence", { width: 5460, shading: LIGHT_BG }),
              makeCell("10,000", { width: 3900, align: AlignmentType.RIGHT, shading: LIGHT_BG }),
            ]}),
            new TableRow({ children: [
              makeCell("Lead Generation Strategy & Execution", { width: 5460 }),
              makeCell("15,000", { width: 3900, align: AlignmentType.RIGHT }),
            ]}),
            new TableRow({ children: [
              makeCell("Campaign Management (Google Ads, LinkedIn Ads)", { width: 5460, shading: LIGHT_BG }),
              makeCell("15,000", { width: 3900, align: AlignmentType.RIGHT, shading: LIGHT_BG }),
            ]}),
            new TableRow({ children: [
              makeCell("Email Marketing", { width: 5460 }),
              makeCell("10,000", { width: 3900, align: AlignmentType.RIGHT }),
            ]}),
            new TableRow({ children: [
              makeCell("Reporting & Analytics", { width: 5460, shading: LIGHT_BG }),
              makeCell("5,000", { width: 3900, align: AlignmentType.RIGHT, shading: LIGHT_BG }),
            ]}),
            new TableRow({ children: [
              makeCell([
                new Paragraph({
                  alignment: AlignmentType.LEFT,
                  children: [new TextRun({ text: "TOTAL MONTHLY RETAINER", size: 22, font: "Arial", bold: true, color: WHITE })]
                })
              ], { width: 5460, shading: ACCENT_BLUE, borders }),
              makeCell([
                new Paragraph({
                  alignment: AlignmentType.RIGHT,
                  children: [new TextRun({ text: "1,00,000", size: 22, font: "Arial", bold: true, color: WHITE })]
                })
              ], { width: 3900, shading: ACCENT_BLUE, borders }),
            ]}),
          ]
        }),

        spacer(160),
        subHeading("Exclusions (Billed Separately)"),
        new Paragraph({ numbering: { reference: "bullets5", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Google Ads spend (recommended starting budget: INR 50,000-1,00,000/month)", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets5", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "LinkedIn Ads spend (recommended starting budget: INR 30,000-75,000/month)", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets5", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Third-party tool subscriptions (SEMrush/Ahrefs, email marketing platform, etc.)", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets5", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Stock images/videos if premium assets are required", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets5", level: 0 }, spacing: { after: 120 }, children: [new TextRun({ text: "Any custom development or design work beyond standard website updates", size: 21, font: "Arial", color: DARK_TEXT })] }),

        // ===== 7. PAYMENT TERMS =====
        sectionHeading("7. Payment Terms"),
        new Paragraph({ numbering: { reference: "bullets6", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Monthly retainer payable in advance by the 5th of each month", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets6", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Minimum engagement period: 6 months (to allow for meaningful SEO and campaign results)", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets6", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Ad spend to be deposited directly into respective ad platforms by the client", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets6", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "30-day notice period for termination after minimum engagement period", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets6", level: 0 }, spacing: { after: 120 }, children: [new TextRun({ text: "GST applicable as per government norms", size: 21, font: "Arial", color: DARK_TEXT })] }),

        // ===== 8. KPIs =====
        sectionHeading("8. Key Performance Indicators (KPIs)"),
        bodyText("Success will be measured against the following metrics, with baselines established in Month 1:"),
        spacer(60),

        new Table({
          width: { size: 9360, type: WidthType.DXA },
          columnWidths: [3120, 3120, 3120],
          rows: [
            new TableRow({ children: [
              makeCell("KPI", { width: 3120, bold: true, fontColor: WHITE, shading: BRAND_BLUE }),
              makeCell("Baseline (Month 1)", { width: 3120, bold: true, fontColor: WHITE, shading: BRAND_BLUE, align: AlignmentType.CENTER }),
              makeCell("6-Month Target", { width: 3120, bold: true, fontColor: WHITE, shading: BRAND_BLUE, align: AlignmentType.CENTER }),
            ]}),
            new TableRow({ children: [
              makeCell("Organic Traffic", { width: 3120, bold: true, shading: LIGHT_BG }),
              makeCell("To be established", { width: 3120, align: AlignmentType.CENTER, shading: LIGHT_BG }),
              makeCell("+40% growth", { width: 3120, align: AlignmentType.CENTER, shading: LIGHT_BG }),
            ]}),
            new TableRow({ children: [
              makeCell("Keyword Rankings (Top 10)", { width: 3120, bold: true }),
              makeCell("To be established", { width: 3120, align: AlignmentType.CENTER }),
              makeCell("25+ keywords", { width: 3120, align: AlignmentType.CENTER }),
            ]}),
            new TableRow({ children: [
              makeCell("Monthly Leads (MQLs)", { width: 3120, bold: true, shading: LIGHT_BG }),
              makeCell("To be established", { width: 3120, align: AlignmentType.CENTER, shading: LIGHT_BG }),
              makeCell("+50% growth", { width: 3120, align: AlignmentType.CENTER, shading: LIGHT_BG }),
            ]}),
            new TableRow({ children: [
              makeCell("Consultation Bookings", { width: 3120, bold: true }),
              makeCell("To be established", { width: 3120, align: AlignmentType.CENTER }),
              makeCell("+30% growth", { width: 3120, align: AlignmentType.CENTER }),
            ]}),
            new TableRow({ children: [
              makeCell("Email Open Rate", { width: 3120, bold: true, shading: LIGHT_BG }),
              makeCell("Industry avg: 15-25%", { width: 3120, align: AlignmentType.CENTER, shading: LIGHT_BG }),
              makeCell(">25%", { width: 3120, align: AlignmentType.CENTER, shading: LIGHT_BG }),
            ]}),
            new TableRow({ children: [
              makeCell("Website Bounce Rate", { width: 3120, bold: true }),
              makeCell("To be established", { width: 3120, align: AlignmentType.CENTER }),
              makeCell("<45%", { width: 3120, align: AlignmentType.CENTER }),
            ]}),
            new TableRow({ children: [
              makeCell("Core Web Vitals", { width: 3120, bold: true, shading: LIGHT_BG }),
              makeCell("To be established", { width: 3120, align: AlignmentType.CENTER, shading: LIGHT_BG }),
              makeCell("All Green (90+)", { width: 3120, align: AlignmentType.CENTER, shading: LIGHT_BG }),
            ]}),
            new TableRow({ children: [
              makeCell("Cost Per Lead (Paid)", { width: 3120, bold: true }),
              makeCell("To be established", { width: 3120, align: AlignmentType.CENTER }),
              makeCell("20% reduction by M6", { width: 3120, align: AlignmentType.CENTER }),
            ]}),
          ]
        }),

        // ===== 9. WHY ME =====
        sectionHeading("9. Why Choose Me"),
        new Paragraph({ numbering: { reference: "bullets7", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Full-stack digital marketing expertise: from technical SEO and Next.js website management to campaign execution and lead generation", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets7", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Hands-on Next.js development capability: can directly code, deploy, and optimize the website without depending on a separate dev team", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets7", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Data-driven approach: every decision backed by analytics, A/B testing, and ROI tracking", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets7", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Single point of contact: no handoffs between teams, faster turnaround, and deeper understanding of the brand", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "bullets7", level: 0 }, spacing: { after: 120 }, children: [new TextRun({ text: "Understanding of B2B enterprise marketing: experienced in marketing to CXO-level decision-makers in the technology and consulting space", size: 21, font: "Arial", color: DARK_TEXT })] }),

        // ===== 10. NEXT STEPS =====
        sectionHeading("10. Next Steps"),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Review and discuss this proposal", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Align on priorities, timelines, and any customizations", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Sign engagement agreement and onboarding", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 80 }, children: [new TextRun({ text: "Access handover (Google Analytics, Search Console, ad accounts, email platform, CMS)", size: 21, font: "Arial", color: DARK_TEXT })] }),
        new Paragraph({ numbering: { reference: "numbers", level: 0 }, spacing: { after: 120 }, children: [new TextRun({ text: "Kickoff and Month 1 execution begins", size: 21, font: "Arial", color: DARK_TEXT })] }),

        spacer(300),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          border: { top: { style: BorderStyle.SINGLE, size: 4, color: ACCENT_BLUE, space: 8 } },
          spacing: { before: 200 },
          children: [new TextRun({ text: "Thank you for considering this proposal.", size: 22, font: "Arial", color: MEDIUM_TEXT, italics: true })]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 60 },
          children: [new TextRun({ text: "I look forward to partnering with Decision Foundry to drive measurable digital growth.", size: 22, font: "Arial", color: MEDIUM_TEXT, italics: true })]
        }),

        spacer(200),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "[Your Name]  |  [your.email@example.com]  |  [+91 XXXXX XXXXX]", size: 20, font: "Arial", color: ACCENT_BLUE })]
        }),
      ]
    }
  ]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("D:/Projects/decisionfoundry/proposal/DecisionFoundry_Digital_Marketing_Proposal.docx", buffer);
  console.log("Proposal created successfully!");
});
