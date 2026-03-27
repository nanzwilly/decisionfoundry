import { Container } from "@/components/ui/Container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Decision Foundry Privacy Policy - Learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-16 md:py-20">
      <Container className="max-w-3xl">
        <h1 className="text-4xl font-bold text-dark-gray mb-8 font-heading">Privacy Policy</h1>

        <div className="prose prose-lg max-w-none space-y-6 text-text-secondary">
          <p className="text-lg leading-relaxed">
            Decision Foundry (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is committed to protecting your privacy.
            This Privacy Policy describes how we collect, use, and share information when you visit our website or use our services.
          </p>

          <h2 className="text-2xl font-bold text-dark-gray mt-8 font-heading">Information We Collect</h2>
          <p>We may collect the following types of information:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Personal Information:</strong> Name, email address, phone number, company name, and job title when you fill out forms on our website.</li>
            <li><strong>Usage Data:</strong> Information about how you interact with our website, including pages visited, time spent, and referring URLs.</li>
            <li><strong>Device Information:</strong> Browser type, operating system, IP address, and device identifiers.</li>
          </ul>

          <h2 className="text-2xl font-bold text-dark-gray mt-8 font-heading">How We Use Your Information</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>To respond to your inquiries and provide requested services</li>
            <li>To send you relevant communications about our services</li>
            <li>To improve our website and user experience</li>
            <li>To comply with legal obligations</li>
          </ul>

          <h2 className="text-2xl font-bold text-dark-gray mt-8 font-heading">Data Sharing</h2>
          <p>
            We do not sell your personal information. We may share your information with trusted service
            providers who assist us in operating our website and delivering our services, subject to
            confidentiality agreements.
          </p>

          <h2 className="text-2xl font-bold text-dark-gray mt-8 font-heading">International Transfers</h2>
          <p>
            Your data may be transferred to and processed in the United States and India, where our
            offices are located. We ensure appropriate safeguards are in place for international data transfers.
          </p>

          <h2 className="text-2xl font-bold text-dark-gray mt-8 font-heading">Your Rights</h2>
          <p>You have the right to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate information</li>
            <li>Request deletion of your personal information</li>
            <li>Opt out of marketing communications</li>
          </ul>

          <h2 className="text-2xl font-bold text-dark-gray mt-8 font-heading">Contact Us</h2>
          <p>
            For privacy-related inquiries, please contact us at{" "}
            <a href="mailto:privacy@decisionfoundry.com" className="text-primary-blue hover:underline">
              privacy@decisionfoundry.com
            </a>.
          </p>
        </div>
      </Container>
    </section>
  );
}
