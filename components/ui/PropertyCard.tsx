import Link from "next/link";
import { PropertyCollageImage, getPropertyImageSlot } from "./PropertyCollageImage";
import { Button } from "./Button";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  id: string;
  name: string;
  location: string;
  price: string;
  status: string;
  className?: string;
  compact?: boolean;
}

export function PropertyCard({
  id,
  name,
  location,
  price,
  status,
  className,
  compact = false,
}: PropertyCardProps) {
  return (
    <article className={cn("card-interactive group", className)}>
      <Link href={`/properties/${id}`} className="block">
        <div className="relative overflow-hidden bg-border/30">
          <PropertyCollageImage
            slot={getPropertyImageSlot(id)}
            alt={name}
            aspectClass={compact ? "aspect-[4/3]" : "aspect-video"}
            className={cn("rounded-none property-card-media")}
          />
          <span
            className={cn(
              "absolute top-3 right-3 font-medium rounded-md bg-white/95 px-2 py-0.5 border border-border/60 text-text/80 shadow-soft",
              compact ? "text-[10px]" : "text-xs"
            )}
          >
            {status}
          </span>
        </div>
      </Link>

      <div className={compact ? "p-3" : "p-4 sm:p-5"}>
        <Link href={`/properties/${id}`} className="block">
          <h3
            className={cn(
              "font-heading font-semibold text-text leading-snug transition-colors duration-150",
              "group-hover:text-primary group-active:text-primary",
              compact ? "text-sm line-clamp-2 mb-1.5" : "text-lg sm:text-xl mb-2"
            )}
          >
            {name}
          </h3>
        </Link>

        <p
          className={cn(
            "text-text-muted",
            compact ? "text-[11px] mb-2" : "text-sm mb-3"
          )}
        >
          {location}
        </p>

        <p className={cn("text-primary font-bold", compact ? "text-sm mb-2.5" : "text-lg mb-4")}>
          From {price}
        </p>

        <Button
          href={`/properties/${id}`}
          variant="outline"
          size="sm"
          className={cn("w-full", compact && "text-xs py-2 min-h-0 h-8")}
        >
          View Property
        </Button>
      </div>
    </article>
  );
}
