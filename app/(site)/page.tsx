import { Hero } from "@/components/home/Hero";
import { PropertyFinder } from "@/components/home/PropertyFinder";
import { AboutSection } from "@/components/home/AboutSection";
import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { PropertyDevelopments } from "@/components/home/PropertyDevelopments";
import { PaymentPlansSection } from "@/components/home/PaymentPlansSection";
import { InvestmentSection } from "@/components/home/InvestmentSection";
import { Testimonials } from "@/components/home/Testimonials";
import { MediaSection } from "@/components/home/MediaSection";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PropertyFinder />
      <AboutSection />
      <FeaturedProperties />
      <PropertyDevelopments />
      <PaymentPlansSection />
      <InvestmentSection />
      <Testimonials />
      <MediaSection />
      <CTASection />
    </>
  );
}
