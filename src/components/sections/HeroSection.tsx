import { Link } from "react-router-dom";
import type { SectionProps } from "../../common/types/sections";

interface HeroSectionProps extends SectionProps {
  title: string;
  subtitle: string;
  ctaHref: string;
  ctaLabel: string;
}

export function HeroSection({
  id = "hero",
  className = "",
  title,
  subtitle,
  ctaHref,
  ctaLabel,
}: HeroSectionProps) {
  return (
    <section id={id} className={`bg-white ${className}`}>
      <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
        <h1 className="display-font text-4xl leading-tight text-dark md:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-[40rem] text-lg leading-relaxed text-dark/80 md:text-xl">
          {subtitle}
        </p>
        <Link
          to={ctaHref}
          className="mt-10 inline-flex min-h-11 items-center justify-center border border-gold px-8 text-sm tracking-wide text-dark transition-colors hover:bg-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
