import { Metadata } from "next";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact Us | Decision Foundry",
  description:
    "Get in touch with Decision Foundry. Reach our Sales, Customer Success, Partnerships, or Marketing teams. Offices in New York, Ontario, and Bangalore.",
};

const contactCategories = [
  {
    title: "Sales",
    description:
      "Wondering if Decision Foundry is the right partner for your Salesforce journey? Chat with our team to see if there's a fit.",
    ctaText: "Let's Chat",
    ctaHref: "/book-a-consultation/",
  },
  {
    title: "Customer Success",
    description:
      "Need a hand using your Salesforce instance or managing your engagement with us? Let's get you connected with our customer success team.",
    ctaText: "Get Support",
    email: "clientsuccess@decisionfoundry.com",
  },
  {
    title: "Partnerships",
    description:
      "We're into co-marketing with awesome brands. Drop us a note and our Partnerships team will circle back.",
    ctaText: "Get in Touch",
    email: "partners@decisionfoundry.com",
  },
  {
    title: "Marketing & Press",
    description:
      "Working on a data story? If you have questions, we've got answers. Send us your media inquiries.",
    ctaText: "Email Us",
    email: "df.marketing-admin@decisionfoundry.com",
  },
];

const offices = [
  {
    city: "New York",
    address: "1325 Avenue of the Americas, 28th Floor, New York, NY 10019",
    phone: "+1 646 396 0346",
  },
  {
    city: "Ontario",
    address:
      "407 Iroquois Shore Road, Unit 8 Suite 129, Oakville, ON L6H 1M3 Canada",
    phone: "+1 226 289 1272",
  },
  {
    city: "Bangalore",
    address:
      "Golden Millenium, 69/1 Millers Road, Bangalore – 560052, India",
    phone: "+91 80 69628888",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <HeroBanner
        headline="We'd love to hear from you"
        subtitle="Whether you're curious about our services, a demo, or even press — we're ready to answer any and all questions."
        ctaText=""
        centered
        backgroundImage="/images/hero/our-story.png"
      />

      {/* Contact Categories */}
      <section className="py-16 md:py-20">
        <Container>
          <SectionHeading
            title="How Can We Help?"
            subtitle="Choose the team that best fits your needs."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactCategories.map((cat, index) => (
              <Card key={index} padding="lg" className="flex flex-col">
                <h3 className="mb-3 text-xl font-semibold text-dark-gray font-heading">
                  {cat.title}
                </h3>
                <p className="mb-6 flex-1 text-sm text-text-secondary leading-relaxed">
                  {cat.description}
                </p>
                {cat.email && (
                  <p className="mb-4 text-sm text-primary-blue break-all">
                    {cat.email}
                  </p>
                )}
                <Button
                  href={cat.ctaHref || (cat.email ? `mailto:${cat.email}` : "#")}
                  variant="outline"
                  size="sm"
                >
                  {cat.ctaText}
                </Button>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Office Locations */}
      <section className="py-16 md:py-20 bg-light-bg">
        <Container>
          <SectionHeading
            title="Our Offices"
            subtitle="Three global offices ready to serve you."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {offices.map((office, index) => (
              <Card key={index} padding="lg">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary-blue/10">
                  <svg
                    className="h-5 w-5 text-primary-blue"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-dark-gray font-heading">
                  {office.city}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {office.address}
                </p>
                <p className="mt-2 text-sm font-medium text-primary-blue">
                  {office.phone}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact Form */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-2xl">
            <SectionHeading
              title="Send Us a Message"
              subtitle="Fill out the form below and we'll get back to you shortly."
            />
            <form className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-sm font-medium text-dark-gray"
                  >
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full rounded-lg border border-border px-4 py-3 text-sm text-dark-gray placeholder:text-text-light focus:border-primary-blue focus:outline-none focus:ring-1 focus:ring-primary-blue"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium text-dark-gray"
                  >
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full rounded-lg border border-border px-4 py-3 text-sm text-dark-gray placeholder:text-text-light focus:border-primary-blue focus:outline-none focus:ring-1 focus:ring-primary-blue"
                    placeholder="you@company.com"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-sm font-medium text-dark-gray"
                >
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full rounded-lg border border-border px-4 py-3 text-sm text-dark-gray placeholder:text-text-light focus:border-primary-blue focus:outline-none focus:ring-1 focus:ring-primary-blue"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-dark-gray"
                >
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full rounded-lg border border-border px-4 py-3 text-sm text-dark-gray placeholder:text-text-light focus:border-primary-blue focus:outline-none focus:ring-1 focus:ring-primary-blue resize-none"
                  placeholder="Tell us how we can help..."
                />
              </div>
              <div>
                <Button type="submit" variant="primary" size="lg">
                  Send Message
                </Button>
              </div>
            </form>
          </div>
        </Container>
      </section>
    </>
  );
}
