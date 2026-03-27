import { Container } from "@/components/ui/Container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Decision Foundry Terms of Service - Read our terms and conditions for using our website and services.",
};

export default function TermsOfServicePage() {
  return (
    <section className="py-16 md:py-20">
      <Container className="max-w-3xl">
        <h1 className="text-4xl font-bold text-dark-gray mb-8 font-heading">Terms of Service</h1>

        <div className="prose prose-lg max-w-none space-y-6 text-text-secondary">
          <p className="text-lg leading-relaxed">
            These Terms of Service (&ldquo;Terms&rdquo;) govern your use of the Decision Foundry website and services.
            By accessing or using our website, you agree to be bound by these Terms.
          </p>

          <h2 className="text-2xl font-bold text-dark-gray mt-8 font-heading">Use of Website</h2>
          <p>
            You may use our website for lawful purposes only. You agree not to use our website in any way
            that could damage, disable, or impair the website or interfere with any other party&apos;s use of
            the website.
          </p>

          <h2 className="text-2xl font-bold text-dark-gray mt-8 font-heading">Intellectual Property</h2>
          <p>
            All content on this website, including text, graphics, logos, images, and software, is the
            property of Decision Foundry or its content suppliers and is protected by intellectual property laws.
          </p>

          <h2 className="text-2xl font-bold text-dark-gray mt-8 font-heading">Disclaimer</h2>
          <p>
            The information provided on this website is for general informational purposes only. While we
            strive to keep the information accurate and up-to-date, we make no warranties or representations
            about the accuracy, completeness, or suitability of the information.
          </p>

          <h2 className="text-2xl font-bold text-dark-gray mt-8 font-heading">Limitation of Liability</h2>
          <p>
            Decision Foundry shall not be liable for any indirect, incidental, special, or consequential
            damages arising from your use of the website or services, even if we have been advised of the
            possibility of such damages.
          </p>

          <h2 className="text-2xl font-bold text-dark-gray mt-8 font-heading">Third-Party Content</h2>
          <p>
            Our website may contain links to third-party websites or content. We are not responsible for
            the content, policies, or practices of any third-party websites.
          </p>

          <h2 className="text-2xl font-bold text-dark-gray mt-8 font-heading">Indemnification</h2>
          <p>
            You agree to indemnify and hold Decision Foundry harmless from any claims, losses, or damages
            arising from your use of our website or violation of these Terms.
          </p>

          <h2 className="text-2xl font-bold text-dark-gray mt-8 font-heading">Changes to Terms</h2>
          <p>
            We reserve the right to modify these Terms at any time. Changes will be effective immediately
            upon posting on our website.
          </p>

          <h2 className="text-2xl font-bold text-dark-gray mt-8 font-heading">Contact Us</h2>
          <p>
            If you have questions about these Terms, please contact us at{" "}
            <a href="mailto:sales@decisionfoundry.com" className="text-primary-blue hover:underline">
              sales@decisionfoundry.com
            </a>.
          </p>
        </div>
      </Container>
    </section>
  );
}
