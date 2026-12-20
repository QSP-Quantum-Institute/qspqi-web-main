import { Link } from "react-router-dom";
import { QspLockup } from "../brand";

interface HeroSectionProps {
  subtitle: string;
  ctaHref: string;
  ctaLabel: string;
}

export function HeroSection({
  subtitle,
  ctaHref,
  ctaLabel,
}: HeroSectionProps) {
  return (
    <section>
      <div className="mx-auto max-w-3xl px-6 py-16 text-center md:py-24">
        <h1>
          <QspLockup variant="hero" />
        </h1>
        <p className="mx-auto mt-8 max-w-[40rem] text-lg leading-relaxed text-paper md:text-xl">
          {subtitle}
        </p>
        <Link
          to={ctaHref}
          className="mt-10 inline-flex min-h-12 items-center justify-center border border-gold px-8 text-sm font-medium tracking-wide text-paper transition-colors hover:bg-gold/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
