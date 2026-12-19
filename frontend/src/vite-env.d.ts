/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Page-transition visual: "a" terminal | "b" import | "c" git | "d" code rain (default). */
  readonly VITE_TRANSITION?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
