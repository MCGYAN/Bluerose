import { Button } from "@/components/ui/Button";

export function MobilePropertyBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white border-t border-border p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-2px_12px_rgba(35,57,93,0.08)]">
      <div className="flex gap-2 max-w-lg mx-auto">
        <Button href="/contact#site-visit" size="sm" className="flex-1">
          Book visit
        </Button>
        <Button href="/payment-plan" variant="outline" size="sm" className="flex-1">
          Payment plan
        </Button>
      </div>
    </div>
  );
}

export function MobilePropertyBarSpacer() {
  return <div className="h-20 lg:hidden" aria-hidden="true" />;
}
