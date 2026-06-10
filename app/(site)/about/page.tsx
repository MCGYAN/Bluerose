import Image from "next/image";
import { leadership, timeline } from "@/lib/data";
import { PageHero } from "@/components/ui/PageHero";
import { CTASection } from "@/components/home/CTASection";
import { InitialsAvatar } from "@/components/ui/InitialsAvatar";

export const metadata = {
  title: "About Us | BlueRose Limited",
  description:
    "BlueRose Limited — a Ghanaian property developer helping families and investors secure property in the Kasoa and Budumburam corridor.",
};

const values = [
  { title: "Integrity", description: "We communicate clearly, document honestly, and stand behind our commitments to every buyer and investor." },
  { title: "Quality", description: "Our developments are built to serve families and investors for the long term — not just to sell quickly." },
  { title: "Accessibility", description: "Flexible payment plans and transparent processes make property ownership achievable for more Ghanaians." },
  { title: "Growth Focus", description: "We invest in corridors like Kasoa and Budumburam where demand and development continue to strengthen." },
  { title: "Community", description: "We build residential environments where families can live, grow, and hold property with confidence." },
  { title: "Accountability", description: "From site visits to handover, our team stays available, responsive, and professional." },
];

const faqs = [
  { q: "Where does BlueRose develop property?", a: "Our developments are centered in the Kasoa and Budumburam corridor within the Central Region — areas with strong residential demand and long-term growth potential." },
  { q: "Does BlueRose offer payment plans?", a: "Yes. We offer monthly, quarterly, and custom payment plans designed to help buyers and investors acquire property without unnecessary financial pressure." },
  { q: "Can diaspora clients invest with BlueRose?", a: "Yes. We support clients abroad with remote consultations, progress updates, and a clear documentation and payment process." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Building Communities. Creating Opportunities."
        description="A Ghanaian property developer helping families and investors secure property through quality development and transparent ownership processes."
      />

      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            <div>
              <h2 className="section-title">Who we are</h2>
              <div className="space-y-4 text-text-muted leading-relaxed text-sm sm:text-base">
                <p>
                  BlueRose Limited is a Ghanaian property development company committed
                  to delivering quality housing, strategic land investments, and
                  sustainable real estate opportunities.
                </p>
                <p>
                  With developments centered around the Kasoa and Budumburam corridor,
                  we help individuals, families, and investors secure property in
                  growing communities with strong long-term potential.
                </p>
                <p>
                  Our focus is simple: quality development, transparent processes, and
                  flexible ownership plans that make property acquisition accessible.
                </p>
              </div>
            </div>
            <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-border">
              <Image
                src="/about-community.png"
                alt="BlueRose housing development"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="surface-card p-6 sm:p-8">
              <h3 className="font-heading text-xl sm:text-2xl font-semibold text-text mb-3">Our mission</h3>
              <p className="text-text-muted leading-relaxed text-sm sm:text-base">
                To develop quality residential communities and investment opportunities
                that help Ghanaian families and investors build secure, long-term
                property value through transparent processes and flexible ownership plans.
              </p>
            </div>
            <div className="surface-card p-6 sm:p-8">
              <h3 className="font-heading text-xl sm:text-2xl font-semibold text-text mb-3">Our vision</h3>
              <p className="text-text-muted leading-relaxed text-sm sm:text-base">
                To be a trusted property development partner in Ghana — known for
                credible developments, honest client relationships, and communities
                where people can live and invest with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="section-container">
          <h2 className="section-title text-center mb-8 sm:mb-10">Core values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v) => (
              <div key={v.title} className="surface-card p-5 sm:p-6">
                <h3 className="font-heading text-lg font-semibold text-text mb-2">{v.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="leadership" className="section-padding bg-background">
        <div className="section-container">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="section-title">Leadership team</h2>
            <p className="section-subtitle mx-auto">
              The people responsible for delivery, sales, and client support across every project.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {leadership.map((person) => (
              <div key={person.name} className="surface-card p-5 sm:p-6 text-center">
                <InitialsAvatar name={person.name} size="lg" className="mx-auto mb-4" />
                <h3 className="font-heading text-lg font-semibold text-text">{person.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">{person.title}</p>
                <p className="text-sm text-text-muted leading-relaxed text-left">{person.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="section-container">
          <h2 className="section-title text-center mb-8 sm:mb-10">Company timeline</h2>
          <div className="max-w-2xl mx-auto divide-y divide-border">
            {timeline.map((item) => (
              <div key={item.year} className="py-4 sm:py-5 flex gap-4 sm:gap-6">
                <span className="font-heading text-lg font-bold text-primary w-14 shrink-0">
                  {item.year}
                </span>
                <p className="text-text-muted leading-relaxed text-sm sm:text-base pt-0.5">
                  {item.event}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="careers" className="section-padding bg-background">
        <div className="section-container max-w-3xl">
          <h2 className="section-title text-center mb-3">Careers at BlueRose</h2>
          <p className="section-subtitle mx-auto text-center mb-6">
            We hire for construction, sales, finance, and site operations across our Central Region developments.
          </p>
          <p className="text-text-muted text-sm sm:text-base text-center mb-4">
            Send your CV to{" "}
            <a href="mailto:careers@bluerosegh.com" className="text-link">
              careers@bluerosegh.com
            </a>{" "}
            with the role you are applying for in the subject line.
          </p>
        </div>
      </section>

      <section id="faqs" className="section-padding bg-white">
        <div className="section-container">
          <h2 className="section-title text-center mb-8">Common questions</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="surface-card p-5 sm:p-6">
                <h3 className="font-semibold text-text mb-2">{faq.q}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
