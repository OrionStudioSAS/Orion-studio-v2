/**
 * Un seul code, quatre sites : Orion Studio (Orion Web et Orion Growth) et ses trois studios,
 * Orion 3D, Orion Automation et Orion Software. Le site construit est choisi au build par
 * la variable VITE_SITE (studio par défaut) : chaque projet Vercel a la sienne.
 */

export type SiteId = 'studio' | '3d' | 'automation' | 'software'

export type SiteConf = {
  id: SiteId
  /** le nom affiché dans la barre du haut, le menu et le pied de page */
  name: string
  /** l'adresse du site, sans barre finale */
  url: string
  domain: string
  /** une phrase sous le logo du pied de page */
  about: string
  /** le titre et la description par défaut (coquille HTML, page d'accueil) */
  title: string
  description: string
  /** l'image de partage */
  og: string
}

export const SITES: Record<SiteId, SiteConf> = {
  studio: {
    id: 'studio',
    name: 'Orion Studio',
    url: 'https://orion-studio.io',
    domain: 'orion-studio.io',
    about: 'Studio web à Paris : des sites internet avec Orion Web, et le référencement avec Orion Growth.',
    title: 'Orion Studio — Agence web à Paris, partout en France',
    description:
      'Orion Studio, agence web basée à Paris : sites sur-mesure, boutiques Shopify et applications web. On travaille avec des entreprises partout en France, en visio, du premier croquis à la mise en ligne.',
    og: '/images/bc42c16dc85167.png',
  },
  '3d': {
    id: '3d',
    name: 'Orion 3D',
    url: 'https://orion-studio-3d.fr',
    domain: 'orion-studio-3d.fr',
    about:
      'Le studio 3D d’Orion Studio, à Paris : configurateurs 3D, personnalisation de produits et expériences 3D interactives.',
    title: 'Orion 3D — Configurateurs 3D et expériences interactives, studio à Paris',
    description:
      'Orion 3D, le studio 3D d’Orion Studio à Paris : configurateurs 3D, personnalisation de produits et expériences 3D interactives, dans le navigateur. Partout en France, en visio.',
    og: '/images/cabd38389825fd.png',
  },
  automation: {
    id: 'automation',
    name: 'Orion Automation',
    url: 'https://orion-studio-automation.fr',
    domain: 'orion-studio-automation.fr',
    about:
      'Le studio automatisation d’Orion Studio, à Paris : automatisations, outils reliés entre eux et processus métiers.',
    title: 'Orion Automation — Automatisation des processus métiers, studio à Paris',
    description:
      'Orion Automation, le studio automatisation d’Orion Studio à Paris : automatisations, interconnexion des outils et automatisation des processus métiers. Audit offert, rémunération sur les heures gagnées.',
    og: '/images/71429f3644f5e0.png',
  },
  software: {
    id: 'software',
    name: 'Orion Software',
    url: 'https://orion-studio-software.fr',
    domain: 'orion-studio-software.fr',
    about: 'Le studio logiciel d’Orion Studio, à Paris : applications web et SaaS sur mesure.',
    title: 'Orion Software — Applications web et SaaS sur mesure, studio à Paris',
    description:
      'Orion Software, le studio logiciel d’Orion Studio à Paris : applications web, outils métiers, espaces clients et SaaS sur mesure, de la première version au lancement. Partout en France, en visio.',
    og: '/images/0b3671704f979c.png',
  },
}

// dans le navigateur et au pré-rendu : la variable de Vite ; dans vite.config : celle du terminal
const env = (import.meta.env?.VITE_SITE ||
  (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env.VITE_SITE ||
  'studio') as SiteId
export const SITE_ID: SiteId = env in SITES ? env : 'studio'
export const CUR: SiteConf = SITES[SITE_ID]
export const IS_STUDIO = SITE_ID === 'studio'

/**
 * Les pages qui vivent sur un autre site que celui qu'on construit : un lien vers elles part
 * vers le bon domaine. Ce qui n'est ni ici ni dans les routes du site appartient à Orion Studio.
 */
export const ELSEWHERE: Record<string, SiteId> = {
  '/ressources/automatiser-devis-make': 'automation',
  '/ressources/espace-client': 'software',
}

/** Les articles qu'Orion Studio a confiés à ses studios (redirigés depuis orion-studio.io). */
export const MOVED_ARTICLES = Object.keys(ELSEWHERE).map((p) => p.replace('/ressources/', ''))
