import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AppRoutes } from "../../common/enums";
import { NavigationBar } from "./NavigationBar";

const pageTitles: Record<string, string> = {
  [AppRoutes.HOME]: "QSP Quantum Institute",
  [AppRoutes.HIOXX]: "HIOXX · QSP Quantum Institute",
};

export function AppLayout() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      pageTitles[location.pathname] ?? "QSP Quantum Institute";
  }, [location.pathname]);

  return (
    <div className="min-h-dvh bg-dark text-paper">
      <NavigationBar />
      <div className="h-16" />
      <main id="contenido">
        <Outlet />
      </main>
    </div>
  );
}
