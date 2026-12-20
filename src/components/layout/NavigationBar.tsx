import { Link, useLocation } from "react-router-dom";
import { AppRoutes } from "../../common/enums";
import { QspLockup } from "../brand";
import { cn } from "../../utils";

export function NavigationBar() {
  const location = useLocation();
  const isHome = location.pathname === AppRoutes.HOME;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-gold/20 bg-dark">
      <a href="#contenido" className="skip-link visually-hidden">
        Saltar al contenido
      </a>
      <nav className="container mx-auto px-4" aria-label="Principal">
        <div className="flex h-16 items-center justify-between gap-3">
          <Link
            to={AppRoutes.HOME}
            aria-label="QSP Quantum Institute"
            className="min-w-0 shrink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <QspLockup variant="chrome" />
          </Link>

          <Link
            to={AppRoutes.HOME}
            className={cn(
              "inline-flex min-h-12 shrink-0 items-center px-3 text-sm font-medium text-paper transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
              isHome
                ? "border-b-2 border-gold"
                : "hover:text-gold"
            )}
          >
            Inicio
          </Link>
        </div>
      </nav>
    </header>
  );
}
