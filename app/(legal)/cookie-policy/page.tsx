import { Container } from "@/components/ui/Container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Decision Foundry Cookie Policy - Learn how we use cookies on our website.",
};

export default function CookiePolicyPage() {
  return (
    <section className="py-16 md:py-20">
      <Container className="max-w-3xl">
        <h1 className="text-4xl font-bold text-dark-gray mb-8 font-heading">Cookie Policy</h1>

        <div className="prose prose-lg max-w-none space-y-6 text-text-secondary">
          <p className="text-lg leading-relaxed">
            This Cookie Policy explains how Decision Foundry (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) uses cookies
            and similar tracking technologies on our website.
          </p>

          <h2 className="text-2xl font-bold text-dark-gray mt-8 font-heading">What Are Cookies?</h2>
          <p>
            Cookies are small text files that are placed on your computer or mobile device when you visit
            a website. They are widely used to make websites work more efficiently, provide a better user
            experience, and provide information to the owners of the site.
          </p>

          <h2 className="text-2xl font-bold text-dark-gray mt-8 font-heading">How We Use Cookies</h2>
          <p>We use both first-party and third-party cookies for the following purposes:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Essential Cookies:</strong> Required for the website to function properly.</li>
            <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website using Google Analytics and Google Tag Manager.</li>
            <li><strong>Marketing Cookies:</strong> Used to track visitors across websites to display relevant advertisements.</li>
            <li><strong>Preference Cookies:</strong> Remember your settings and preferences for future visits.</li>
          </ul>

          <h2 className="text-2xl font-bold text-dark-gray mt-8 font-heading">Third-Party Cookies</h2>
          <p>
            We use Google Tag Manager (GTM) to manage and deploy marketing tags on our website.
            This may set cookies from Google and other third-party analytics providers.
          </p>

          <h2 className="text-2xl font-bold text-dark-gray mt-8 font-heading">Managing Cookies</h2>
          <p>
            You can control and manage cookies through your browser settings. Most browsers allow you to
            refuse or delete cookies. Please note that disabling cookies may affect the functionality of
            our website.
          </p>

          <h2 className="text-2xl font-bold text-dark-gray mt-8 font-heading">Contact Us</h2>
          <p>
            If you have questions about our use of cookies, please contact us at{" "}
            <a href="mailto:privacy@decisionfoundry.com" className="text-primary-blue hover:underline">
              privacy@decisionfoundry.com
            </a>.
          </p>
        </div>
      </Container>
    </section>
  );
}
