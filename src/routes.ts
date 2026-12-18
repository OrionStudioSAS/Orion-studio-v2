import type { ComponentType } from 'react'
import { MOVED_ARTICLES, SITE_ID } from './site'
import { SATELLITE_ROUTES } from './sites/routes'

export type SiteRoute = {
  view: string
  path: string
  wrap: string
  Desktop: () => Promise<ComponentType>
  Mobile: () => Promise<ComponentType>
}

/** Les pages d'Orion Studio. Chaque version (desktop, mobile) est un fichier chargé à la demande. */
const STUDIO_ROUTES: SiteRoute[] = [
  { view: "accueil", path: "/", wrap: "view v-pg", Desktop: () => import('./v2/Accueil').then((m) => m.page(false)), Mobile: () => import('./v2/Accueil').then((m) => m.page(true)) },
  { view: "realisations", path: "/realisations", wrap: "view v-pg", Desktop: () => import('./v2/Pages').then((m) => m.page("realisations", false)), Mobile: () => import('./v2/Pages').then((m) => m.page("realisations", true)) },
  { view: "chateau-larc", path: "/realisations/chateau-larc", wrap: "view v-pg", Desktop: () => import('./v2/Realisation').then((m) => m.realisation("chateau-larc", false)), Mobile: () => import('./v2/Realisation').then((m) => m.realisation("chateau-larc", true)) },
  { view: "standing", path: "/realisations/stand-ing", wrap: "view v-pg", Desktop: () => import('./v2/Realisation').then((m) => m.realisation("standing", false)), Mobile: () => import('./v2/Realisation').then((m) => m.realisation("standing", true)) },
  { view: "golf", path: "/pour-qui/golfs", wrap: "view v-pg", Desktop: () => import('./v2/Profil').then((m) => m.profil("golf", false)), Mobile: () => import('./v2/Profil').then((m) => m.profil("golf", true)) },
  { view: "ressources", path: "/ressources", wrap: "view v-pg", Desktop: () => import('./v2/Pages').then((m) => m.page("ressources", false)), Mobile: () => import('./v2/Pages').then((m) => m.page("ressources", true)) },
  { view: "etre-cite-par-les-ia", path: "/ressources/etre-cite-par-chatgpt-perplexity", wrap: "view v-pg", Desktop: () => import('./v2/Article').then((m) => m.article("etre-cite-par-chatgpt-perplexity", false)), Mobile: () => import('./v2/Article').then((m) => m.article("etre-cite-par-chatgpt-perplexity", true)) },
  { view: "automatiser-devis-make", path: "/ressources/automatiser-devis-make", wrap: "view v-pg", Desktop: () => import('./v2/Article').then((m) => m.article("automatiser-devis-make", false)), Mobile: () => import('./v2/Article').then((m) => m.article("automatiser-devis-make", true)) },
  { view: "cahier-des-charges-refonte", path: "/ressources/cahier-des-charges-refonte", wrap: "view v-pg", Desktop: () => import('./v2/Article').then((m) => m.article("cahier-des-charges-refonte", false)), Mobile: () => import('./v2/Article').then((m) => m.article("cahier-des-charges-refonte", true)) },
  { view: "espace-client", path: "/ressources/espace-client", wrap: "view v-pg", Desktop: () => import('./v2/Article').then((m) => m.article("espace-client", false)), Mobile: () => import('./v2/Article').then((m) => m.article("espace-client", true)) },
  { view: "fiches-produits-shopify", path: "/ressources/fiches-produits-shopify", wrap: "view v-pg", Desktop: () => import('./v2/Article').then((m) => m.article("fiches-produits-shopify", false)), Mobile: () => import('./v2/Article').then((m) => m.article("fiches-produits-shopify", true)) },
  { view: "independants-pages-indispensables", path: "/ressources/independants-pages-indispensables", wrap: "view v-pg", Desktop: () => import('./v2/Article').then((m) => m.article("independants-pages-indispensables", false)), Mobile: () => import('./v2/Article').then((m) => m.article("independants-pages-indispensables", true)) },
  { view: "llms-txt", path: "/ressources/llms-txt", wrap: "view v-pg", Desktop: () => import('./v2/Article').then((m) => m.article("llms-txt", false)), Mobile: () => import('./v2/Article').then((m) => m.article("llms-txt", true)) },
  { view: "sea-pme-petit-budget", path: "/ressources/sea-pme-petit-budget", wrap: "view v-pg", Desktop: () => import('./v2/Article').then((m) => m.article("sea-pme-petit-budget", false)), Mobile: () => import('./v2/Article').then((m) => m.article("sea-pme-petit-budget", true)) },
  { view: "seo-local-fiche-google", path: "/ressources/seo-local-fiche-google", wrap: "view v-pg", Desktop: () => import('./v2/Article').then((m) => m.article("seo-local-fiche-google", false)), Mobile: () => import('./v2/Article').then((m) => m.article("seo-local-fiche-google", true)) },
  { view: "shopify-webflow-ou-sur-mesure", path: "/ressources/shopify-webflow-ou-sur-mesure", wrap: "view v-pg", Desktop: () => import('./v2/Article').then((m) => m.article("shopify-webflow-ou-sur-mesure", false)), Mobile: () => import('./v2/Article').then((m) => m.article("shopify-webflow-ou-sur-mesure", true)) },
  { view: "site-de-golf-reservation", path: "/ressources/site-de-golf-reservation", wrap: "view v-pg", Desktop: () => import('./v2/Article').then((m) => m.article("site-de-golf-reservation", false)), Mobile: () => import('./v2/Article').then((m) => m.article("site-de-golf-reservation", true)) },
  { view: "vitesse-de-site", path: "/ressources/vitesse-de-site", wrap: "view v-pg", Desktop: () => import('./v2/Article').then((m) => m.article("vitesse-de-site", false)), Mobile: () => import('./v2/Article').then((m) => m.article("vitesse-de-site", true)) },
  { view: "faq", path: "/faq", wrap: "view v-pg", Desktop: () => import('./v2/Pages').then((m) => m.page("faq", false)), Mobile: () => import('./v2/Pages').then((m) => m.page("faq", true)) },
  { view: "secteurs", path: "/pour-qui", wrap: "view v-pg", Desktop: () => import('./v2/Pages').then((m) => m.page("secteurs", false)), Mobile: () => import('./v2/Pages').then((m) => m.page("secteurs", true)) },
  { view: "boulangeries", path: "/pour-qui/boulangeries", wrap: "view v-pg", Desktop: () => import('./v2/Profil').then((m) => m.profil("boulangeries", false)), Mobile: () => import('./v2/Profil').then((m) => m.profil("boulangeries", true)) },
  { view: "restaurants", path: "/pour-qui/restaurants", wrap: "view v-pg", Desktop: () => import('./v2/Profil').then((m) => m.profil("restaurants", false)), Mobile: () => import('./v2/Profil').then((m) => m.profil("restaurants", true)) },
  { view: "associations", path: "/pour-qui/associations", wrap: "view v-pg", Desktop: () => import('./v2/Profil').then((m) => m.profil("associations", false)), Mobile: () => import('./v2/Profil').then((m) => m.profil("associations", true)) },
  { view: "artisans", path: "/pour-qui/artisans", wrap: "view v-pg", Desktop: () => import('./v2/Profil').then((m) => m.profil("artisans", false)), Mobile: () => import('./v2/Profil').then((m) => m.profil("artisans", true)) },
  { view: "hotels-gites", path: "/pour-qui/hotels-gites", wrap: "view v-pg", Desktop: () => import('./v2/Profil').then((m) => m.profil("hotels-gites", false)), Mobile: () => import('./v2/Profil').then((m) => m.profil("hotels-gites", true)) },
  { view: "coiffeurs", path: "/pour-qui/coiffeurs", wrap: "view v-pg", Desktop: () => import('./v2/Profil').then((m) => m.profil("coiffeurs", false)), Mobile: () => import('./v2/Profil').then((m) => m.profil("coiffeurs", true)) },
  { view: "immobilier", path: "/pour-qui/immobilier", wrap: "view v-pg", Desktop: () => import('./v2/Profil').then((m) => m.profil("immobilier", false)), Mobile: () => import('./v2/Profil').then((m) => m.profil("immobilier", true)) },
  { view: "avocats", path: "/pour-qui/avocats", wrap: "view v-pg", Desktop: () => import('./v2/Profil').then((m) => m.profil("avocats", false)), Mobile: () => import('./v2/Profil').then((m) => m.profil("avocats", true)) },
  { view: "experts-comptables", path: "/pour-qui/experts-comptables", wrap: "view v-pg", Desktop: () => import('./v2/Profil').then((m) => m.profil("experts-comptables", false)), Mobile: () => import('./v2/Profil').then((m) => m.profil("experts-comptables", true)) },
  { view: "sante-bien-etre", path: "/pour-qui/sante-bien-etre", wrap: "view v-pg", Desktop: () => import('./v2/Profil').then((m) => m.profil("sante-bien-etre", false)), Mobile: () => import('./v2/Profil').then((m) => m.profil("sante-bien-etre", true)) },
  { view: "architectes", path: "/pour-qui/architectes", wrap: "view v-pg", Desktop: () => import('./v2/Profil').then((m) => m.profil("architectes", false)), Mobile: () => import('./v2/Profil').then((m) => m.profil("architectes", true)) },
  { view: "domaines-viticoles", path: "/pour-qui/domaines-viticoles", wrap: "view v-pg", Desktop: () => import('./v2/Profil').then((m) => m.profil("domaines-viticoles", false)), Mobile: () => import('./v2/Profil').then((m) => m.profil("domaines-viticoles", true)) },
  { view: "reception-evenementiel", path: "/pour-qui/reception-evenementiel", wrap: "view v-pg", Desktop: () => import('./v2/Profil').then((m) => m.profil("reception-evenementiel", false)), Mobile: () => import('./v2/Profil').then((m) => m.profil("reception-evenementiel", true)) },
  { view: "commerces", path: "/pour-qui/commerces", wrap: "view v-pg", Desktop: () => import('./v2/Profil').then((m) => m.profil("commerces", false)), Mobile: () => import('./v2/Profil').then((m) => m.profil("commerces", true)) },
  { view: "tpe-pme", path: "/pour-qui/tpe-pme", wrap: "view v-pg", Desktop: () => import('./v2/TpePme').then((m) => m.page(false)), Mobile: () => import('./v2/TpePme').then((m) => m.page(true)) },
  { view: "independants", path: "/pour-qui/independants", wrap: "view v-pg", Desktop: () => import('./v2/Profil').then((m) => m.profil("independants", false)), Mobile: () => import('./v2/Profil').then((m) => m.profil("independants", true)) },
  { view: "marques-e-commerce", path: "/pour-qui/marques-e-commerce", wrap: "view v-pg", Desktop: () => import('./v2/Profil').then((m) => m.profil("marques-e-commerce", false)), Mobile: () => import('./v2/Profil').then((m) => m.profil("marques-e-commerce", true)) },
  { view: "start-up", path: "/pour-qui/start-up", wrap: "view v-pg", Desktop: () => import('./v2/Profil').then((m) => m.profil("start-up", false)), Mobile: () => import('./v2/Profil').then((m) => m.profil("start-up", true)) },
  { view: "site-internet", path: "/expertises/site-internet", wrap: "view v-pg", Desktop: () => import('./v2/Expertise').then((m) => m.expertise("site-internet", false)), Mobile: () => import('./v2/Expertise').then((m) => m.expertise("site-internet", true)) },
  { view: "site-vitrine", path: "/expertises/site-vitrine", wrap: "view v-pg", Desktop: () => import('./v2/Vitrine').then((m) => m.page(false)), Mobile: () => import('./v2/Vitrine').then((m) => m.page(true)) },
  { view: "site-dynamique", path: "/expertises/site-dynamique", wrap: "view v-pg", Desktop: () => import('./v2/Expertise').then((m) => m.expertise("site-dynamique", false)), Mobile: () => import('./v2/Expertise').then((m) => m.expertise("site-dynamique", true)) },
  { view: "site-concept", path: "/expertises/site-concept", wrap: "view v-pg", Desktop: () => import('./v2/Expertise').then((m) => m.expertise("site-concept", false)), Mobile: () => import('./v2/Expertise').then((m) => m.expertise("site-concept", true)) },
  { view: "e-commerce", path: "/expertises/e-commerce", wrap: "view v-pg", Desktop: () => import('./v2/Expertise').then((m) => m.expertise("e-commerce", false)), Mobile: () => import('./v2/Expertise').then((m) => m.expertise("e-commerce", true)) },
  { view: "developpement-applications", path: "/expertises/developpement-applications", wrap: "view v-pg", Desktop: () => import('./v2/Satellite').then((m) => m.studio("developpement-applications", false)), Mobile: () => import('./v2/Satellite').then((m) => m.studio("developpement-applications", true)) },
  { view: "configurateur-3d", path: "/expertises/configurateur-3d", wrap: "view v-pg", Desktop: () => import('./v2/Satellite').then((m) => m.studio("configurateur-3d", false)), Mobile: () => import('./v2/Satellite').then((m) => m.studio("configurateur-3d", true)) },
  { view: "seo", path: "/expertises/seo", wrap: "view v-pg", Desktop: () => import('./v2/Expertise').then((m) => m.expertise("seo", false)), Mobile: () => import('./v2/Expertise').then((m) => m.expertise("seo", true)) },
  { view: "geo", path: "/expertises/geo", wrap: "view v-pg", Desktop: () => import('./v2/Expertise').then((m) => m.expertise("geo", false)), Mobile: () => import('./v2/Expertise').then((m) => m.expertise("geo", true)) },
  { view: "sea", path: "/expertises/sea", wrap: "view v-pg", Desktop: () => import('./v2/Expertise').then((m) => m.expertise("sea", false)), Mobile: () => import('./v2/Expertise').then((m) => m.expertise("sea", true)) },
  { view: "referencement", path: "/expertises/referencement", wrap: "view v-pg", Desktop: () => import('./v2/Expertise').then((m) => m.expertise("referencement", false)), Mobile: () => import('./v2/Expertise').then((m) => m.expertise("referencement", true)) },
  { view: "automatisations", path: "/expertises/automatisations", wrap: "view v-pg", Desktop: () => import('./v2/Satellite').then((m) => m.studio("automatisations", false)), Mobile: () => import('./v2/Satellite').then((m) => m.studio("automatisations", true)) },
  { view: "moulin-de-balme", path: "/realisations/moulin-de-balme", wrap: "view v-pg", Desktop: () => import('./v2/Realisation').then((m) => m.realisation("moulin-de-balme", false)), Mobile: () => import('./v2/Realisation').then((m) => m.realisation("moulin-de-balme", true)) },
  { view: "creation-site-internet-versailles", path: "/creation-site-internet/versailles", wrap: "view v-pg", Desktop: () => import('./v2/Ville').then((m) => m.ville("versailles", false)), Mobile: () => import('./v2/Ville').then((m) => m.ville("versailles", true)) },
  { view: "creation-site-internet-cergy", path: "/creation-site-internet/cergy", wrap: "view v-pg", Desktop: () => import('./v2/Ville').then((m) => m.ville("cergy", false)), Mobile: () => import('./v2/Ville').then((m) => m.ville("cergy", true)) },
  { view: "creation-site-internet-boulogne-billancourt", path: "/creation-site-internet/boulogne-billancourt", wrap: "view v-pg", Desktop: () => import('./v2/Ville').then((m) => m.ville("boulogne-billancourt", false)), Mobile: () => import('./v2/Ville').then((m) => m.ville("boulogne-billancourt", true)) },
  { view: "creation-site-internet-meaux", path: "/creation-site-internet/meaux", wrap: "view v-pg", Desktop: () => import('./v2/Ville').then((m) => m.ville("meaux", false)), Mobile: () => import('./v2/Ville').then((m) => m.ville("meaux", true)) },
  { view: "creation-site-internet-massy", path: "/creation-site-internet/massy", wrap: "view v-pg", Desktop: () => import('./v2/Ville').then((m) => m.ville("massy", false)), Mobile: () => import('./v2/Ville').then((m) => m.ville("massy", true)) },
  { view: "mentions-legales", path: "/mentions-legales", wrap: "view v-pg", Desktop: () => import('./v2/Pages').then((m) => m.page("mentions-legales", false)), Mobile: () => import('./v2/Pages').then((m) => m.page("mentions-legales", true)) },
  { view: "confidentialite", path: "/confidentialite", wrap: "view v-pg", Desktop: () => import('./v2/Pages').then((m) => m.page("confidentialite", false)), Mobile: () => import('./v2/Pages').then((m) => m.page("confidentialite", true)) },
  { view: "404", path: "*", wrap: "view v-pg", Desktop: () => import('./v2/Pages').then((m) => m.page("404", false)), Mobile: () => import('./v2/Pages').then((m) => m.page("404", true)) },
  { view: "dathy", path: "/realisations/dathy", wrap: "view v-pg", Desktop: () => import('./v2/Realisation').then((m) => m.realisation("dathy", false)), Mobile: () => import('./v2/Realisation').then((m) => m.realisation("dathy", true)) },
  { view: "les-bocaux-du-vexin", path: "/realisations/les-bocaux-du-vexin", wrap: "view v-pg", Desktop: () => import('./v2/Realisation').then((m) => m.realisation("les-bocaux-du-vexin", false)), Mobile: () => import('./v2/Realisation').then((m) => m.realisation("les-bocaux-du-vexin", true)) },
  { view: "osmose-nutrition", path: "/realisations/osmose-nutrition", wrap: "view v-pg", Desktop: () => import('./v2/Realisation').then((m) => m.realisation("osmose-nutrition", false)), Mobile: () => import('./v2/Realisation').then((m) => m.realisation("osmose-nutrition", true)) },
  { view: "ocha-and-co", path: "/realisations/ocha-and-co", wrap: "view v-pg", Desktop: () => import('./v2/Realisation').then((m) => m.realisation("ocha-and-co", false)), Mobile: () => import('./v2/Realisation').then((m) => m.realisation("ocha-and-co", true)) },
  { view: "swing-call", path: "/realisations/swing-call", wrap: "view v-pg", Desktop: () => import('./v2/Realisation').then((m) => m.realisation("swing-call", false)), Mobile: () => import('./v2/Realisation').then((m) => m.realisation("swing-call", true)) },
  { view: "entrepreneurs-du-vexin", path: "/realisations/entrepreneurs-du-vexin", wrap: "view v-pg", Desktop: () => import('./v2/Realisation').then((m) => m.realisation("entrepreneurs-du-vexin", false)), Mobile: () => import('./v2/Realisation').then((m) => m.realisation("entrepreneurs-du-vexin", true)) },
  { view: "housses-taxi", path: "/realisations/housses-taxi", wrap: "view v-pg", Desktop: () => import('./v2/Realisation').then((m) => m.realisation("housses-taxi", false)), Mobile: () => import('./v2/Realisation').then((m) => m.realisation("housses-taxi", true)) },
  { view: "orion-admin", path: "/orion-admin", wrap: "view v-pg", Desktop: () => import('./v2/Pages').then((m) => m.page("orion-admin", false)), Mobile: () => import('./v2/Pages').then((m) => m.page("orion-admin", true)) },
  { view: "studio", path: "/le-studio", wrap: "view v-pg", Desktop: () => import('./v2/Studio').then((m) => m.page(false)), Mobile: () => import('./v2/Studio').then((m) => m.page(true)) },
]

/** Les pages du site construit : Orion Studio, ou l'un de ses studios. */
export const ROUTES: SiteRoute[] =
  SITE_ID === 'studio'
    ? STUDIO_ROUTES.filter((r) => !MOVED_ARTICLES.some((slug) => r.path === `/ressources/${slug}`))
    : SATELLITE_ROUTES()

const PATHS = new Set(ROUTES.map((r) => r.path))
export const hasRoute = (path: string) => PATHS.has(path)
