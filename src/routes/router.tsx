import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout";
import { LandingPage } from "./pages/LandingPage";
import { HioxxViewPage } from "./pages/HioxxViewPage";

function routerBasename(): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return base.length > 0 ? base : "/";
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      {
        path: "hioxx",
        element: <HioxxViewPage />,
      },
    ],
  },
], { basename: routerBasename() });
