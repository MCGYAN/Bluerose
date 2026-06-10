import Image from "next/image";
import Link from "next/link";
import { mediaItems } from "@/lib/data";
import { PropertyCollageImage, getProjectImageSlot } from "@/components/ui/PropertyCollageImage";
import { HorizontalScrollRow, ScrollItem } from "@/components/ui/HorizontalScrollRow";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function MediaCard({
  item,
  compact = false,
}: {
  item: (typeof mediaItems.news)[0];
  compact?: boolean;
}) {
  return (
    <article className={cn("card-interactive group h-full flex flex-col")}>
      <div className="overflow-hidden">
        <PropertyCollageImage
          slot={getProjectImageSlot(item.title)}
          alt={item.title}
          aspectClass={compact ? "aspect-[4/3]" : "aspect-video"}
          className="rounded-none property-card-media"
        />
      </div>
      <div className={cn("flex flex-col flex-1", compact ? "p-3" : "p-5")}>
        <p className={cn("text-primary/70 font-medium uppercase tracking-wide", compact ? "text-[10px] mb-1" : "text-xs mb-2")}>
          {item.category}
        </p>
        <h3 className={cn("font-heading font-semibold text-text line-clamp-2", compact ? "text-sm mb-1" : "text-lg mb-2")}>
          {item.title}
        </h3>
        <p className={cn("text-text-muted line-clamp-2 mt-auto", compact ? "text-[11px] mb-1" : "text-sm mb-2")}>
          {item.excerpt}
        </p>
        <time className={cn("text-text-muted/70", compact ? "text-[10px]" : "text-xs")}>
          {item.date}
        </time>
      </div>
    </article>
  );
}

export function MediaSection() {
  const allCards = [
    ...mediaItems.news,
    ...mediaItems.updates,
    ...mediaItems.insights,
  ];
  const mobileCards = allCards.slice(0, 4);
  const desktopCards = allCards.slice(0, 6);

  return (
    <section className="home-section-padding bg-background">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 home-section-header">
          <SectionHeader
            label="News"
            title="Updates from our sites"
            subtitle="Construction progress, company news, and notes on the local property market."
            className="mb-0 home-section-header"
          />
          <Button href="/media" variant="outline" size="sm" className="w-full md:w-auto shrink-0">
            All updates
          </Button>
        </div>

        <Link
          href="/media#videos"
          className="block mb-5 sm:mb-8 rounded-xl sm:rounded-2xl overflow-hidden border border-border group active:opacity-95 transition-opacity"
        >
          <div className="aspect-[16/10] sm:aspect-[21/9] relative">
            <Image
              src="/featured-video-poster.png"
              alt="BlueRose development site tour"
              fill
              sizes="(max-width: 768px) 100vw, 1280px"
              className="object-cover object-[center_55%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-left">
              <p className="text-white/75 text-xs mb-1">Featured</p>
              <p className="text-white font-heading text-lg sm:text-xl font-semibold group-hover:underline underline-offset-4">
                Watch: BlueRose City development tour
              </p>
            </div>
          </div>
        </Link>

        <HorizontalScrollRow className="sm:hidden">
          {mobileCards.map((item) => (
            <ScrollItem key={item.id + item.category}>
              <MediaCard item={item} compact />
            </ScrollItem>
          ))}
        </HorizontalScrollRow>

        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {desktopCards.map((item) => (
            <MediaCard key={item.id + item.category} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
