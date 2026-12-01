import type { Article } from '../types'

const a: Article = {
  slug: 'vitesse-de-site',
  k: 'guides',
  cat: 'Guides',
  short: 'Vitesse de site',
  title: 'Vitesse de site : ce qui ralentit vraiment votre page d’accueil',
  dek: 'Un site lent perd des visiteurs avant même qu’ils ne voient votre offre. Voici les vraies causes de lenteur, et comment les repérer sans être développeur.',
  date: '12 août 2026',
  author: 'Théo',
  img: '/images/1fc3e456af0ef4.png',
  imgAlt: 'Une maison provençale au bout d’une allée fleurie, en pixel art',
  tldr: [
    'Les images trop lourdes sont la première cause de lenteur, de loin.',
    'Chaque outil ajouté (chat, pixel publicitaire, carte, vidéo) charge du code en plus.',
    'Google mesure trois choses : l’affichage du contenu principal, la réactivité, la stabilité.',
    'On mesure sur téléphone, avec une connexion moyenne, pas sur l’ordinateur du bureau.',
    'La plupart des gains viennent de quelques corrections simples.',
  ],
  sections: [
    {
      t: 'Pourquoi la vitesse compte',
      b: [
        'Un visiteur qui attend devant une page blanche ne laisse pas beaucoup de temps avant de revenir aux résultats de recherche. La vitesse influence donc directement vos demandes et vos ventes. Elle fait aussi partie des signaux que Google prend en compte, à travers les Core Web Vitals.',
      ],
    },
    {
      t: 'Les trois mesures de Google',
      b: [
        {
          table: {
            head: ['Mesure', 'Ce qu’elle dit', 'Bon résultat'],
            rows: [
              [
                'LCP (Largest Contentful Paint)',
                'Le temps d’affichage du contenu principal',
                '2,5 secondes ou moins',
              ],
              [
                'INP (Interaction to Next Paint)',
                'La rapidité de réaction quand on clique ou tape',
                '200 millisecondes ou moins',
              ],
              [
                'CLS (Cumulative Layout Shift)',
                'Les éléments qui bougent pendant le chargement',
                '0,1 ou moins',
              ],
            ],
          },
        },
        'Ces mesures se consultent gratuitement dans PageSpeed Insights ou dans la Search Console, rubrique « Signaux Web essentiels ». Regardez en priorité les résultats sur mobile.',
      ],
    },
    {
      t: 'Les vrais coupables',
      b: [
        { h3: '1. Les images' },
        'Une photo envoyée directement depuis un appareil peut peser plusieurs mégaoctets, alors qu’affichée sur la page elle n’en a besoin que d’une fraction. Redimensionner les images à la bonne taille, les compresser et utiliser des formats modernes (WebP, AVIF) suffit souvent à diviser le poids de la page.',
        { h3: '2. Les outils tiers' },
        'Chat en direct, pixels publicitaires, outils de statistiques, widgets d’avis, cartes intégrées : chacun ajoute du code qui se charge avec la page. Pris un par un, ils semblent légers. Ensemble, ils pèsent souvent plus que le site lui-même.',
        {
          tip: 'Faites l’inventaire des outils installés sur votre site. Beaucoup ont été ajoutés pour un test, puis oubliés.',
          k: 'Le ménage',
        },
        { h3: '3. Les vidéos en fond' },
        'Une vidéo qui se lance automatiquement en haut de page est spectaculaire, mais lourde. Si vous y tenez, gardez-la courte, compressée, et affichez une image fixe en attendant son chargement.',
        { h3: '4. Les polices' },
        'Chaque police et chaque graisse (normal, gras, italique) est un fichier à télécharger. Limitez-vous à l’essentiel et chargez-les de façon à ne pas bloquer l’affichage du texte.',
        { h3: '5. Le thème ou le constructeur' },
        'Certains thèmes et constructeurs de pages chargent du code pour des dizaines de fonctions que vous n’utilisez pas. C’est l’une des raisons pour lesquelles un site sur-mesure est souvent plus rapide : il ne charge que ce dont il a besoin.',
      ],
    },
    {
      t: 'Les éléments qui bougent',
      b: [
        'Vous avez déjà voulu cliquer sur un bouton qui s’est déplacé au dernier moment ? C’est ce que mesure le CLS. Les causes habituelles : des images sans dimensions déclarées, des bandeaux (cookies, promotions) qui s’insèrent en haut de page, des publicités qui se chargent tard.',
        {
          quote:
            '« Un site rapide n’est pas seulement un site qui charge vite : c’est un site qui ne bouge pas sous le doigt. »',
        },
      ],
    },
    {
      t: 'Mesurer comme un vrai visiteur',
      b: [
        'Testez votre site sur votre propre téléphone, en 4G, hors du Wi-Fi du bureau. Ouvrez la page d’accueil et une page importante (un service, un produit). Notez ce qui s’affiche lentement, ce qui bouge, ce qui tarde à réagir.',
        'Complétez avec PageSpeed Insights : l’outil donne une liste de pistes classées par impact. Commencez par le haut de la liste, et retestez après chaque correction.',
      ],
    },
  ],
  check: [
    'J’ai testé mon site sur téléphone, en 4G.',
    'Mes images sont redimensionnées et compressées.',
    'J’ai supprimé les outils tiers qui ne servent plus.',
    'Ma vidéo d’accueil a une image d’attente, ou n’existe pas.',
    'Mes images ont des dimensions déclarées.',
    'Mes trois mesures sont au vert dans PageSpeed Insights.',
  ],
  faq: [
    {
      q: 'Un bon hébergeur suffit-il à rendre un site rapide ?',
      a: 'Il aide, surtout pour le temps de réponse du serveur, mais il ne compense pas des images trop lourdes ou des outils tiers trop nombreux. Les deux se travaillent ensemble.',
    },
    {
      q: 'Mon score PageSpeed varie d’un test à l’autre, est-ce normal ?',
      a: 'Oui, les tests en laboratoire varient légèrement. Les données de terrain (celles de vrais visiteurs, sur 28 jours) sont plus fiables pour juger l’évolution.',
    },
    {
      q: 'Faut-il viser 100 sur 100 ?',
      a: 'Non. L’objectif est que vos trois mesures soient dans le vert pour vos visiteurs réels. Courir après le dernier point coûte souvent plus qu’il ne rapporte.',
    },
  ],
  side: {
    k: 'Analyse gratuite',
    t: 'Votre site est-il rapide ?',
    d: 'On mesure votre site sur mobile et on vous envoie les corrections à faire, classées par impact.',
    btn: 'Analyser mon site',
  },
  cta: { t: 'Un site qui traîne ?', serif: 'On vous dit pourquoi, gratuitement.', btn: 'Analyser mon site' },
  inside: ['Les trois mesures de Google', 'Cinq causes de lenteur', 'Une checklist en 6 points'],
  related: ['fiches-produits-shopify', 'independants-pages-indispensables', 'seo-local-fiche-google'],
}
export default a
