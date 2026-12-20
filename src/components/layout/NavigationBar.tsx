import { Link, useLocation } from "react-router-dom";
import { AppRoutes } from "../../common/enums";
import { cn } from "../../utils";

const navigationItems = [
  { path: AppRoutes.HOME, label: "Inicio" },
  { path: AppRoutes.HIOXX, label: "HIOXX" },
] as const;

export function NavigationBar() {
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gold/20">
      <a href="#contenido" className="skip-link visually-hidden">
        Saltar al contenido
      </a>
      <nav className="container mx-auto px-4" aria-label="Principal">
        <div className="flex items-center justify-between h-16">
          <Link
            to={AppRoutes.HOME}
            className="text-xl font-bold text-gold hover:text-gold-200 transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            QSP Quantum Institute
          </Link>

          <ul role="list" className="flex items-center space-x-1">
            {navigationItems.map((item) => {
              const isActive = location.pathname === item.path;

              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={cn(
                      "inline-flex min-h-12 items-center px-4 rounded-md text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                      isActive
                        ? "bg-gold/20 text-gold border border-gold/30"
                        : "text-gray-700 hover:text-gold hover:bg-gray-50"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
