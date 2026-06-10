import { paymentPlans } from "@/lib/data";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/home/CTASection";

export const metadata = {
  title: "Payment Plans | BlueRose Limited",
  description:
    "Structured payment plans designed to make property ownership achievable for families and investors in Ghana.",
};

const process = [
  { step: "1", title: "Choose your property", description: "Browse available listings and pick the unit or plot that fits your budget." },
  { step: "2", title: "Pick a plan", description: "Monthly, quarterly, or a custom schedule — we explain each option in plain language." },
  { step: "3", title: "Submit documents", description: "Provide ID, proof of income, and your initial deposit to reserve the property." },
  { step: "4", title: "Sign agreement", description: "Review the purchase agreement with our team before you sign." },
  { step: "5", title: "Pay installments", description: "Follow the agreed schedule until the balance is cleared." },
  { step: "6", title: "Take ownership", description: "Complete payment and receive your keys or land documentation." },
];

const requirements = [
  "Valid Ghana Card or passport",
  "Proof of income (payslip, bank statement, or business records)",
  "Two passport-sized photographs",
  "Initial deposit (minimum 20% of property price)",
  "Completed application form",
  "Guarantor reference (for certain plans)",
];

const faqs = [
  { q: "What is the minimum down payment?", a: "Most plans start at 20% down. Custom arrangements are available — speak with our finance team." },
  { q: "Can I pay off early?", a: "Yes. Early settlement is allowed with no penalty. Ask us for a payoff figure anytime." },
  { q: "Are there hidden fees?", a: "No. Service charges and terms are written into your agreement before you sign." },
  { q: "Can diaspora clients pay in instalments?", a: "Yes. We accept international transfers and assign a contact for overseas buyers." },
  { q: "What if I miss a payment?", a: "Contact us as soon as possible. We offer a grace period and can discuss restructuring." },
];

export default function PaymentPlanPage() {
  return (
    <>
      <PageHero
        title="Payment plans that match real incomes"
        description="Monthly, quarterly, and custom instalments for buyers in Ghana and abroad — explained upfront, with paperwork you can review."
      />

      <section className="section-padding bg-white">
        <div className="section-container">
          <h2 className="section-title text-center mb-8 sm:mb-10">Available plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {paymentPlans.map((plan) => (
              <div key={plan.id} className="surface-card p-6 sm:p-8">
                <h3 className="font-heading text-xl sm:text-2xl font-semibold text-text mb-2">{plan.title}</h3>
                <p className="text-sm text-text-muted mb-6">{plan.description}</p>
                <dl className="space-y-3 mb-6 text-sm">
                  <div className="flex justify-between border-b border-border pb-2">
                    <dt className="text-text-muted">Down payment</dt>
                    <dd className="font-semibold text-text">{plan.downPayment}</dd>
                  </div>
                  <div className="flex justify-between border-b border-border pb-2">
                    <dt className="text-text-muted">Duration</dt>
                    <dd className="font-semibold text-text">{plan.duration}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-text-muted">Monthly estimate</dt>
                    <dd className="font-semibold text-primary">{plan.estimate}</dd>
                  </div>
                </dl>
                <Button href="/contact" size="sm" className="w-full">Request this plan</Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="section-container">
          <h2 className="section-title text-center mb-8 sm:mb-10">How ownership works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {process.map((item) => (
              <div key={item.step} className="surface-card p-5 sm:p-6">
                <p className="text-sm font-bold text-primary mb-2">Step {item.step}</p>
                <h3 className="font-heading text-lg font-semibold text-text mb-2">{item.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
            <div>
              <h2 className="section-title mb-5">What you will need</h2>
              <ul className="list-check">
                {requirements.map((req) => (
                  <li key={req}>{req}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="section-title mb-5">Payment questions</h2>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div key={faq.q} className="surface-card p-5">
                    <h3 className="font-semibold text-text text-sm mb-2">{faq.q}</h3>
                    <p className="text-text-muted text-sm leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
