import { Link } from "react-router-dom";
import { AppRoutes } from "../../common/enums";

interface ServiceCard {
  id: string;
  title: string;
  status: "disponible" | "próximamente";
  href?: string;
}

const instituteServices: ServiceCard[] = [
  {
    id: "pitagorico",
    title: "Cálculo Pitagórico",
    status: "disponible",
    href: AppRoutes.HIOXX,
  },
  {
    id: "estudio-cuantico",
    title: "Estudio Cuántico",
    status: "próximamente",
  },
  {
    id: "hebreo-caldeo",
    title: "Hebreo y Caldeo",
    status: "próximamente",
  },
];

export function ServicesSection() {
  const featured = instituteServices.find(
    (service) => service.status === "disponible"
  );
  const forthcoming = instituteServices.filter(
    (service) => service.status === "próximamente"
  );

  return (
    <section className="border-t border-gold/20">
      <div className="mx-auto max-w-[72rem] px-6 pb-24 pt-24 md:px-12">
        <h2 className="display-font mb-10 border-l-2 border-red pl-4 text-[1.75rem] leading-none text-ink md:text-[2.25rem]">
          Cálculos
        </h2>
        {featured?.href ? (
          <Link
            to={featured.href}
            className="block rounded-plate border border-gold/20 bg-plate px-8 py-10 text-ink transition-colors hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <h3 className="text-xl font-semibold leading-snug text-ink md:text-2xl">
              {featured.title}
            </h3>
            <p className="mt-3 text-sm font-medium tracking-wide text-ink/80">
              {featured.status}
            </p>
          </Link>
        ) : null}
        <ul className="mt-8">
          {forthcoming.map((service) => (
            <li
              key={service.id}
              className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-3 text-ink/80"
            >
              <h3 className="text-base font-medium md:text-lg">{service.title}</h3>
              <p className="shrink-0 text-sm tracking-wide">{service.status}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
