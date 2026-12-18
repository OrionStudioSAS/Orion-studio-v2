import { SAT_MAP } from '../sites/map'

/** Toutes les pages du site, rangées comme dans le menu et le pied de page du labo. */
export type L = { t: string; to: string }

// Orion Web : les sites internet, le cœur du studio
export const WEB: L[] = [
  { t: 'Création de site internet', to: '/expertises/site-internet' },
  { t: 'Site vitrine', to: '/expertises/site-vitrine' },
  { t: 'Site dynamique', to: '/expertises/site-dynamique' },
  { t: 'Site concept', to: '/expertises/site-concept' },
  { t: 'E-commerce', to: '/expertises/e-commerce' },
]

// Orion Growth : être trouvé, sur Google, dans les IA et en publicité
export const GROWTH: L[] = [
  { t: 'Référencement', to: '/expertises/referencement' },
  { t: 'SEO', to: '/expertises/seo' },
  { t: 'GEO', to: '/expertises/geo' },
  { t: 'SEA', to: '/expertises/sea' },
]

/** Les studios voisins : une page courte ici, et leur propre site pour le détail. */
export type Voisin = L & { id: string; site: string; d: string }
export const STUDIOS: Voisin[] = [
  {
    id: 'configurateur-3d',
    t: 'Orion 3D',
    to: '/expertises/configurateur-3d',
    site: 'orion-studio-3d.fr',
    d: 'Configurateurs, personnalisation de produits et expériences 3D.',
  },
  {
    id: 'automatisations',
    t: 'Orion Automation',
    to: '/expertises/automatisations',
    site: 'orion-studio-automation.fr',
    d: 'Automatisations, outils reliés entre eux et processus métiers.',
  },
  {
    id: 'developpement-applications',
    t: 'Orion Software',
    to: '/expertises/developpement-applications',
    site: 'orion-studio-software.fr',
    d: 'Applications web et logiciels en ligne (SaaS).',
  },
]

export const EXPERTISES: L[] = [...WEB, ...GROWTH, ...STUDIOS]

export const PROFILS: L[] = [
  { t: 'TPE & PME', to: '/pour-qui/tpe-pme' },
  { t: 'Indépendants', to: '/pour-qui/independants' },
  { t: 'Marques & e-commerçants', to: '/pour-qui/marques-e-commerce' },
  { t: 'Start-up', to: '/pour-qui/start-up' },
  { t: 'Golfs', to: '/pour-qui/golfs' },
]

export const SECTEURS: L[] = [
  { t: 'Boulangeries', to: '/pour-qui/boulangeries' },
  { t: 'Restaurants', to: '/pour-qui/restaurants' },
  { t: 'Commerces', to: '/pour-qui/commerces' },
  { t: 'Artisans', to: '/pour-qui/artisans' },
  { t: 'Associations', to: '/pour-qui/associations' },
  { t: 'Hôtels & gîtes', to: '/pour-qui/hotels-gites' },
  { t: 'Coiffeurs', to: '/pour-qui/coiffeurs' },
  { t: 'Immobilier', to: '/pour-qui/immobilier' },
  { t: 'Avocats', to: '/pour-qui/avocats' },
  { t: 'Experts-comptables', to: '/pour-qui/experts-comptables' },
  { t: 'Santé & bien-être', to: '/pour-qui/sante-bien-etre' },
  { t: 'Architectes', to: '/pour-qui/architectes' },
  { t: 'Domaines viticoles', to: '/pour-qui/domaines-viticoles' },
  { t: 'Réception & événementiel', to: '/pour-qui/reception-evenementiel' },
]

export const REALISATIONS: L[] = [
  { t: 'Château l’Arc Golf Club', to: '/realisations/chateau-larc' },
  { t: 'Swing Call', to: '/realisations/swing-call' },
  { t: 'Housses Taxi', to: '/realisations/housses-taxi' },
  { t: 'Association des Entrepreneurs du Vexin', to: '/realisations/entrepreneurs-du-vexin' },
  { t: 'Ocha & Co.', to: '/realisations/ocha-and-co' },
  { t: 'Les Bocaux du Vexin', to: '/realisations/les-bocaux-du-vexin' },
  { t: 'Le Moulin de Balme', to: '/realisations/moulin-de-balme' },
  { t: 'Osmose Nutrition', to: '/realisations/osmose-nutrition' },
  { t: 'DATHY', to: '/realisations/dathy' },
  { t: 'Stand-ING', to: '/realisations/stand-ing' },
]

export const VILLES: L[] = [
  { t: 'Versailles', to: '/creation-site-internet/versailles' },
  { t: 'Boulogne-Billancourt', to: '/creation-site-internet/boulogne-billancourt' },
  { t: 'Cergy', to: '/creation-site-internet/cergy' },
  { t: 'Massy', to: '/creation-site-internet/massy' },
  { t: 'Meaux', to: '/creation-site-internet/meaux' },
]

export const RESSOURCES: L[] = [
  { t: 'Tous les articles', to: '/ressources' },
  { t: 'Shopify, Webflow ou sur-mesure : comment choisir', to: '/ressources/shopify-webflow-ou-sur-mesure' },
  { t: 'Être cité par ChatGPT et Perplexity', to: '/ressources/etre-cite-par-chatgpt-perplexity' },
  { t: 'Refonte : le cahier des charges en douze questions', to: '/ressources/cahier-des-charges-refonte' },
  { t: 'Questions fréquentes', to: '/faq' },
]

export const STUDIO: L[] = [
  { t: 'Le studio', to: '/le-studio' },
  { t: 'Orion Admin', to: '/orion-admin' },
  { t: 'Réalisations', to: '/realisations' },
  { t: 'Ressources', to: '/ressources' },
  { t: 'Questions fréquentes', to: '/faq' },
  { t: 'L’accueil classique', to: '/' },
]

/** Le menu : une entrée principale, et ce qu'on montre à côté quand on la survole. */
// m : sur mobile, le nombre de liens montrés (0 : le groupe est masqué), pour que « Tout voir » tienne à l'écran
export type MenuEntry = { t: string; to: string; k: string; groups: { k?: string; links: L[]; m?: number }[] }
const STUDIO_MENU: MenuEntry[] =
  [
    {
      t: 'Services',
      to: '/expertises/site-internet',
      k: 'Orion Web · Orion Growth',
      groups: [
        { k: 'Orion Web', links: WEB },
        { k: 'Orion Growth', links: GROWTH },
        { k: 'Nos autres studios', links: STUDIOS },
      ],
    },
    {
      t: 'Pour qui ?',
      to: '/pour-qui',
      k: 'Par profil et par secteur',
      groups: [
        { k: 'Profils', links: PROFILS },
        { k: 'Secteurs', links: SECTEURS, m: 3 },
      ],
    },
    {
      t: 'Réalisations',
      to: '/realisations',
      k: 'Dix projets à voir',
      groups: [{ links: REALISATIONS, m: 0 }],
    },
    {
      t: 'Le studio',
      to: '/le-studio',
      k: 'Paris · partout en France',
      groups: [
        { k: 'Le studio', links: STUDIO.slice(0, 2) },
        { k: 'Près de chez vous', links: VILLES, m: 0 },
      ],
    },
    { t: 'Ressources', to: '/ressources', k: 'Guides et articles', groups: [{ links: RESSOURCES, m: 1 }] },
  ]

// le studio, sans les réalisations ni les ressources
const FT_STUDIO = STUDIO.filter((l) => l.to !== '/realisations' && l.to !== '/ressources')

/** Le pied de page : des colonnes, chacune faite d'un ou plusieurs groupes de liens. */
export type FooterCol = { k: string; links: L[] }[]
const STUDIO_FOOTER: FooterCol[] = [
  [{ k: 'Orion Web', links: WEB }],
  [
    { k: 'Orion Growth', links: GROWTH },
    { k: 'Nos autres studios', links: STUDIOS },
  ],
  [{ k: 'Pour qui ?', links: PROFILS }],
  [{ k: 'Près de chez vous', links: VILLES }],
  [{ k: 'Le studio', links: FT_STUDIO }],
]

const SAT = SAT_MAP
export const MENU: MenuEntry[] = SAT ? SAT.menu : STUDIO_MENU
export const FOOTER: FooterCol[] = SAT ? SAT.footer : STUDIO_FOOTER
