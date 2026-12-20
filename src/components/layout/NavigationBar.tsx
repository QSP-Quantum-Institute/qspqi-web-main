import { Link, useLocation } from "react-router-dom";
import { AppRoutes } from "../../common/enums";
import { cn } from "../../utils";

interface NavItem {
  path: string;
  label: string;
  isAnchor?: boolean;
}

const navigationItems: NavItem[] = [
  { path: AppRoutes.HOME, label: "Inicio" },
  { path: AppRoutes.HIOXX, label: "HIOXX" },
];

export function NavigationBar() {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gold/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link
            to={AppRoutes.HOME}
            className="text-xl font-bold text-gold hover:text-gold-200 transition-colors whitespace-nowrap"
          >
            QSP Quantum Institute
          </Link>

          <div className="flex items-center space-x-1">
            {navigationItems.map((item) => {
              const isActive =
                !item.isAnchor && location.pathname === item.path;

              const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
                if (item.isAnchor) {
                  e.preventDefault();
                  const element = document.querySelector(item.path);
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }
              };

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={handleClick}
                  className={cn(
                    "px-4 py-2 rounded-md text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-gold/20 text-gold border border-gold/30"
                      : "text-gray-700 hover:text-gold hover:bg-gray-50"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}