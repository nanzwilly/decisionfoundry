import Image from "next/image";
import Link from "next/link";
import { Badge } from "./Badge";
import { cn } from "@/lib/utils";

interface ArticleCardProps {
  title: string;
  date?: string;
  category?: string;
  thumbnail?: string;
  href: string;
  className?: string;
}

export function ArticleCard({
  title,
  date,
  category,
  thumbnail,
  href,
  className,
}: ArticleCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group block overflow-hidden rounded-lg border border-border bg-white",
        "shadow-[6px_6px_9px_rgba(0,0,0,0.1)] transition-shadow duration-300",
        "hover:shadow-[6px_6px_12px_rgba(0,0,0,0.15)]",
        className
      )}
    >
      <div className="relative aspect-video overflow-hidden bg-light-bg">
        {thumbnail ? (
          <Image
            src={thumbnail}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <div className="h-12 w-12 rounded-lg bg-primary-blue/20" />
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="mb-2 flex items-center gap-2">
          {category && <Badge>{category}</Badge>}
          {date && <span className="text-xs text-text-light">{date}</span>}
        </div>
        <h3 className="text-base font-semibold text-dark-gray leading-snug group-hover:text-primary-blue transition-colors">
          {title}
        </h3>
      </div>
    </Link>
  );
}
