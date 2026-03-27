import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
  as?: "h1" | "h2" | "h3";
  light?: boolean;
}

export function SectionHeading({
  title,
  subtitle,
  centered = true,
  className,
  as: Tag = "h2",
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={cn(centered && "text-center", "mb-10", className)}>
      <Tag
        className={cn(
          "font-heading font-bold",
          Tag === "h1" && "text-4xl md:text-5xl",
          Tag === "h2" && "text-3xl md:text-4xl",
          Tag === "h3" && "text-2xl md:text-3xl",
          light ? "text-white" : "text-dark-gray"
        )}
      >
        {title}
      </Tag>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-lg max-w-3xl",
            centered && "mx-auto",
            light ? "text-white/80" : "text-text-secondary"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
