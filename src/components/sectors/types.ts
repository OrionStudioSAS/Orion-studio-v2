/** Une icône de secteur : une illustration (svg) ou un petit dessin en carrés de 14 × 14. */
export type Icon = { src: string } | { bg: string; px: [number, number, number, number, string][] }

/** Un écran d'exemple dans « Ce qu'on livre concrètement ». */
export type Cell = { t: string; d: string } & (
  | { kind: 'list'; h: string; rows: [string, string][] }
  | { kind: 'form'; h: string; fields: [string, string][]; cta: string }
  | { kind: 'slots'; h: string; slots: [string, '' | 'on' | 'off'][]; cta: string }
  | { kind: 'gbp'; n: string; m: string }
  | { kind: 'serp'; q: string; u: string; title: string; desc: string }
)

export type Sector = {
  slug: string
  /** clé utilisée par le menu et la recherche (data-sector) */
  key: string
  name: string
  /** début du titre : « Site internet pour … » */
  title: string
  serif: string
  lead: string
  q: string
  feats: [string, string, string]
  img: string
  imgAlt: string
  capt: string
  ocs: { t: string; d: string }[]
  cells: Cell[]
  faq: { q: string; a: string }[]
  cta: { t: string; serif: string }
  icon: Icon
}
