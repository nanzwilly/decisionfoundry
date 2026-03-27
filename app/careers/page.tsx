import { Metadata } from "next";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { IconCardGrid } from "@/components/sections/IconCardGrid";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Careers | Decision Foundry",
  description:
    "Data Led. People Powered. Join Decision Foundry and shape the future of data engineering. Explore open roles, benefits, and our culture of innovation.",
};

const culturePillars = [
  {
    title: "A Culture of Openness and Support",
    description:
      "Nurturing a workplace where voices are heard, questions welcomed, and support is always available.",
  },
  {
    title: "One Team, One Purpose",
    description:
      "Working globally as one team with shared goals to build meaningful solutions creating client impact.",
  },
  {
    title: "Growing Together, Building Leaders",
    description:
      "Creating opportunities for skill expansion and career development through training, mentorship, and hands-on projects.",
  },
  {
    title: "Energy That Inspires Innovation",
    description:
      "A dynamic environment encouraging curiosity, celebrating ideas, and rewarding results.",
  },
];

const benefits = [
  {
    title: "Flexible Working Hours",
    description:
      "Choose the schedule that matches your lifestyle and productivity rhythm.",
  },
  {
    title: "Adaptive Work Culture",
    description:
      "Work where you thrive best — whether in the office, at home, or a hybrid mix.",
  },
  {
    title: "Health & Life Insurance",
    description:
      "Comprehensive coverage so you and your family feel secure.",
  },
  {
    title: "Work-from-Home Support",
    description:
      "Reimbursements for home office setup, internet, and even wellness.",
  },
  {
    title: "Continuous Learning",
    description:
      "Certifications, training, and growth opportunities in emerging data technologies.",
  },
  {
    title: "Mental Wellness Support",
    description:
      "Confidential sessions and resources to stay balanced and energized.",
  },
  {
    title: "Recognition & Rewards",
    description:
      "Celebrating achievements, big and small, with meaningful recognition.",
  },
  {
    title: "Special Occasion Perks",
    description:
      "Extra joy for birthdays, milestones, and personal celebrations.",
  },
  {
    title: "Work-Life Balance",
    description:
      "A wide range of leave options so you can prioritize what matters most.",
  },
  {
    title: "Global Collaboration",
    description:
      "Work alongside talented colleagues across three continents and diverse backgrounds.",
  },
];

const givingBackStats = [
  { value: "1,513", label: "Trees Planted" },
  { value: "227", label: "Tons of CO₂ Absorbed" },
  { value: "189", label: "Working Hours Created" },
  { value: "9", label: "Countries Benefited" },
];

export default function CareersPage() {
  return (
    <>
      {/* Hero */}
      <HeroBanner
        headline="Data Led. People Powered."
        subtitle="Join us in shaping the future of data engineering."
        ctaText="Explore Careers"
        ctaHref="https://apply.workable.com/decisionfoundry/"
        backgroundImage="/images/hero/our-story.png"
      />

      {/* Mission */}
      <section className="py-16 md:py-20">
        <Container>
          <SectionHeading
            title="Why Decision Foundry?"
            subtitle="We believe data has the power to transform businesses — and people with creativity will make that happen."
          />
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-lg leading-relaxed text-text-secondary">
              At Decision Foundry, we are passionate about solving complex
              challenges in data and analytics. By bringing brilliant minds
              together, we engineer solutions that combine modern data platforms
              with cutting-edge AI to help the world&apos;s leading companies
              move smarter and faster.
            </p>
          </div>
        </Container>
      </section>

      {/* Culture Pillars */}
      <IconCardGrid
        title="Life at Decision Foundry"
        subtitle="A workplace built on openness, purpose, growth, and innovation."
        cards={culturePillars}
        columns={4}
        className="bg-light-bg"
      />

      {/* Benefits */}
      <section className="py-16 md:py-20">
        <Container>
          <SectionHeading
            title="Benefits & Perks"
            subtitle="We invest in our people so they can do their best work."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <Card key={index} padding="md">
                <h3 className="mb-2 text-base font-semibold text-dark-gray font-heading">
                  {benefit.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {benefit.description}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Giving Back */}
      <section className="py-16 md:py-20 bg-dark-gray text-white">
        <Container>
          <SectionHeading
            title="Giving Back"
            subtitle="Making a positive impact on the planet through our partnership with Evertreen."
            light
          />
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-lg leading-relaxed text-white/80">
              We&apos;ve partnered with Evertreen to offset our emissions by
              planting trees in nine countries. To date, our trees have absorbed
              75,000 kg of CO₂, the equivalent of more than 186,000 miles
              driven by an average car.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {givingBackStats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl font-bold md:text-4xl font-heading">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-white/80">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Open Positions */}
      <section className="py-16 md:py-20">
        <Container className="text-center">
          <SectionHeading
            title="Open Positions"
            subtitle="Browse our current openings and find the role that's right for you."
          />
          <Button
            href="https://apply.workable.com/decisionfoundry/"
            variant="primary"
            size="lg"
          >
            View All Openings on Workable
          </Button>
        </Container>
      </section>

      {/* CTA */}
      <CTASection
        headline="Start Your Data Experience Journey With Us"
        subtitle="Schedule a call to get started and explore opportunities at Decision Foundry."
        ctaText="Schedule a Call"
        variant="blue"
      />
    </>
  );
}
