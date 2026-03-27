import { Card } from "./Card";
import { cn } from "@/lib/utils";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role?: string;
  company?: string;
  rating?: number;
  className?: string;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={cn("h-5 w-5", i < rating ? "text-yellow-400" : "text-gray-200")}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialCard({
  quote,
  author,
  role,
  company,
  rating = 5,
  className,
}: TestimonialCardProps) {
  return (
    <Card className={cn("flex flex-col justify-between", className)} padding="lg">
      <div>
        <StarRating rating={rating} />
        <p className="mt-4 text-text-secondary leading-relaxed italic">
          &ldquo;{quote}&rdquo;
        </p>
      </div>
      <div className="mt-6 border-t border-border pt-4">
        <p className="font-semibold text-dark-gray">{author}</p>
        {(role || company) && (
          <p className="text-sm text-text-light">
            {role}
            {role && company && ", "}
            {company}
          </p>
        )}
      </div>
    </Card>
  );
}
