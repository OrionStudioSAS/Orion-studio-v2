/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** le site à construire : studio (par défaut), 3d, automation ou software */
  readonly VITE_SITE?: string
}
