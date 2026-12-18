import { ARTICLES, articleBySlug } from './components/articles'
import { SECTORS } from './components/sectors/sectors'
import { PROJECTS } from './components/services/servicesData'
import { CUR, IS_STUDIO, SITES } from './site'
import { CASE_VIEW, SAT_OR_NULL } from './sites'

/**
 * Référencement : adresse du site, titres des pages et description de l'agence.
 * Utilisé par le site (titre de l'onglet) et par le pré-rendu (HTML lu par Google et les IA).
 */
export const SITE = CUR.url

/** Basés à Paris, on travaille avec des clients partout en France, à distance en visio. */
const STUDIO_ORG =
  'Agence web basée à Paris : sites, boutiques Shopify, applications web, SEO et GEO. On accompagne des entreprises partout en France, en visio.'

const STUDIO_HOME =
  'Agence web basée à Paris : sites sur-mesure, boutiques Shopify et applications web. On travaille avec des entreprises partout en France, en visio.'

const S = ' — Orion Studio'

const STUDIO_TITLES: Record<string, string> = {
  accueil: 'Orion Studio — Agence web à Paris, partout en France',
  studio: 'Le studio, agence web à Paris' + S,
  realisations: 'Réalisations : sites et applications web' + S,
  ressources: 'Ressources : guides web, SEO et IA' + S,
  'etre-cite-par-les-ia': 'Être cité par ChatGPT et Perplexity' + S,
  faq: 'Questions fréquentes' + S,
  'orion-admin': 'Orion Admin, l’outil pour gérer votre site' + S,

  // expertises
  'site-internet': 'Orion Web : création de site internet sur-mesure' + S,
  'site-vitrine': 'Création de site vitrine' + S,
  'site-dynamique': 'Création de site dynamique' + S,
  'site-concept': 'Site concept et page de lancement' + S,
  'e-commerce': 'Création de site e-commerce Shopify' + S,
  referencement: 'Orion Growth : référencement SEO, GEO et SEA' + S,
  seo: 'SEO : référencement naturel' + S,
  geo: 'GEO : être cité par ChatGPT et les IA' + S,
  sea: 'SEA : publicité sur Google' + S,

  // les studios voisins
  'configurateur-3d': 'Orion 3D : configurateurs 3D et expériences interactives' + S,
  automatisations: 'Orion Automation : automatisation des processus métiers' + S,
  'developpement-applications': 'Orion Software : applications web et SaaS sur mesure' + S,

  // pour qui
  secteurs: 'Sites internet par secteur d’activité' + S,
  golf: 'Site internet pour golfs' + S,
  boulangeries: 'Site internet pour boulangeries' + S,
  restaurants: 'Site internet pour restaurants' + S,
  associations: 'Site internet pour associations' + S,
  artisans: 'Site internet pour artisans' + S,
  'hotels-gites': 'Site internet pour hôtels et gîtes' + S,
  coiffeurs: 'Site internet pour coiffeurs' + S,
  immobilier: 'Site internet pour agences immobilières' + S,
  'tpe-pme': 'Site internet pour TPE et PME' + S,
  independants: 'Site internet pour indépendants' + S,
  'marques-e-commerce': 'Boutique en ligne pour marques et e-commerçants' + S,
  'start-up': 'Site internet pour start-up' + S,

  // villes
  'creation-site-internet-versailles': 'Création de site internet à Versailles' + S,
  'creation-site-internet-cergy': 'Création de site internet à Cergy' + S,
  'creation-site-internet-boulogne-billancourt': 'Création de site internet à Boulogne-Billancourt' + S,
  'creation-site-internet-meaux': 'Création de site internet à Meaux' + S,
  'creation-site-internet-massy': 'Création de site internet à Massy' + S,

  // réalisations
  'chateau-larc': 'Château l’Arc Golf Club, étude de cas' + S,
  standing: 'Stand-ING, étude de cas' + S,
  'moulin-de-balme': 'Le Moulin de Balme, étude de cas' + S,
  dathy: 'DATHY, étude de cas' + S,
  'les-bocaux-du-vexin': 'Les Bocaux du Vexin, étude de cas' + S,
  'osmose-nutrition': 'Osmose Nutrition, étude de cas' + S,
  'ocha-and-co': 'Ocha & Co., étude de cas' + S,
  'swing-call': 'Swing Call, étude de cas' + S,
  'entrepreneurs-du-vexin': 'Association des Entrepreneurs du Vexin, étude de cas' + S,
  'housses-taxi': 'Housses Taxi, étude de cas' + S,

  'mentions-legales': 'Mentions légales' + S,
  confidentialite: 'Confidentialité' + S,
  404: 'Page introuvable' + S,
  // les articles du blog : leur titre complet
  ...Object.fromEntries(ARTICLES.map((a) => [a.slug, a.title + S])),
  // les secteurs construits à partir des données
  ...Object.fromEntries(SECTORS.map((s) => [s.slug, s.title + S])),
}

/* ---------- les studios : Orion 3D, Orion Automation, Orion Software ---------- */

function satTitles(): Record<string, string> {
  const s = SAT_OR_NULL!
  const T = ' — ' + CUR.name
  return {
    accueil: CUR.title,
    studio: 'Le studio, à Paris' + T,
    realisations: 'Réalisations' + T,
    secteurs: `Pour qui ? ${s.pourQui.a} ${s.pourQui.b.replace(/\.$/, '')}` + T,
    ressources: 'Ressources : guides et articles' + T,
    'mentions-legales': 'Mentions légales' + T,
    confidentialite: 'Confidentialité' + T,
    404: 'Page introuvable' + T,
    ...Object.fromEntries(s.services.map((v) => [v.id, v.title])),
    ...Object.fromEntries(s.audiences.map((a) => [a.id, a.title])),
    ...Object.fromEntries(s.articles.map((slug) => [slug, (articleBySlug(slug)?.title ?? slug) + T])),
    ...Object.fromEntries(
      s.projets.map((k) => [CASE_VIEW[k], `${PROJECTS[k].name}, étude de cas` + T]),
    ),
  }
}

export const ORG_DESCRIPTION = IS_STUDIO ? STUDIO_ORG : CUR.description
export const HOME_DESCRIPTION = IS_STUDIO ? STUDIO_HOME : CUR.description
export const TITLES: Record<string, string> = IS_STUDIO ? STUDIO_TITLES : satTitles()
/** Pour le pré-rendu : le site construit, et l'adresse d'Orion Studio (pages partagées). */
export { CUR, SITES, IS_STUDIO }
