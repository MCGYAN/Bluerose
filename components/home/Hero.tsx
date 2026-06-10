import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-[460px] sm:min-h-[560px] lg:min-h-[620px] flex items-end sm:items-center overflow-hidden">
      <Image
        src="/hero-community.png"
        alt="BlueRose residential development — quality homes in Ghana"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_35%]"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/50 to-primary/20 sm:bg-gradient-to-r sm:from-primary/80 sm:via-primary/45 sm:to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent sm:from-black/30" />

      <div className="relative z-10 section-container w-full py-10 sm:py-16 md:py-20">
        <div className="max-w-2xl">
          <p className="text-white/80 text-sm mb-3">
            Kasoa & Budumburam · Central Region, Ghana
          </p>

          <h1 className="font-heading text-[1.9rem] leading-[1.15] sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-5">
            Own Property With Confidence.
          </h1>

          <p className="text-white/90 text-sm sm:text-base leading-relaxed mb-7 sm:mb-8 max-w-xl">
            BlueRose Limited builds residential communities and investment
            opportunities for families and investors — with clear processes and
            payment plans that work in the real world.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/properties" className="btn-primary text-center">
              View Properties
            </Link>
            <Link href="/contact#site-visit" className="btn-outline-white text-center">
              Book a Site Visit
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
