export const AppRoutes = {
  HOME: "/",
  HIOXX: "/hioxx",
} as const;

export type AppRoute = (typeof AppRoutes)[keyof typeof AppRoutes];
