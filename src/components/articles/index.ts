import type { Article, Block, Card } from './types'
import shopify from './content/shopify-webflow-sur-mesure'
import cahier from './content/cahier-des-charges-refonte'
import seoLocal from './content/seo-local-fiche-google'
import golf from './content/site-de-golf'
import make from './content/automatiser-devis-make'
import sea from './content/sea-pme-petit-budget'
import fiches from './content/fiches-produits-shopify'
import llms from './content/llms-txt'
import independants from './content/independants-pages'
import espace from './content/espace-client'
import vitesse from './content/vitesse-de-site'
import cfg3d from './content/configurateur-3d-par-ou-commencer'
import modeles from './content/modeles-3d-pour-le-web'
import photos from './content/configurateur-ou-photos'
import taches from './content/reperer-taches-a-automatiser'
import relier from './content/relier-ses-outils'
import tableur from './content/application-tableur-ou-logiciel'
import saas from './content/premiere-version-saas'

/** Les articles écrits à partir des données, du plus récent au plus ancien. */
export const ARTICLES: readonly Article[] = [
  shopify,
  cahier,
  seoLocal,
  golf,
  make,
  sea,
  fiches,
  llms,
  independants,
  espace,
  vitesse,
]

/** Les articles écrits pour les sites des studios (Orion 3D, Automation, Software) : pas sur orion-studio.io. */
// (VITE_SITE est fixé au build : sur Orion Studio, ces articles ne sont pas livrés)
export const SAT_ARTICLES: readonly Article[] =
  import.meta.env.VITE_SITE === 'studio' ? [] : [cfg3d, modeles, photos, taches, relier, tableur, saas]
const ALL: readonly Article[] = [...ARTICLES, ...SAT_ARTICLES]

export const articleBySlug = (slug: string) => ALL.find((a) => a.slug === slug)

// le temps de lecture est calculé sur le texte réel (environ 200 mots par minute)
const blockText = (b: Block): string =>
  typeof b === 'string'
    ? b
    : 'h3' in b
      ? b.h3
      : 'quote' in b
        ? b.quote
        : 'ul' in b
          ? b.ul.join(' ')
          : 'ol' in b
            ? b.ol.join(' ')
            : 'table' in b
              ? b.table.rows.flat().join(' ')
              : 'code' in b
                ? b.code.join(' ')
                : b.tip
export const readTime = (a: Article) => {
  const all = [
    a.dek,
    ...a.tldr,
    ...a.sections.flatMap((s) => [s.t, ...s.b.map(blockText)]),
    ...a.check,
    ...a.faq.flatMap((f) => [f.q, f.a]),
  ].join(' ')
  return Math.max(3, Math.ceil(all.split(/\s+/).length / 200))
}

/** L'article écrit à la main (page ArticleIA). */
const IA: Card = {
  slug: 'etre-cite-par-chatgpt-perplexity',
  k: 'seo',
  cat: 'SEO & GEO',
  title: 'Être cité par ChatGPT et Perplexity : ce qui marche vraiment',
  date: '28 octobre 2026',
  img: '/images/8da8d8ba5e08da.png',
  read: 11,
}

/** Toutes les cartes d'articles, pour la page Ressources, l'accueil et « À lire ensuite ». */
export const CARDS: readonly Card[] = [
  IA,
  ...ARTICLES.map((a) => ({
    slug: a.slug,
    k: a.k,
    cat: a.cat,
    title: a.title,
    date: a.date,
    img: a.img,
    read: readTime(a),
  })),
]
const toCard = (a: Article): Card => ({
  slug: a.slug,
  k: a.k,
  cat: a.cat,
  title: a.title,
  date: a.date,
  img: a.img,
  read: readTime(a),
})
const ALL_CARDS: readonly Card[] = [...CARDS, ...SAT_ARTICLES.map(toCard)]
export const cardBySlug = (slug: string) => ALL_CARDS.find((c) => c.slug === slug)
export const articlePath = (slug: string) => `/ressources/${slug}`

/** Le temps de lecture d'un article, en minutes (pour les cartes écrites à la main). */
export const readOf = (slug: string) => cardBySlug(slug)?.read ?? 5
