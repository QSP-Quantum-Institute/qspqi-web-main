import { useState } from "react";

const HIOXX_URL = import.meta.env.VITE_HIOXX_URL as string | undefined;

export function HioxxViewPage() {
  const [isLoading, setIsLoading] = useState(Boolean(HIOXX_URL));
  const [hasError, setHasError] = useState(!HIOXX_URL);

  return (
    <div className="relative w-full" style={{ height: "calc(100vh - 4rem)" }}>
      {isLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white">
          <p className="text-gray-600">Cargando HIOXX...</p>
        </div>
      )}

      {hasError ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white">
          <div className="p-8 text-center">
            <p className="mb-4 text-red">
              Error al cargar HIOXX. Por favor, verifica que el servicio esté
              ejecutándose.
            </p>
            <p className="text-sm text-gray-500">URL: {HIOXX_URL ?? "no configurada"}</p>
          </div>
        </div>
      ) : (
        <iframe
          src={HIOXX_URL}
          className="h-full w-full border-0"
          title="Calculadora HIOXX"
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
          allow="fullscreen"
        />
      )}
    </div>
  );
}
