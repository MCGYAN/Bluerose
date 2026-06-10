import { Button } from "@/components/ui/Button";

export function CTASection() {
  return (
    <section className="home-section-padding bg-primary border-t border-primary-dark/20">
      <div className="section-container text-center">
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4 px-2 leading-snug max-w-2xl mx-auto">
          Come see the property before you decide
        </h2>
        <p className="text-white/80 text-sm sm:text-base max-w-xl mx-auto mb-8 px-2 leading-relaxed">
          Book a site visit at any of our developments. Our sales team will walk
          you through the units, paperwork, and payment options — no pressure.
        </p>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-none mx-auto">
          <Button href="/contact#site-visit" size="lg" variant="white" className="w-full sm:w-auto">
            Book site visit
          </Button>
          <Button href="/contact" size="lg" variant="outlineLight" className="w-full sm:w-auto">
            Contact sales
          </Button>
        </div>
      </div>
    </section>
  );
}
