import { testimonials } from "@/lib/data";
import { HorizontalScrollRow, ScrollItem } from "@/components/ui/HorizontalScrollRow";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { InitialsAvatar } from "@/components/ui/InitialsAvatar";
import { cn } from "@/lib/utils";

function TestimonialCard({
  testimonial,
  compact = false,
}: {
  testimonial: (typeof testimonials)[0];
  compact?: boolean;
}) {
  return (
    <figure className={cn("card-interactive h-full", compact ? "p-4" : "p-5 sm:p-6")}>
      <blockquote
        className={cn(
          "text-text-muted leading-relaxed mb-4",
          compact ? "text-xs line-clamp-5" : "text-sm sm:text-base"
        )}
      >
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <figcaption className={cn("flex items-center gap-3 border-t border-border pt-3", compact && "gap-2.5")}>
        <InitialsAvatar name={testimonial.name} size={compact ? "sm" : "md"} />
        <div className="min-w-0">
          <p className={cn("font-semibold text-text", compact ? "text-sm" : "text-base")}>
            {testimonial.name}
          </p>
          <p className={cn("text-text-muted", compact ? "text-[11px]" : "text-sm")}>
            {testimonial.role}, {testimonial.location}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  return (
    <section className="home-section-padding bg-white">
      <div className="section-container">
        <SectionHeader
          label="Clients"
          title="What buyers say about working with us"
          subtitle="Homeowners and investors from Kasoa, Budumburam, Accra, and abroad."
          align="center"
        />

        <HorizontalScrollRow className="md:hidden">
          {testimonials.map((t) => (
            <ScrollItem key={t.id} width="lg">
              <TestimonialCard testimonial={t} compact />
            </ScrollItem>
          ))}
        </HorizontalScrollRow>

        <div className="hidden md:grid md:grid-cols-2 gap-4 sm:gap-6">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
