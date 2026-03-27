import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface HeroBannerProps {
  headline: string;
  subtitle?: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  backgroundImage?: string;
  sideImage?: string;
  sideImageAlt?: string;
  dark?: boolean;
  centered?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function HeroBanner({
  headline,
  subtitle,
  description,
  ctaText = "Talk to Us",
  ctaHref = "/book-a-consultation/",
  secondaryCtaText,
  secondaryCtaHref,
  backgroundImage,
  sideImage,
  sideImageAlt = "",
  dark = true,
  centered = false,
  className,
  children,
}: HeroBannerProps) {
  const hasSideImage = sideImage && !centered;

  return (
    <section
      className={cn(
        "relative overflow-hidden py-14 md:py-20",
        dark ? "bg-dark-gray text-white" : "bg-light-bg text-dark-gray",
        className
      )}
      style={
        backgroundImage
          ? {
              backgroundImage: `linear-gradient(rgba(5, 10, 20, 0.82), rgba(5, 10, 20, 0.78)), url(${backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      {/* Decorative gradient overlay when no bg image */}
      {!backgroundImage && dark && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary-blue/20 via-transparent to-magenta/10" />
      )}

      {/* Decorative shapes */}
      {dark && (
        <>
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-primary-blue/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-magenta/10 blur-3xl" />
        </>
      )}

      <Container className={cn("relative z-10", centered && "text-center")}>
        <div
          className={cn(
            hasSideImage
              ? "grid grid-cols-1 items-center gap-12 lg:grid-cols-2"
              : ""
          )}
        >
          <div className={cn("max-w-3xl", centered && "mx-auto")}>
            <h1 className="text-3xl font-bold leading-tight md:text-4xl lg:text-5xl font-heading">
              {headline}
            </h1>
            {subtitle && (
              <p
                className={cn(
                  "mt-3 text-base md:text-lg leading-relaxed font-medium italic",
                  dark ? "text-white/90" : "text-text-secondary"
                )}
              >
                {subtitle}
              </p>
            )}
            {description && (
              <p
                className={cn(
                  "mt-3 text-sm leading-relaxed max-w-2xl",
                  dark ? "text-white/70" : "text-text-secondary",
                  centered && "mx-auto"
                )}
              >
                {description}
              </p>
            )}
            {(ctaText || secondaryCtaText) && (
              <div
                className={cn(
                  "mt-8 flex flex-wrap gap-4",
                  centered && "justify-center"
                )}
              >
                {ctaText && (
                  <Button
                    href={ctaHref}
                    variant={dark ? "white" : "primary"}
                    size="lg"
                  >
                    {ctaText}
                  </Button>
                )}
                {secondaryCtaText && secondaryCtaHref && (
                  <Button
                    href={secondaryCtaHref}
                    variant="outline"
                    size="lg"
                    className={
                      dark
                        ? "border-white text-white hover:bg-white hover:text-dark-gray"
                        : ""
                    }
                  >
                    {secondaryCtaText}
                  </Button>
                )}
              </div>
            )}
            {children}
          </div>

          {/* Side Image */}
          {hasSideImage && (
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative">
                <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-primary-blue/20 to-magenta/20 blur-xl" />
                <Image
                  src={sideImage}
                  alt={sideImageAlt}
                  width={500}
                  height={400}
                  className="relative rounded-xl object-contain drop-shadow-2xl"
                  priority
                />
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
