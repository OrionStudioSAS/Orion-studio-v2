/** Un bloc de texte d'article. Une chaîne seule est un paragraphe. */
export type Block =
  | string
  | { h3: string }
  | { quote: string }
  | { ul: string[] }
  | { ol: string[] }
  | { table: { head: string[]; rows: string[][] } }
  | { code: string[] }
  | { tip: string; k?: string }

export type Section = { t: string; b: Block[] }

export type Article = {
  slug: string
  /** clé du filtre de la page Ressources */
  k: 'guides' | 'methode' | 'seo' | 'golf' | 'auto' | 'shop' | '3d' | 'app'
  cat: string
  /** court libellé pour le fil d'Ariane */
  short: string
  title: string
  dek: string
  date: string
  updated?: string
  author: 'Julien' | 'Théo'
  img: string
  imgAlt: string
  tldr: string[]
  sections: Section[]
  check: string[]
  faq: { q: string; a: string }[]
  side: { k: string; t: string; d: string; btn: string }
  cta: { t: string; serif: string; btn: string }
  inside: string[]
  related: string[]
}

/** Ce qui sert à afficher une carte d'article (y compris l'article IA, écrit à la main). */
export type Card = {
  slug: string
  k: Article['k']
  cat: string
  title: string
  date: string
  img: string
  read: number
}
