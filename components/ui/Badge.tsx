import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "blue" | "magenta" | "gray" | "cyan";
  className?: string;
}

const badgeVariants = {
  blue: "bg-primary-blue/10 text-primary-blue",
  magenta: "bg-magenta/10 text-magenta",
  gray: "bg-dark-gray/10 text-dark-gray",
  cyan: "bg-cyan/10 text-cyan",
};

export function Badge({ children, variant = "blue", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-3 py-1 text-xs font-semibold",
        badgeVariants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
