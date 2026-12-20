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
  return (
    <section className="border-t border-gold/20 bg-white">
      <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <h2 className="visually-hidden">Cálculos</h2>
        <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
          {instituteServices.map((service) => (
            <li key={service.id}>
              <ServiceEntry service={service} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ServiceEntry({ service }: { service: ServiceCard }) {
  const body = (
    <>
      <h3 className="display-font text-xl leading-snug text-dark md:min-h-[3.25rem] md:text-2xl">
        {service.title}
      </h3>
      <p className="mt-auto pt-2 text-sm tracking-wide text-dark/70">
        {service.status}
      </p>
    </>
  );

  const frame =
    "flex h-full min-h-12 flex-col border px-5 py-6 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

  if (service.href) {
    return (
      <Link
        to={service.href}
        className={`${frame} border-gold text-dark hover:bg-gold/10`}
      >
        {body}
      </Link>
    );
  }

  return <div className={`${frame} border-dark/15 text-dark/70`}>{body}</div>;
}
