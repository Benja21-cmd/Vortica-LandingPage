/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** "true" en la versión de muestra estática (GitHub Pages). */
  readonly VITE_STATIC_DEMO?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
