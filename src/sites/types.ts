import type { PROJECTS } from '../components/services/servicesData'
import type { Pt } from '../v2/blocks'
import type { FooterCol, L, MenuEntry } from '../v2/siteMap'

/** Le contenu d'un site de studio (Orion 3D, Orion Automation, Orion Software). */

export type Faq = { q: string; a: string }
/** un fond et sa couleur de texte */
export type Tone = [bg: string, fg: string]

export type Svc = {
  /** l'adresse : /expertises/{id} */
  id: string
  /** le nom court (menu, cartes) */
  t: string
  /** une phrase, pour les cartes */
  d: string
  /** le titre de l'onglet (SEO) */
  title: string
  a: string
  b: string
  lead: string
  img: string
  alt: string
  capt: string
  sub?: string
  what: string
  pts: Pt[]
  inside: { k: string; title: string; serif: string; intro?: string; items: Pt[] }
  faq: Faq[]
  cta: { t: string; serif: string }
}

export type Audience = {
  /** l'adresse : /pour-qui/{id} */
  id: string
  t: string
  d: string
  title: string
  a: string
  b: string
  lead: string
  /** ce qu'ils cherchent, en trois idées */
  needs: Pt[]
  /** les métiers du studio qui leur servent (ids de services) */
  svcs: string[]
  cta: { t: string; serif: string }
}

export type ProjKey = keyof typeof PROJECTS

export type Sat = {
  /** les couleurs des chapitres, dans l'ordre de l'accueil */
  tone: {
    hero: Tone
    qui: Tone
    svc: Tone
    sig: Tone
    proj: Tone
    pq: Tone
    steps: Tone
    avis: Tone
    blog: Tone
    faq: Tone
    autres: Tone
    fin: Tone
    /** les pages intérieures : la nuit du site, et son clair */
    night: Tone
    light: Tone
    light2: Tone
  }
  home: {
    heroCh: string
    k: string
    a: string
    b: string
    lead: string
    quiK: string
    qui: string
    quiPts: Pt[]
    svcK: string
    svcTitle: string
    svcSerif: string
    svcIntro: string
    sigCh: string
    projP: string
    pqTitle: string
    pqSerif: string
    faq: Faq[]
    fin: { k?: string; t: string; serif: string; p: string }
  }
  services: Svc[]
  projets: ProjKey[]
  /** les avis à montrer (noms des projets), s'il y en a */
  avis: string[]
  audiences: Audience[]
  pourQui: { a: string; b: string; lead: string }
  steps: [string, string][]
  stepsK: string
  stepsTitle: string
  stepsSerif: string
  studio: { a: string; b: string; lead: string; why: Pt[]; fin: { t: string; serif: string; p: string } }
  blog: { a: string; b: string; lead: string }
  articles: string[]
  realisations: { a: string; b: string; lead: string }
}

/** Ce que le menu et le pied de page d'un studio montrent. */
export type SatMap = { menu: MenuEntry[]; footer: FooterCol[] }
export type { L }
