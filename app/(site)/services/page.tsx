import { services } from "@/lib/data";
import { PageHero } from "@/components/ui/PageHero";
import { PropertyCollageImage } from "@/components/ui/PropertyCollageImage";
import { CTASection } from "@/components/home/CTASection";

export const metadata = {
  title: "Services | BlueRose Limited",
  description:
    "Property development, sales, investment, land acquisition, and advisory services in the Kasoa and Budumburam corridor.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="How we help you own property"
        description="Development, sales, investment guidance, and land support — explained plainly, with no hidden steps."
      />

      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <article key={service.title} className="card-interactive overflow-hidden">
                <PropertyCollageImage
                  slot={index % 6}
                  alt={service.title}
                  className="rounded-none"
                />
                <div className="p-5 sm:p-6">
                  <h2 className="font-heading text-xl sm:text-2xl font-semibold text-text mb-3">
                    {service.title}
                  </h2>
                  <p className="text-text-muted leading-relaxed text-sm sm:text-base">
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
