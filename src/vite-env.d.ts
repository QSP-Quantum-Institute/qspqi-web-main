/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_HIOXX_URL?: string;
  readonly VITE_HIOXX_JWT_SECRET?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
