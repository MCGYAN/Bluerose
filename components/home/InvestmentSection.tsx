import Image from "next/image";

const benefits = [
  "Developments in corridors with rising residential demand",
  "Roads, drainage, and security planned from the start",
  "Payment plans for first-time buyers and investors",
  "Documentation and site visits before you pay",
  "A team based in Ghana, available by phone and email",
];

export function InvestmentSection() {
  return (
    <section className="home-section-padding bg-primary text-white">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <p className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-2">
              For investors
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-4 leading-snug">
              Why people buy with BlueRose
            </h2>
            <p className="text-white/80 text-sm sm:text-base mb-6 leading-relaxed">
              We are not selling a lifestyle pitch — we sell titled property in
              places where people actually want to live and rent.
            </p>
            <ul className="space-y-2.5 text-sm text-white/90 leading-relaxed">
              {benefits.map((benefit) => (
                <li key={benefit} className="pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-white/40">
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative hidden sm:block">
            <div className="relative aspect-[16/10] lg:aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/15">
              <Image
                src="/invest-community.png"
                alt="BlueRose residential community in Ghana"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
