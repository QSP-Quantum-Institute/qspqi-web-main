export function getPortalIframeConfig(): {
  hioxxUrl: string;
  secret: string;
} {
  return {
    hioxxUrl: String(import.meta.env.VITE_HIOXX_URL ?? ""),
    secret: String(import.meta.env.VITE_HIOXX_JWT_SECRET ?? ""),
  };
}

export function originFromUrl(url: string): string | null {
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}
