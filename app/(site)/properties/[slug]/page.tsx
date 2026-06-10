import { notFound } from "next/navigation";
import { properties, paymentPlans } from "@/lib/data";
import { PropertyCollageImage, getPropertyImageSlot } from "@/components/ui/PropertyCollageImage";
import { Button } from "@/components/ui/Button";
import { MobilePropertyBar, MobilePropertyBarSpacer } from "@/components/ui/MobilePropertyBar";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return properties.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const property = properties.find((p) => p.id === slug);
  if (!property) return { title: "Property Not Found" };
  return {
    title: `${property.name} | BlueRose Limited`,
    description: property.description,
  };
}

export default async function PropertyDetailPage({ params }: Props) {
  const { slug } = await params;
  const property = properties.find((p) => p.id === slug);
  if (!property) notFound();

  return (
    <>
      <section className="bg-background pt-4 sm:pt-8 pb-4">
        <div className="section-container">
          <PropertyCollageImage
            slot={getPropertyImageSlot(property.id)}
            alt={`${property.name} — main photo`}
            aspectClass="aspect-[16/10] sm:aspect-video"
            className="rounded-xl sm:rounded-2xl mb-3 sm:mb-4 shadow-card"
            priority
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
            {[0, 1, 2, 3].map((offset) => {
              const slot = (getPropertyImageSlot(property.id) + offset) % 6;
              return (
                <PropertyCollageImage
                  key={offset}
                  slot={slot}
                  alt={`${property.name} — photo ${offset + 1}`}
                  aspectClass="aspect-square"
                  className="rounded-lg"
                />
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-12 bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            <div className="lg:col-span-2 order-2 lg:order-1">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-success/10 text-success">
                  {property.status}
                </span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary">
                  {property.type}
                </span>
              </div>
              <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-text mb-2 sm:mb-3">
                {property.name}
              </h1>
              <p className="text-text-muted mb-4 sm:mb-6 text-sm sm:text-base">
                {property.location}
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-primary mb-6 sm:mb-8">
                From {property.price}
              </p>

              {property.bedrooms > 0 && (
                <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-border text-sm">
                  <div>
                    <dt className="text-text-muted mb-0.5">Bedrooms</dt>
                    <dd className="font-semibold text-text">{property.bedrooms}</dd>
                  </div>
                  <div>
                    <dt className="text-text-muted mb-0.5">Bathrooms</dt>
                    <dd className="font-semibold text-text">{property.bathrooms}</dd>
                  </div>
                  <div>
                    <dt className="text-text-muted mb-0.5">Size</dt>
                    <dd className="font-semibold text-text">{property.area}</dd>
                  </div>
                </dl>
              )}

              <h2 className="font-heading text-xl sm:text-2xl font-semibold text-text mb-3 sm:mb-4">
                About this property
              </h2>
              <p className="text-text/70 leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">
                {property.description}
              </p>

              <h2 className="font-heading text-xl sm:text-2xl font-semibold text-text mb-3 sm:mb-4">
                Features
              </h2>
              <ul className="list-check mb-6 sm:mb-8">
                {property.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              <h2 className="font-heading text-xl sm:text-2xl font-semibold text-text mb-3 sm:mb-4">
                Amenities
              </h2>
              <ul className="list-check mb-6 sm:mb-8">
                {property.amenities.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>

              <h2 className="font-heading text-xl sm:text-2xl font-semibold text-text mb-3 sm:mb-4">
                Location
              </h2>
              <div className="surface-card p-5 sm:p-6 mb-2">
                <p className="font-medium text-text mb-1">{property.location}</p>
                <p className="text-sm text-text-muted leading-relaxed">
                  Site visits can be arranged through our sales team. Contact us to confirm
                  directions and available viewing times for this development.
                </p>
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-6">
              <div className="surface-card p-4 sm:p-6 lg:sticky lg:top-24">
                <h3 className="font-heading text-lg sm:text-xl font-semibold text-text mb-4">
                  Payment Plans
                </h3>
                <div className="space-y-3 sm:space-y-4 mb-5 sm:mb-6">
                  {paymentPlans.map((plan) => (
                    <div
                      key={plan.id}
                      className="bg-white rounded-xl p-4 border border-border/50"
                    >
                      <p className="font-semibold text-text text-sm">{plan.title}</p>
                      <p className="text-xs text-text/50 mt-1">
                        {plan.downPayment} down · {plan.duration}
                      </p>
                      <p className="text-sm text-success font-medium mt-1">
                        {plan.estimate}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="hidden lg:flex flex-col space-y-3">
                  <Button href="/contact#site-visit" className="w-full">
                    Book Site Visit
                  </Button>
                  <Button href="/payment-plan" variant="outline" className="w-full">
                    Request Payment Plan
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MobilePropertyBarSpacer />
      <MobilePropertyBar />
    </>
  );
}
