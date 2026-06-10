import { paymentPlans } from "@/lib/data";
import { HorizontalScrollRow, ScrollItem } from "@/components/ui/HorizontalScrollRow";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function PlanCard({
  plan,
  compact = false,
}: {
  plan: (typeof paymentPlans)[0];
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "card-interactive h-full flex flex-col",
        compact ? "p-4" : "p-5 sm:p-7"
      )}
    >
      <h3 className={cn("font-heading font-semibold text-text", compact ? "text-base mb-1" : "text-xl mb-2")}>
        {plan.title}
      </h3>
      <p className={cn("text-text-muted", compact ? "text-xs mb-4 line-clamp-2" : "text-sm mb-6")}>
        {plan.description}
      </p>
      <dl className={cn("space-y-0 flex-1 text-sm", compact ? "mb-4" : "mb-6")}>
        <div className="flex justify-between py-2.5 border-b border-border">
          <dt className="text-text-muted">Down payment</dt>
          <dd className="font-semibold text-text">{plan.downPayment}</dd>
        </div>
        <div className="flex justify-between py-2.5 border-b border-border">
          <dt className="text-text-muted">Duration</dt>
          <dd className="font-semibold text-text">{plan.duration}</dd>
        </div>
        <div className="flex justify-between py-2.5">
          <dt className="text-text-muted">Monthly estimate</dt>
          <dd className="font-semibold text-primary">{plan.estimate}</dd>
        </div>
      </dl>
      <Button
        href="/payment-plan"
        variant="primary"
        size="sm"
        className={cn("w-full mt-auto", compact && "text-xs py-2 min-h-0 h-8")}
      >
        Request this plan
      </Button>
    </div>
  );
}

export function PaymentPlansSection() {
  return (
    <section className="home-section-padding bg-background">
      <div className="section-container">
        <SectionHeader
          label="Payment plans"
          title="Pay in a way that fits your income"
          subtitle="Three structured options — or speak with our team to tailor something around your situation."
          align="center"
        />

        <HorizontalScrollRow className="md:hidden">
          {paymentPlans.map((plan) => (
            <ScrollItem key={plan.id} width="lg">
              <PlanCard plan={plan} compact />
            </ScrollItem>
          ))}
        </HorizontalScrollRow>

        <div className="hidden md:grid md:grid-cols-3 gap-4 sm:gap-6">
          {paymentPlans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}
