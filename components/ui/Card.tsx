import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

const paddings = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function Card({
  children,
  className,
  hover = true,
  padding = "md",
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-white",
        "shadow-[6px_6px_9px_rgba(0,0,0,0.1)]",
        hover && "transition-shadow duration-300 hover:shadow-[6px_6px_12px_rgba(0,0,0,0.15)]",
        paddings[padding],
        className
      )}
    >
      {children}
    </div>
  );
}
