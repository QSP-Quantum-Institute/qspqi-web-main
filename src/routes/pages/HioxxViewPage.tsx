import { useCallback, useEffect, useRef, useState } from "react";
import { getPortalIframeConfig, originFromUrl } from "../../iframe/config";
import { mintHioxxJwt } from "../../iframe/jwt";
import { HIOXX_IFRAME_READY, HIOXX_IFRAME_TOKEN } from "../../iframe/protocol";

const TOKEN_REFRESH_MS = 120_000;

export function HioxxViewPage() {
  const { hioxxUrl, secret } = getPortalIframeConfig();
  const iframeOrigin = originFromUrl(hioxxUrl);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(Boolean(hioxxUrl));
  const [hasError, setHasError] = useState(!hioxxUrl || !secret || !iframeOrigin);

  const postToken = useCallback(async () => {
    const frame = iframeRef.current?.contentWindow;
    if (!frame || !iframeOrigin || !secret) {
      return;
    }
    const token = await mintHioxxJwt({
      secret,
      parentOrigin: window.location.origin,
    });
    frame.postMessage({ type: HIOXX_IFRAME_TOKEN, token }, iframeOrigin);
  }, [iframeOrigin, secret]);

  useEffect(() => {
    if (!iframeOrigin) {
      return;
    }

    function onMessage(event: MessageEvent): void {
      if (event.origin !== iframeOrigin) {
        return;
      }
      if (
        typeof event.data !== "object" ||
        event.data === null ||
        event.data.type !== HIOXX_IFRAME_READY
      ) {
        return;
      }
      void postToken();
    }

    window.addEventListener("message", onMessage);
    const refresh = window.setInterval(() => {
      void postToken();
    }, TOKEN_REFRESH_MS);

    const loadFallback = window.setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => {
      window.removeEventListener("message", onMessage);
      window.clearInterval(refresh);
      window.clearTimeout(loadFallback);
    };
  }, [iframeOrigin, postToken]);

  const handleLoad = () => {
    setIsLoading(false);
    setHasError(false);
    void postToken();
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  return (
    <div className="relative w-full bg-dark" style={{ height: "calc(100dvh - 4rem)" }}>
      {isLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-dark">
          <p className="text-paper/80">Cargando HIOXX...</p>
        </div>
      )}

      {hasError ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-dark">
          <div className="p-8 text-center">
            <p className="mb-4 text-red">
              Error al cargar HIOXX. Por favor, verifica que el servicio esté
              ejecutándose.
            </p>
            <p className="text-sm text-paper/70">URL: {hioxxUrl || "no configurada"}</p>
          </div>
        </div>
      ) : (
        <iframe
          ref={iframeRef}
          src={hioxxUrl}
          className="h-full w-full border-0"
          title="Calculadora HIOXX"
          onLoad={handleLoad}
          onError={handleError}
          allow="fullscreen"
        />
      )}
    </div>
  );
}
