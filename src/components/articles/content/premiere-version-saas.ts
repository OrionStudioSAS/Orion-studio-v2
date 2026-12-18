import type { Article } from '../types'

const a: Article = {
  slug: 'premiere-version-saas',
  k: 'app',
  cat: 'SaaS',
  short: 'Première version d’un SaaS',
  title: 'Lancer un SaaS : bien choisir sa première version',
  dek: 'La première version d’un logiciel en ligne n’a pas à tout faire. Elle doit faire une chose, bien, pour de vrais utilisateurs. Voici comment la délimiter.',
  date: '6 novembre 2026',
  author: 'Julien',
  img: '/images/fa463d74363266.png',
  imgAlt: 'Un loft de start-up à Paris, en pixel art',
  tldr: [
    'La première version répond à un seul problème, pour un seul type d’utilisateur.',
    'On écrit ce qui doit exister au lancement, et tout ce qui peut attendre.',
    'Une maquette cliquable se teste avant la moindre ligne de code.',
    'Comptes, droits et paiement se prévoient dès le départ, même simples.',
    'Après le lancement, ce sont les utilisateurs qui disent quoi construire ensuite.',
  ],
  sections: [
    {
      t: 'Un problème, un utilisateur',
      b: [
        'La tentation est de lancer un produit complet. Le risque : passer des mois à construire des fonctions que personne n’utilisera. Mieux vaut choisir le problème le plus douloureux de vos futurs clients, et le résoudre bien.',
        {
          tip: 'Essayez d’écrire en une phrase ce que fait votre produit, et pour qui. Si la phrase a besoin d’un « et », la première version en fait sans doute trop.',
          k: 'Le test',
        },
      ],
    },
    {
      t: 'Ce qui doit exister au lancement',
      b: [
        'On fait deux listes : ce sans quoi le produit ne sert à rien, et tout le reste. La première liste est la première version. La seconde est une réserve d’idées, qu’on trie plus tard avec les retours des utilisateurs.',
        {
          table: {
            head: ['Au lancement', 'Plus tard'],
            rows: [
              ['La fonction principale', 'Les fonctions secondaires'],
              ['Créer un compte et se connecter', 'Les équipes et les rôles avancés'],
              ['Payer, si le produit est payant', 'Les formules multiples et les codes promo'],
              ['Une aide simple', 'Le centre d’aide complet'],
            ],
          },
        },
      ],
    },
    {
      t: 'Tester avant de coder',
      b: [
        'Une maquette cliquable ressemble à l’application, sans en être une. Vos futurs utilisateurs la parcourent, et on voit tout de suite ce qu’ils comprennent, ce qui les bloque et ce qui leur manque.',
        'Corriger une maquette prend quelques heures. Corriger une application déjà développée prend des jours.',
      ],
    },
    {
      t: 'Les fondations à ne pas oublier',
      b: [
        {
          ul: [
            'Des comptes et des droits, même simples, pour pouvoir grandir sans tout refaire.',
            'Le paiement et les factures, avec une solution reconnue.',
            'Des sauvegardes et une surveillance dès la mise en ligne.',
            'Des données personnelles traitées conformément au RGPD.',
          ],
        },
        'Ces fondations se prévoient au départ. Les ajouter après coup coûte toujours plus cher.',
      ],
    },
    {
      t: 'Après le lancement',
      b: [
        'Une fois le produit en ligne, on regarde comment il est utilisé et on écoute ce que les utilisateurs demandent. La suite se construit à partir de ça, une amélioration à la fois.',
        {
          quote: '« La première version sert surtout à apprendre ce que doit être la deuxième. »',
        },
      ],
    },
  ],
  check: [
    'Je peux dire en une phrase ce que fait mon produit, et pour qui.',
    'J’ai séparé ce qui doit exister au lancement de ce qui peut attendre.',
    'Une maquette cliquable a été testée par de futurs utilisateurs.',
    'Comptes, paiement et sauvegardes sont prévus.',
    'Je sais comment je recueillerai les retours après le lancement.',
  ],
  faq: [
    {
      q: 'Combien de temps pour une première version ?',
      a: 'Cela dépend de la fonction principale. Une première version bien délimitée se compte en semaines ou en quelques mois, pas en années.',
    },
    {
      q: 'Le code nous appartient-il ?',
      a: 'Oui. Le code, les données et les accès sont à votre nom, pour qu’une future équipe puisse reprendre le produit.',
    },
  ],
  side: {
    k: 'SaaS',
    t: 'Un produit à lancer ?',
    d: 'Racontez-nous l’idée : on vous aide à délimiter la première version.',
    btn: 'Démarrer un projet',
  },
  cta: { t: 'Un produit à lancer ?', serif: 'Commençons petit, et bien.', btn: 'Démarrer un projet' },
  inside: ['Un problème, un utilisateur', 'Ce qui doit exister au lancement', 'Tester avant de coder'],
  related: ['application-tableur-ou-logiciel', 'espace-client', 'cahier-des-charges-refonte'],
}
export default a
