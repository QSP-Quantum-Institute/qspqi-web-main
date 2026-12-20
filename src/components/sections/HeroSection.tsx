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
      <div className="mx-auto grid max-w-[72rem] items-center gap-10 px-6 py-16 md:grid-cols-[minmax(0,28rem)_minmax(0,1fr)] md:gap-16 md:px-12 md:py-24">
        <h1>
          <QspLockup variant="hero" />
        </h1>
        <div className="flex flex-col items-start">
          <p className="max-w-[40rem] text-lg leading-relaxed text-ink md:text-xl">
            {subtitle}
          </p>
          <Link
            to={ctaHref}
            className="mt-10 inline-flex min-h-12 items-center justify-center rounded-cta bg-gold px-8 text-base font-semibold text-ink transition-colors hover:bg-gold-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
