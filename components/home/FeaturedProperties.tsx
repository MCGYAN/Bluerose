import { PropertyCard } from "@/components/ui/PropertyCard";
import { HorizontalScrollRow, ScrollItem } from "@/components/ui/HorizontalScrollRow";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { properties } from "@/lib/data";
import { Button } from "@/components/ui/Button";

export function FeaturedProperties() {
  const featured = properties.slice(0, 4);

  return (
    <section className="home-section-padding bg-background">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 home-section-header">
          <SectionHeader
            label="Properties"
            title="Available developments"
            subtitle="Homes, townhouses, and land in Kasoa and Budumburam — with pricing and status listed upfront."
            className="mb-0 home-section-header"
          />
          <Button href="/properties" variant="outline" size="sm" className="w-full md:w-auto shrink-0">
            View all properties
          </Button>
        </div>

        <HorizontalScrollRow className="sm:hidden">
          {featured.map((property) => (
            <ScrollItem key={property.id}>
              <PropertyCard {...property} compact />
            </ScrollItem>
          ))}
        </HorizontalScrollRow>

        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {properties.map((property) => (
            <PropertyCard key={property.id} {...property} />
          ))}
        </div>
      </div>
    </section>
  );
}
