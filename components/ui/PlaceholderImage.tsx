import { cn } from "@/lib/utils";

interface PlaceholderImageProps {
  className?: string;
  label?: string;
  aspectRatio?: "video" | "square" | "wide" | "hero";
}

export function PlaceholderImage({
  className,
  label,
  aspectRatio = "video",
}: PlaceholderImageProps) {
  const ratios = {
    video: "aspect-video",
    square: "aspect-square",
    wide: "aspect-[16/10] sm:aspect-[21/9]",
    hero: "aspect-[4/3] sm:aspect-[16/9] lg:aspect-[16/7] min-h-[220px] sm:min-h-0",
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[#e4eaf2] border border-border/80",
        ratios[aspectRatio],
        className
      )}
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.15)_0%,rgba(17,74,159,0.04)_100%)]" />
      {label && (
        <p className="absolute bottom-3 left-3 right-3 text-[11px] sm:text-xs text-text/55 bg-white/90 px-2.5 py-1.5 rounded-md border border-border/60">
          {label}
        </p>
      )}
    </div>
  );
}
