import type { Metadata } from "next";
import { Domine, Poppins, Mulish } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmallContactForm } from "@/components/layout/SmallContactForm";
import "./globals.css";

const domine = Domine({
  subsets: ["latin"],
  variable: "--font-domine",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const mulish = Mulish({
  subsets: ["latin"],
  variable: "--font-mulish",
  display: "swap",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Decision Foundry | Comprehensive Multi-Cloud and Data Solutions",
    template: "%s | Decision Foundry",
  },
  description:
    "Decision Foundry is a global Salesforce Crest Partner delivering comprehensive data and AI solutions — from data engineering to Salesforce implementation.",
  keywords: [
    "Salesforce",
    "Data Analytics",
    "Tableau",
    "Power BI",
    "Databricks",
    "Marketing Cloud",
    "Data Engineering",
    "AI Solutions",
  ],
  authors: [{ name: "Decision Foundry" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Decision Foundry",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${domine.variable} ${poppins.variable} ${mulish.variable} antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
        <SmallContactForm />
      </body>
    </html>
  );
}
