import type { Article } from '../types'

const a: Article = {
  slug: 'llms-txt',
  k: 'seo',
  cat: 'SEO & GEO',
  short: 'llms.txt',
  title: 'llms.txt : à quoi sert ce fichier, et faut-il l’ajouter ?',
  dek: 'Un petit fichier texte qui présente votre site aux modèles de langage. On fait le point sur ce qu’il est, ce qu’il n’est pas, et comment l’écrire.',
  date: '2 septembre 2026',
  author: 'Julien',
  img: '/images/2140baa9120499.png',
  imgAlt: 'Une grande bibliothèque sous une voûte étoilée, en pixel art',
  tldr: [
    'llms.txt est un fichier en Markdown, placé à la racine du site, qui résume votre activité et liste vos pages clés.',
    'C’est une proposition de format, pas un standard officiel : tous les assistants ne le lisent pas.',
    'Il ne remplace ni robots.txt, ni le sitemap, ni un bon contenu.',
    'Il se rédige en une heure et ne présente aucun risque.',
    'À ajouter, sans en attendre de miracle.',
  ],
  sections: [
    {
      t: 'D’où vient ce fichier',
      b: [
        'Le format llms.txt a été proposé en 2024 par Jeremy Howard, cofondateur d’Answer.AI. L’idée part d’un constat simple : les pages web sont pleines de menus, de scripts et de publicités, ce qui les rend difficiles à lire pour un modèle de langage qui a peu de place pour travailler. Un fichier court, en texte simple, qui dit l’essentiel et pointe vers les bonnes pages, leur facilite la tâche.',
      ],
    },
    {
      t: 'À quoi il ressemble',
      b: [
        'Le fichier s’écrit en Markdown, le format de texte simple utilisé par beaucoup de développeurs. Il commence par le nom du site, une courte description, puis des listes de liens commentés, regroupés par thème.',
        {
          code: [
            '# Votre restaurant',
            '> Restaurant de cuisine maison à Versailles, ouvert le midi du mardi au samedi.',
            '',
            'Réservation en ligne ou par téléphone. Menu du jour, carte de saison, privatisation possible.',
            '',
            '## Pages principales',
            '- [La carte](https://votre-restaurant.fr/la-carte) : plats, prix et allergènes',
            '- [Réserver](https://votre-restaurant.fr/reserver) : réservation en ligne',
            '- [Privatisation](https://votre-restaurant.fr/privatisation) : groupes de 10 à 40 personnes',
            '',
            '## Informations pratiques',
            '- [Accès et horaires](https://votre-restaurant.fr/acces) : adresse, parking, horaires',
          ],
        },
        'Le fichier se place à la racine : votre-site.fr/llms.txt. Une variante, llms-full.txt, regroupe le contenu complet des pages dans un seul fichier, ce qui est surtout utile pour la documentation technique.',
      ],
    },
    {
      t: 'Ce qu’il n’est pas',
      b: [
        {
          table: {
            head: ['Fichier', 'Rôle'],
            rows: [
              ['robots.txt', 'Dire aux robots ce qu’ils ont le droit d’explorer'],
              ['sitemap.xml', 'Lister toutes les pages à indexer'],
              ['llms.txt', 'Résumer le site et pointer vers les pages clés, pour les modèles de langage'],
            ],
          },
        },
        'llms.txt n’autorise ni n’interdit rien. Si vous voulez empêcher certains robots d’IA d’explorer votre site, c’est dans robots.txt que ça se passe.',
      ],
    },
    {
      t: 'Est-ce que ça marche ?',
      b: [
        'Soyons honnêtes : à ce jour, aucun grand assistant n’a annoncé s’appuyer systématiquement sur ce fichier pour choisir ses sources, et son effet sur les citations n’est pas démontré. Il est en revanche lu par certains outils, notamment des assistants de programmation qui consultent la documentation de logiciels.',
        {
          quote:
            '« Ajouter un llms.txt, c’est comme mettre une plaque sur sa porte : utile à ceux qui la lisent, sans effet sur les autres. »',
        },
        'Ce qui fait vraiment qu’une IA vous cite reste le contenu de vos pages : des réponses claires, des faits précis, une description cohérente de votre activité partout sur le web.',
      ],
    },
    {
      t: 'Faut-il l’ajouter ?',
      b: [
        'Oui, si c’est simple pour vous. Le fichier ne coûte presque rien, ne présente aucun risque et vous oblige à un exercice utile : résumer votre activité en quelques lignes et choisir vos pages les plus importantes. Ce résumé vous servira aussi ailleurs, sur votre fiche Google ou votre page LinkedIn.',
        {
          tip: 'Gardez-le court et à jour. Un llms.txt qui pointe vers des pages supprimées fait plus de tort que pas de fichier du tout.',
          k: 'Conseil',
        },
      ],
    },
  ],
  check: [
    'Mon fichier est accessible à votre-site.fr/llms.txt.',
    'Il commence par le nom et une description d’une ligne.',
    'Il liste mes pages clés, avec un commentaire pour chacune.',
    'Tous les liens fonctionnent.',
    'La description est la même que sur ma fiche Google et mes réseaux.',
  ],
  faq: [
    {
      q: 'llms.txt améliore-t-il mon référencement Google ?',
      a: 'Non, Google n’a pas indiqué l’utiliser pour classer les pages. Son intérêt concerne les modèles de langage et les outils qui le lisent.',
    },
    {
      q: 'Faut-il le mettre à jour souvent ?',
      a: 'À chaque changement important : nouvelle offre, page supprimée, nouvelle adresse. Un contrôle tous les trois mois suffit en général.',
    },
    {
      q: 'Mon site est sur Shopify ou Webflow, puis-je l’ajouter ?',
      a: 'Souvent oui, mais la méthode dépend de la plateforme : certaines permettent de déposer un fichier à la racine, d’autres demandent une redirection ou une application.',
    },
  ],
  side: {
    k: 'GEO',
    t: 'Que disent les IA de votre marque ?',
    d: 'On interroge ChatGPT, Perplexity et Gemini sur vos requêtes clés, et on vous envoie le relevé avec nos recommandations.',
    btn: 'Analyser ma visibilité',
  },
  cta: { t: 'Être cité par les IA ?', serif: 'On regarde où vous en êtes.', btn: 'Analyser ma visibilité' },
  inside: ['Un exemple de fichier complet', 'robots.txt, sitemap, llms.txt', 'Une checklist en 5 points'],
  related: ['etre-cite-par-chatgpt-perplexity', 'seo-local-fiche-google', 'vitesse-de-site'],
}
export default a
