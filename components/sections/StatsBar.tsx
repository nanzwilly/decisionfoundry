import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

interface Stat {
  value: string;
  label: string;
  icon?: string;
}

interface StatsBarProps {
  stats: Stat[];
  dark?: boolean;
  className?: string;
}

export function StatsBar({ stats, dark = true, className }: StatsBarProps) {
  return (
    <section
      className={cn(
        "py-12",
        dark ? "bg-primary-blue text-white" : "bg-light-bg text-dark-gray",
        className
      )}
    >
      <Container>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center flex flex-col items-center">
              {stat.icon && (
                <Image
                  src={stat.icon}
                  alt=""
                  width={40}
                  height={40}
                  className={cn("mb-3", dark && "brightness-0 invert")}
                />
              )}
              <p className="text-3xl font-bold md:text-4xl font-heading">{stat.value}</p>
              <p
                className={cn(
                  "mt-2 text-sm font-medium",
                  dark ? "text-white/80" : "text-text-secondary"
                )}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
