import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AboutSection() {
  return (
    <section className="home-section-padding bg-white">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[16/10] sm:aspect-[5/4] lg:aspect-square w-full overflow-hidden rounded-xl sm:rounded-2xl border border-border">
              <Image
                src="/about-community.png"
                alt="BlueRose housing development along a paved community road"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[center_45%]"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <SectionHeader
              label="About us"
              title="Building Communities. Creating Opportunities."
              subtitle="We develop housing and land in the Kasoa and Budumburam corridor — with clear documentation, honest sales, and payment plans buyers can actually follow."
            />
            <ul className="list-check mb-6">
              <li>Registered land and completed residential builds</li>
              <li>Site visits before you commit</li>
              <li>Monthly, quarterly, and custom payment options</li>
            </ul>
            <Button href="/about" variant="outline" className="w-full sm:w-auto">
              Read our story
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
