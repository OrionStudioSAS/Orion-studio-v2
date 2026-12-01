import type { Article } from '../types'

const a: Article = {
  slug: 'shopify-webflow-ou-sur-mesure',
  k: 'guides',
  cat: 'Guides',
  short: 'Shopify, Webflow ou sur-mesure',
  title: 'Shopify, Webflow ou sur-mesure : comment choisir en 2026',
  dek: 'Trois façons de construire un site, trois logiques différentes. Ce que chacune fait bien, où elle coince, et les questions à se poser avant de choisir.',
  date: '21 octobre 2026',
  author: 'Théo',
  img: '/images/015f650fa5e47b.png',
  imgAlt: 'Une boutique sous un store rayé, dans une ruelle ensoleillée, en pixel art',
  tldr: [
    'Shopify est fait pour vendre : catalogue, paiement, stock, livraison. Au-delà, on paie des applications.',
    'Webflow est fait pour présenter : un site vitrine soigné que vous modifiez vous-même, sans code.',
    'Le sur-mesure est fait pour ce qui sort du cadre : un parcours métier, un configurateur, un espace client.',
    'Le bon choix dépend de ce que le site doit faire, pas de la mode du moment.',
    'Dans tous les cas, pensez à la sortie : qui possède le code, les contenus et les données ?',
  ],
  sections: [
    {
      t: 'Trois outils, trois métiers',
      b: [
        'On compare souvent Shopify, Webflow et le développement sur-mesure comme s’ils faisaient la même chose. Ce n’est pas le cas. Shopify est une plateforme de commerce : elle gère vos produits, vos paiements, vos commandes et vos expéditions. Webflow est un outil de création de sites : il produit des pages très soignées que vous pouvez modifier vous-même. Le sur-mesure, enfin, est un site ou une application écrit pour vous, ligne par ligne.',
        'La vraie question n’est donc pas « lequel est le meilleur ? », mais « qu’est-ce que mon site doit faire, et pendant combien de temps ? ».',
      ],
    },
    {
      t: 'Shopify : quand il faut vendre',
      b: [
        'Si votre site doit avant tout encaisser des commandes, Shopify part avec une longueur d’avance. Paiement, gestion du stock, taxes, e-mails de confirmation, retours : tout est prêt, testé par des millions de boutiques, et sécurisé sans que vous ayez à y penser.',
        { h3: 'Ce qu’il fait bien' },
        {
          ul: [
            'Un tunnel de paiement rapide et fiable, avec les moyens de paiement attendus par vos clients.',
            'Une interface claire pour ajouter des produits, gérer les commandes et suivre les ventes.',
            'Un grand choix d’applications pour les avis, les abonnements, la fidélité ou les marketplaces.',
          ],
        },
        { h3: 'Où il coince' },
        'Shopify est pensé pour un parcours d’achat classique. Dès que votre vente sort de ce cadre (devis personnalisé, produit configuré, tarifs par client, réservation), il faut empiler des applications payantes ou développer des extensions. Le coût mensuel grimpe, et le site devient plus fragile.',
        {
          tip: 'Comptez l’abonnement, les commissions sur les paiements et les applications. C’est ce total qu’il faut comparer, pas seulement le prix de l’offre de base.',
          k: 'À retenir',
        },
      ],
    },
    {
      t: 'Webflow : quand il faut présenter',
      b: [
        'Webflow excelle pour les sites vitrines : pages de présentation, portfolio, blog, pages de campagne. Le résultat peut être très travaillé, avec des animations fines, et vous gardez la main sur vos textes et vos images grâce à l’éditeur intégré.',
        { h3: 'Ce qu’il fait bien' },
        {
          ul: [
            'Un rendu précis, fidèle à la maquette, sans thème générique.',
            'Un CMS simple pour les articles, les réalisations ou les offres d’emploi.',
            'Un hébergement inclus, rapide et sans maintenance de serveur.',
          ],
        },
        { h3: 'Où il coince' },
        'Webflow devient limité dès qu’il faut de la logique : comptes utilisateurs, calculs, connexions poussées avec vos outils, gros volumes de contenus. Le site reste aussi lié à la plateforme : on ne peut pas emporter son code et l’héberger ailleurs sans le reconstruire.',
      ],
    },
    {
      t: 'Le sur-mesure : quand le site est un outil',
      b: [
        'Le développement sur-mesure prend tout son sens quand votre site fait quelque chose de spécifique à votre métier : un configurateur de produit, un espace membres, une réservation avec vos règles, un tableau de bord pour vos équipes. On écrit exactement ce qu’il faut, rien de plus.',
        { h3: 'Ce qu’il fait bien' },
        {
          ul: [
            'Il épouse votre façon de travailler au lieu de vous imposer celle d’un outil.',
            'Il est rapide, parce qu’il ne charge que ce dont il a besoin.',
            'Vous êtes propriétaire du code et pouvez le faire évoluer ou l’héberger où vous voulez.',
          ],
        },
        { h3: 'Où il coince' },
        'Le sur-mesure demande plus de temps au départ, et il faut prévoir comment vous modifierez vos contenus au quotidien. C’est pourquoi on l’accompagne d’une interface d’administration, pour que vous ne dépendiez pas d’un développeur pour changer une phrase.',
        {
          quote:
            '« Le sur-mesure n’est pas un luxe : c’est la bonne réponse quand aucun outil standard ne fait ce dont votre activité a besoin. »',
        },
      ],
    },
    {
      t: 'Le comparatif en un tableau',
      b: [
        {
          table: {
            head: ['', 'Shopify', 'Webflow', 'Sur-mesure'],
            rows: [
              ['Idéal pour', 'Vendre en ligne', 'Présenter son activité', 'Un usage propre à votre métier'],
              ['Mise en ligne', 'Rapide', 'Rapide', 'Plus longue'],
              ['Modifier ses contenus', 'Oui, sans aide', 'Oui, sans aide', 'Oui, avec une interface dédiée'],
              ['Fonctions spécifiques', 'Par applications', 'Limitées', 'Sans limite'],
              [
                'Coûts récurrents',
                'Abonnement + applis + commissions',
                'Abonnement',
                'Hébergement + maintenance',
              ],
              ['Propriété du code', 'Non', 'Non', 'Oui'],
            ],
          },
        },
        'Aucune colonne ne gagne partout. Une marque de cosmétiques avec cinquante références sera très bien sur Shopify ; un cabinet d’architectes, sur Webflow ; un golf qui gère ses départs et ses membres, en sur-mesure.',
      ],
    },
    {
      t: 'Et si on mélangeait ?',
      b: [
        'Les meilleures réponses sont parfois hybrides. On peut garder Shopify pour le paiement et construire une vitrine sur-mesure par-dessus, ou ajouter à un site Webflow un module développé à part (un simulateur, un formulaire intelligent). L’important est que chaque brique fasse ce qu’elle fait de mieux, et que l’ensemble reste simple à maintenir.',
      ],
    },
    {
      t: 'Les questions à se poser',
      b: [
        {
          ol: [
            'Mon site doit-il encaisser des paiements ? Combien de produits, avec quelles options ?',
            'Qui va modifier les contenus, et à quelle fréquence ?',
            'Y a-t-il une logique propre à mon métier (devis, réservation, configuration, comptes) ?',
            'Quels outils doivent être connectés (CRM, facturation, stock) ?',
            'Quel budget mensuel suis-je prêt à payer dans la durée, pas seulement au lancement ?',
            'Si je change de prestataire demain, qu’est-ce que je récupère ?',
          ],
        },
        'Répondre honnêtement à ces six questions élimine en général deux options sur trois.',
      ],
    },
  ],
  check: [
    'J’ai écrit en une phrase ce que mon site doit faire.',
    'J’ai listé les fonctions indispensables, et celles qui peuvent attendre.',
    'Je sais qui modifiera les contenus au quotidien.',
    'J’ai estimé le coût mensuel total sur trois ans, applications comprises.',
    'Je sais ce que je récupère si je change de prestataire.',
    'J’ai vérifié que mes outils actuels peuvent être connectés.',
  ],
  faq: [
    {
      q: 'Peut-on passer de Webflow ou Shopify au sur-mesure plus tard ?',
      a: 'Oui. Les contenus et les produits s’exportent, mais le design et les pages sont à reconstruire. Mieux vaut le prévoir dès le départ si vous sentez que votre activité va dépasser l’outil.',
    },
    {
      q: 'WordPress, dans tout ça ?',
      a: 'WordPress reste une option répandue, avec beaucoup d’extensions. Il demande en revanche des mises à jour régulières et une vraie attention à la sécurité et à la vitesse. C’est un choix valable si quelqu’un s’en occupe dans la durée.',
    },
    {
      q: 'Le sur-mesure est-il forcément plus cher ?',
      a: 'Il coûte plus au lancement. Sur plusieurs années, l’écart se réduit souvent : pas d’applications payantes à empiler, pas de commissions supplémentaires, et un site qui fait exactement ce qu’il faut.',
    },
  ],
  side: {
    k: 'Conseil gratuit',
    t: 'Vous hésitez entre les trois ?',
    d: 'Décrivez-nous votre projet : on vous dit franchement quelle solution vous conviendrait, même si ce n’est pas nous.',
    btn: 'Démarrer un projet',
  },
  cta: { t: 'Vous hésitez encore ?', serif: 'On en parle trente minutes.', btn: 'Démarrer un projet' },
  inside: ['Un comparatif en tableau', 'Six questions pour choisir', 'Une checklist en 6 points'],
  related: ['fiches-produits-shopify', 'cahier-des-charges-refonte', 'espace-client'],
}
export default a
