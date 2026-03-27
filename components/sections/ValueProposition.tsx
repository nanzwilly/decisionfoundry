import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

interface ValuePropositionProps {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  reversed?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function ValueProposition({
  title,
  description,
  image,
  imageAlt = "",
  reversed = false,
  className,
  children,
}: ValuePropositionProps) {
  return (
    <section className={cn("py-16 md:py-20", className)}>
      <Container>
        <div
          className={cn(
            "grid items-center gap-12 md:grid-cols-2",
            reversed && "md:[&>*:first-child]:order-2"
          )}
        >
          <div>
            <h2 className="text-3xl font-bold text-dark-gray md:text-4xl font-heading">
              {title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-text-secondary">{description}</p>
            {children}
          </div>
          {image && (
            <div className="relative aspect-video overflow-hidden rounded-xl">
              <Image
                src={image}
                alt={imageAlt}
                fill
                className="object-cover"
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
