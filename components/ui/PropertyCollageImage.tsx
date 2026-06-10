import Image from "next/image";
import { cn } from "@/lib/utils";

interface PropertyCollageImageProps {
  slot: number;
  alt: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
}

/** Crops one cell from the 3×2 property mockup collage (slots 0–5). */
export function PropertyCollageImage({
  slot,
  alt,
  className,
  aspectClass = "aspect-video",
  priority = false,
}: PropertyCollageImageProps) {
  const col = slot % 3;
  const row = Math.floor(slot / 3);

  return (
    <div
      className={cn("relative overflow-hidden bg-background", aspectClass, className)}
    >
      <Image
        src="/properties-collage.png"
        alt={alt}
        width={1800}
        height={1200}
        priority={priority}
        className="absolute max-w-none w-[300%] h-[200%] object-cover"
        style={{
          left: `${-col * 100}%`,
          top: `${-row * 100}%`,
        }}
      />
    </div>
  );
}

export const propertyImageSlots: Record<string, number> = {
  "bluerose-gardens": 0,
  "bluerose-residence": 1,
  "bluerose-heights": 2,
  "bluerose-greens": 3,
  "bluerose-court": 4,
  "bluerose-villas": 5,
};

export function getPropertyImageSlot(id: string): number {
  return propertyImageSlots[id] ?? 0;
}

/** Match project or media titles to the closest collage cell. */
export function getProjectImageSlot(name: string): number {
  const lower = name.toLowerCase();
  if (lower.includes("heights")) return 2;
  if (lower.includes("court")) return 4;
  if (lower.includes("gardens")) return 0;
  if (lower.includes("residence")) return 1;
  if (lower.includes("greens")) return 3;
  if (lower.includes("villas")) return 5;
  return 0;
}
