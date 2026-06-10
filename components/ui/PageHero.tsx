interface PageHeroProps {
  title: string;
  description: string;
}

export function PageHero({ title, description }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="section-container">
        <h1 className="font-heading text-2xl sm:text-4xl md:text-[2.75rem] font-bold text-white mb-3 sm:mb-4 leading-tight max-w-3xl">
          {title}
        </h1>
        <p className="text-white/85 text-sm sm:text-base max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
