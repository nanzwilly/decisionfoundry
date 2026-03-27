import { Metadata } from "next";
import Image from "next/image";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { CTASection } from "@/components/sections/CTASection";
import { LogoCarousel } from "@/components/sections/LogoCarousel";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { partnerLogos } from "@/data/partners";

export const metadata: Metadata = {
  title: "About Us | Decision Foundry",
  description:
    "Learn about Decision Foundry — founded in 2016 from Nabler's BI team, we turn your data into decisions with certified data engineers and Salesforce specialists.",
};

const values = [
  {
    icon: "/images/about/icons/handshake-icon.png",
    title: "We sign it. We deliver it.",
    description:
      "This promise between us and our clients is a pact to deliver what we say. We work as a team to deliver through any reasonable situation worldwide. No exceptions.",
  },
  {
    icon: "/images/about/icons/accountability-icon.png",
    title: "Be accountable. Create accountability.",
    description:
      "A-teams want accountability. When we say we're going to get something done, we do it. And when others tell you they will deliver, we also make them accountable.",
  },
  {
    icon: "/images/about/icons/hand-icon.png",
    title: "Be willing to raise your hand or extend it to others.",
    description:
      "Thriving is an organization that cares about you. For each other, the clients, and the quality of our work. Being part of a team means you share what you know yet are humble enough to ask for help when needed.",
  },
  {
    icon: "/images/about/icons/team-icon.png",
    title: "One Theme. One Team.",
    description:
      "There are no APAC, EMEA or US teams. There is no alternative culture. We all work toward a singular goal. No politics. No drama.",
  },
];

const approach = [
  {
    icon: "/images/about/approach/expertise-icon.svg",
    title: "Industry Leading Expertise",
    description:
      "Decades of experience unraveling the full value of data. Our advisory-led model combines proven best practices with deep domain expertise.",
    ctaText: "Industries We Serve",
    ctaHref: "/media-agency/",
  },
  {
    icon: "/images/about/approach/analytics-icon.svg",
    title: "Advanced Data & Analytics",
    description:
      "We transform fragmented information into unified, actionable insights through modern data engineering, BI, and automated analytics.",
    ctaText: "Our Data Activation Services",
    ctaHref: "/data-visualization-services/",
  },
  {
    icon: "/images/about/approach/ai-icon.svg",
    title: "AI & Innovation",
    description:
      "We use a Generative Insights and Data Experience approach to turn raw data into accurate, intelligent, predictive analytics.",
    ctaText: "Explore Our Agentic AI Packs",
    ctaHref: "/agentic-ai-services/",
  },
  {
    icon: "/images/about/approach/partnership-icon.svg",
    title: "Partnering for Success",
    description:
      "We are an extension of your team. Our relationships are rooted in trust and transparency, from strategy through implementation.",
    ctaText: "Explore Our Resources",
    ctaHref: "/resources/",
  },
];

const executives = [
  { name: "Seby Kallarakkal", title: "Executive Chairman", photo: "/images/team/seby.png", linkedin: "https://www.linkedin.com/in/sebykallarakkal/" },
  { name: "Anoop Nagendra", title: "President", photo: "/images/team/anoop.png", linkedin: "https://www.linkedin.com/in/anoop-nagendra/" },
  { name: "Asheel Monteiro", title: "SVP, Delivery and Client Success", photo: "/images/team/asheel.png", linkedin: "https://www.linkedin.com/in/asheel-monteiro/" },
  { name: "Aishwarya Bhatt", title: "SVP, Finance & Legal", photo: "/images/team/aishwarya.png", linkedin: "https://www.linkedin.com/in/aishwarya-b-846474200/" },
  { name: "Praveen Dalal", title: "SVP, People Functions", photo: "/images/team/praveen.png", linkedin: "https://www.linkedin.com/in/praveen-d-a4641713/" },
];

const leadership = [
  { name: "Lijindev Keloth", title: "Director of Data Engineering", photo: "/images/team/lijindev.png", linkedin: "https://www.linkedin.com/in/lijindev/" },
  { name: "Swaroop Thomas", title: "Director of BI", photo: "/images/team/swaroop.png", linkedin: "https://www.linkedin.com/in/swaroopthomas/" },
  { name: "Sridhar Vishwanathan", title: "Director of Salesforce Practice", photo: "/images/team/sridhar.png", linkedin: "https://www.linkedin.com/in/sridharvishwanathan/" },
  { name: "Hitesh Nayak", title: "Director of Data Science and AI", photo: "/images/team/hitesh.png", linkedin: "https://www.linkedin.com/in/hitesh-nayak/" },
  { name: "Caeleb Young", title: "Director of Sales", photo: "/images/team/caeleb.png", linkedin: "https://www.linkedin.com/in/Caelebyoung/" },
  { name: "Yolanda Caissie", title: "Director of Project Management", photo: "/images/team/yolanda.png", linkedin: "https://www.linkedin.com/in/yolandacaissie/" },
];

const certifications = [
  { src: "/images/certifications/aws.png", alt: "AWS Certified", width: 100, height: 67 },
  { src: "/images/certifications/azure.png", alt: "Azure Certified", width: 100, height: 67 },
  { src: "/images/certifications/pmp.png", alt: "PMP Certified", width: 80, height: 80 },
  { src: "/images/certifications/data-cloud.png", alt: "Salesforce Data Cloud", width: 120, height: 60 },
  { src: "/images/certifications/marketing-cloud.png", alt: "Marketing Cloud", width: 80, height: 80 },
  { src: "/images/certifications/power-bi-cert.png", alt: "Power BI Certified", width: 120, height: 32 },
  { src: "/images/certifications/tableau-cert.png", alt: "Tableau Certified", width: 120, height: 25 },
];

const recognitionBadges = [
  { src: "/images/certifications/crest-partner.png", alt: "Salesforce Crest Partner", width: 120, height: 43 },
  { src: "/images/certifications/delivery-partner.png", alt: "Salesforce Premier Delivery Partner", width: 120, height: 65 },
  { src: "/images/certifications/gptw-2024.png", alt: "Great Place to Work 2024-2025", width: 60, height: 103 },
  { src: "/images/certifications/gptw-2025-canada.png", alt: "Great Place to Work Canada 2025-2026", width: 60, height: 103 },
  { src: "/images/certifications/designrush.png", alt: "DesignRush", width: 80, height: 106 },
  { src: "/images/certifications/dreamin-sponsor.png", alt: "Dreamin' In Color Proud Sponsor", width: 100, height: 66 },
];

export default function AboutUsPage() {
  return (
    <>
      {/* Hero */}
      <HeroBanner
        headline="We turn your data into decisions."
        subtitle="Decision Foundry is data engineers and Salesforce specialists rolled into one, helping businesses bring clarity to their information and decisions."
        ctaText="Book a Strategy Call"
        ctaHref="/book-a-consultation/"
      />

      {/* Our Story */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold text-dark-gray md:text-4xl font-heading">
                Our Story
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-text-secondary">
                Decision Foundry began in 2016 as the Business Intelligence team
                within Nabler, focused on making data insights easier to understand
                and act on. What started with a handful of data visualization
                specialists grew into a dedicated practice helping businesses bring
                clarity to their information and decisions.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-text-secondary">
                At present Decision Foundry is data engineers and Salesforce
                specialists rolled into one, helping organizations unlock the
                full potential of their customer and operational data.
              </p>
            </div>
            <div className="flex justify-center">
              <Image
                src="/images/hero/our-story.png"
                alt="Decision Foundry team collaboration"
                width={489}
                height={674}
                className="rounded-xl shadow-lg"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-20 bg-light-bg">
        <Container>
          <SectionHeading
            title="Our Values"
            subtitle="A collaborative, purpose-driven culture built on integrity, fairness, and a relentless focus on our customers."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Card key={index} padding="lg" className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center">
                  <Image
                    src={value.icon}
                    alt=""
                    width={55}
                    height={55}
                    className="object-contain"
                  />
                </div>
                <h3 className="mb-3 text-lg font-semibold text-dark-gray font-heading">
                  {value.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Proven Approach */}
      <section className="py-16 md:py-20">
        <Container>
          <SectionHeading
            title="Our proven approach to delivering exceptional solutions."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {approach.map((item, index) => (
              <Card key={index} padding="lg" className="flex flex-col">
                <div className="mb-4 flex h-14 w-14 items-center justify-center">
                  <Image
                    src={item.icon}
                    alt=""
                    width={56}
                    height={56}
                    className="object-contain"
                  />
                </div>
                <h3 className="mb-3 text-lg font-semibold text-dark-gray font-heading">
                  {item.title}
                </h3>
                <p className="mb-4 flex-1 text-sm text-text-secondary leading-relaxed">
                  {item.description}
                </p>
                <Button href={item.ctaHref} variant="outline" size="sm">
                  {item.ctaText}
                </Button>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Executive Team */}
      <section className="py-16 md:py-20 bg-light-bg">
        <Container>
          <SectionHeading
            title="Our Executive Team"
            subtitle="The visionaries leading Decision Foundry forward."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {executives.map((exec, index) => (
              <Card key={index} padding="lg" className="text-center">
                <div className="mx-auto mb-4 h-24 w-24 overflow-hidden rounded-full bg-gray-100">
                  <Image
                    src={exec.photo}
                    alt={exec.name}
                    width={183}
                    height={183}
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-semibold text-dark-gray font-heading">
                  {exec.name}
                </h3>
                <p className="mt-1 text-sm text-text-secondary">{exec.title}</p>
                <a
                  href={exec.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center text-sm text-primary-blue hover:underline"
                >
                  <svg className="mr-1 h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn
                </a>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Leadership Team */}
      <section className="py-16 md:py-20">
        <Container>
          <SectionHeading
            title="Our Leadership Team"
            subtitle="The leaders driving execution and innovation across the organization."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((leader, index) => (
              <Card key={index} padding="md" className="flex items-center gap-4">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full bg-gray-100">
                  <Image
                    src={leader.photo}
                    alt={leader.name}
                    width={183}
                    height={183}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-dark-gray font-heading">
                    {leader.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-text-secondary">
                    {leader.title}
                  </p>
                  <a
                    href={leader.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center text-xs text-primary-blue hover:underline"
                  >
                    <svg className="mr-1 h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    LinkedIn
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Certified Expertise */}
      <section className="py-16 md:py-20 bg-light-bg">
        <Container>
          <SectionHeading
            title="Certified Expertise"
            subtitle="Industry-recognized certifications across major platforms."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="flex items-center justify-center bg-white rounded-lg shadow-sm border border-gray-100 p-4 h-24"
              >
                <Image
                  src={cert.src}
                  alt={cert.alt}
                  width={cert.width}
                  height={cert.height}
                  className="max-h-16 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Recognition & Awards */}
      <section className="py-16 md:py-20">
        <Container>
          <SectionHeading
            title="Recognition & Awards"
          />
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {recognitionBadges.map((badge, index) => (
              <div key={index} className="flex items-center justify-center">
                <Image
                  src={badge.src}
                  alt={badge.alt}
                  width={badge.width}
                  height={badge.height}
                  className="h-16 w-auto object-contain md:h-20"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Partnerships */}
      <LogoCarousel
        title="Partnerships"
        subtitle="We partner with the world's leading technology platforms."
        logos={partnerLogos}
        cardStyle
        className="bg-light-bg"
      />

      {/* CTA */}
      <CTASection
        headline="Start Your Data Experience Journey With Us"
        subtitle="Schedule a call to get started and discover how Decision Foundry can transform your data into decisions."
        ctaText="Schedule a Call"
        variant="blue"
      />
    </>
  );
}
