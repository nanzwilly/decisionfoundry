import { Metadata } from "next";
import { StatsBar } from "@/components/sections/StatsBar";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import ConsultationForm from "./ConsultationForm";

export const metadata: Metadata = {
  title: "Book a Consultation | Decision Foundry",
  description:
    "Stop wasting time. Start fixing what's broken. Book a free 15-minute consultation with Decision Foundry's Salesforce and data strategists.",
};

const stats = [
  { value: "800+", label: "Projects Delivered on Salesforce Products" },
  { value: "10+", label: "Years of Salesforce Intelligence Experience" },
  { value: "140+", label: "Salesforce Experts Ready to Help You" },
  { value: "85+", label: "Salesforce Certifications" },
];

const benefits = [
  "If your investment isn't pulling its weight, we'll tell you why — and what to do about it.",
  "Data silos? Inefficient ops? Customer engagement stuck in neutral?",
  "We don't gloss over the symptoms — we get to the root. Fast. We don't just implement. We partner.",
  "We listen hard. We challenge assumptions. And we don't stop at \"go-live.\"",
];

export default function BookConsultationPage() {
  return (
    <>
      {/* Hero with form side-by-side */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#e8edf5] via-[#f0f3f8] to-[#e5eaf2] py-16 md:py-24">
        {/* Subtle decorative grid pattern */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: "radial-gradient(circle, #066aab 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />

        <Container className="relative z-10">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            {/* Left: headline + benefits */}
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-dark-gray/60">
                Talk to a Strategist
              </p>
              <h1 className="text-4xl font-bold leading-[1.1] text-dark-gray md:text-5xl lg:text-[3.5rem] font-heading">
                Stop wasting time.
                <br />
                Start fixing what&apos;s broken.
              </h1>

              <div className="mt-10 space-y-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center">
                      <svg viewBox="0 0 24 24" className="h-5 w-5 text-magenta" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <circle cx="12" cy="12" r="10" strokeOpacity="0.3" />
                        <path d="M8 12.5l2.5 2.5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <p className="text-base text-dark-gray/70 leading-relaxed">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: form card */}
            <Card padding="none" className="shadow-2xl overflow-hidden">
              <div className="p-8 md:p-10">
                <p className="mb-1 text-xs font-bold uppercase tracking-[0.15em] text-dark-gray">
                  Less Talk. More Action.
                </p>
                <p className="mb-8 text-xl font-semibold text-primary-blue font-heading flex items-center gap-2">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M13 5l7 7-7 7M5 12h14" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Lock in your 15-minute consultation
                </p>
                <ConsultationForm />
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <StatsBar stats={stats} />
    </>
  );
}
