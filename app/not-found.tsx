import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="py-32 md:py-40">
      <Container className="text-center">
        <p className="text-8xl font-bold text-primary-blue font-heading">404</p>
        <h1 className="mt-4 text-3xl font-bold text-dark-gray md:text-4xl font-heading">
          Page Not Found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-text-secondary">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have been moved or no longer exists.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button href="/" variant="primary">
            Go Home
          </Button>
          <Button href="/contact/" variant="outline">
            Contact Us
          </Button>
        </div>
      </Container>
    </section>
  );
}
