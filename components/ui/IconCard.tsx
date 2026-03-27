import Image from "next/image";
import { Card } from "./Card";
import { cn } from "@/lib/utils";

interface IconCardProps {
  icon?: string;
  iconElement?: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}

export function IconCard({ icon, iconElement, title, description, className }: IconCardProps) {
  return (
    <Card className={cn("flex flex-col items-start", className)}>
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary-blue/10">
        {iconElement ? (
          iconElement
        ) : icon ? (
          <Image src={icon} alt="" width={32} height={32} className="h-8 w-8" />
        ) : (
          <div className="h-8 w-8 rounded bg-primary-blue/20" />
        )}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-dark-gray font-heading">{title}</h3>
      <p className="text-sm leading-relaxed text-text-secondary">{description}</p>
    </Card>
  );
}
