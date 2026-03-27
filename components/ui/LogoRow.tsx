import Image from "next/image";
import { cn } from "@/lib/utils";

interface Logo {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

interface LogoRowProps {
  logos: Logo[];
  className?: string;
  grayscale?: boolean;
  cardStyle?: boolean;
}

export function LogoRow({ logos, className, grayscale = true, cardStyle = false }: LogoRowProps) {
  if (cardStyle) {
    return (
      <div
        className={cn(
          "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4",
          className
        )}
      >
        {logos.map((logo, index) => (
          <div
            key={index}
            className="flex items-center justify-center bg-white rounded-lg shadow-sm border border-gray-100 p-5 h-20 transition-shadow hover:shadow-md"
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              width={logo.width || 120}
              height={logo.height || 40}
              className={cn(
                "max-h-10 w-auto object-contain",
                grayscale &&
                  "opacity-70 grayscale transition-all hover:opacity-100 hover:grayscale-0"
              )}
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-8 md:gap-12",
        className
      )}
    >
      {logos.map((logo, index) => (
        <div key={index} className="flex items-center justify-center">
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width || 140}
            height={logo.height || 50}
            className={cn(
              "h-10 w-auto object-contain md:h-12",
              grayscale &&
                "opacity-60 grayscale transition-all hover:opacity-100 hover:grayscale-0"
            )}
          />
        </div>
      ))}
    </div>
  );
}
