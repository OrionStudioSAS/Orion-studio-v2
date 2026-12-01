import type { Article } from '../types'

const a: Article = {
  slug: 'cahier-des-charges-refonte',
  k: 'methode',
  cat: 'Méthode',
  short: 'Le cahier des charges',
  title: 'Refonte de site : le cahier des charges en douze questions',
  dek: 'Pas besoin d’un document de quarante pages pour bien lancer une refonte. Douze questions suffisent, à condition d’y répondre honnêtement.',
  date: '14 octobre 2026',
  author: 'Julien',
  img: '/images/aee46e2ea20958.png',
  imgAlt: 'Une table de travail couverte de plans, devant une fenêtre ouverte, en pixel art',
  tldr: [
    'Un bon cahier des charges décrit des objectifs et des usages, pas une liste de fonctions copiée ailleurs.',
    'Commencez par ce qui ne marche pas aujourd’hui, chiffres à l’appui si vous les avez.',
    'Listez ce qu’il faut garder : pages qui rapportent, adresses bien référencées, contenus utiles.',
    'Donnez un budget et une date : un prestataire sérieux s’en sert pour vous proposer le bon périmètre.',
    'Deux à cinq pages bien remplies valent mieux qu’un document que personne ne lit.',
  ],
  sections: [
    {
      t: 'Pourquoi un cahier des charges court',
      b: [
        'Beaucoup de refontes démarrent par un long document rempli de fonctions : « un blog », « un formulaire », « une page équipe ». Le problème, c’est qu’il décrit des solutions avant d’avoir décrit le besoin. Un cahier des charges utile répond d’abord à une question : qu’est-ce que le nouveau site doit changer pour votre activité ?',
        'Les douze questions qui suivent tiennent sur quelques pages. Elles suffisent pour obtenir des devis comparables, et pour que le prestataire comprenne vraiment ce que vous attendez.',
      ],
    },
    {
      t: 'Le point de départ (questions 1 à 3)',
      b: [
        { h3: '1. Pourquoi refaire le site maintenant ?' },
        'Un site daté, des demandes qui ne viennent plus, une nouvelle offre, un site impossible à modifier : la raison de départ guide tout le reste. Écrivez-la en une phrase.',
        { h3: '2. Qu’est-ce qui ne marche pas aujourd’hui ?' },
        'Soyez précis : « on ne peut pas mettre à jour les tarifs sans appeler l’agence », « le site est lent sur téléphone », « personne ne remplit le formulaire ». Si vous avez des statistiques (visites, demandes, ventes), joignez-les.',
        { h3: '3. Qu’est-ce qui marche et qu’il faut garder ?' },
        'Certaines pages font venir des visiteurs depuis Google, certains textes convertissent bien. Listez-les : une refonte qui casse ce qui fonctionne fait perdre des mois.',
      ],
    },
    {
      t: 'Vos visiteurs et vos objectifs (questions 4 à 6)',
      b: [
        { h3: '4. Qui doit venir sur le site ?' },
        'Décrivez deux ou trois profils de visiteurs : ce qu’ils cherchent, d’où ils arrivent, sur quel appareil. Un golf parle à des membres et à des joueurs de passage ; un cabinet, à des particuliers et à des entreprises.',
        { h3: '5. Qu’est-ce qu’ils doivent pouvoir faire ?' },
        'Demander un devis, réserver, acheter, télécharger un document, trouver un numéro de téléphone. Classez ces actions par importance : c’est elle qui décidera de la place de chaque bouton.',
        { h3: '6. Comment saurez-vous que la refonte a réussi ?' },
        'Choisissez un ou deux indicateurs : nombre de demandes par mois, ventes en ligne, appels, temps gagné par votre équipe. Sans indicateur, impossible de juger le résultat.',
        {
          quote:
            '« Un objectif mesurable vaut mieux que dix fonctions. Il permet de trancher chaque fois qu’on hésite. »',
        },
      ],
    },
    {
      t: 'Le contenu et les fonctions (questions 7 à 9)',
      b: [
        { h3: '7. Quels contenus existent, et qui écrit les nouveaux ?' },
        'Textes, photos, vidéos, références clients : faites l’inventaire. Indiquez aussi qui rédigera ce qui manque. C’est souvent ce point qui retarde un projet, bien plus que le développement.',
        { h3: '8. Quelles fonctions sont indispensables ?' },
        'Séparez ce qui est nécessaire au lancement de ce qui peut venir plus tard. Une première version plus simple, mise en ligne à temps, vaut mieux qu’un site parfait qui n’arrive jamais.',
        { h3: '9. Avec quels outils le site doit-il communiquer ?' },
        'CRM, logiciel de réservation, facturation, newsletter, caisse : chaque connexion a un coût et un délai. Les lister dès le départ évite les mauvaises surprises.',
      ],
    },
    {
      t: 'Les contraintes (questions 10 à 12)',
      b: [
        { h3: '10. Qui va gérer le site au quotidien ?' },
        'Une personne à l’accueil, le dirigeant, une équipe marketing ? La réponse change la façon de concevoir l’administration du site.',
        { h3: '11. Quel est le budget ?' },
        'Donner une fourchette n’est pas se faire avoir : c’est permettre au prestataire de vous proposer le périmètre adapté, au lieu de deviner. Pensez aussi au budget annuel (hébergement, maintenance, évolutions).',
        { h3: '12. Quelle est la date, et pourquoi ?' },
        'Un salon, une saison, le lancement d’une offre : une date avec une raison aide à prioriser. Une date sans raison est souvent repoussée.',
      ],
    },
    {
      t: 'Ce qu’on peut laisser au prestataire',
      b: [
        'Vous n’avez pas à choisir la technologie, à dessiner les pages ou à décider de l’arborescence finale. C’est le travail du prestataire de vous les proposer, à partir de vos réponses. Méfiez-vous d’un devis qui ne pose aucune question sur vos objectifs : il chiffre un site, pas votre projet.',
        {
          tip: 'Pensez à la reprise du référencement : la liste des anciennes adresses et leurs redirections vers les nouvelles pages doit faire partie du projet.',
          k: 'Souvent oublié',
        },
      ],
    },
  ],
  check: [
    'La raison de la refonte tient en une phrase.',
    'J’ai listé ce qui ne marche pas, et ce qui marche.',
    'J’ai décrit deux ou trois profils de visiteurs.',
    'J’ai classé les actions attendues par importance.',
    'J’ai choisi un ou deux indicateurs de réussite.',
    'Je sais qui rédige les contenus manquants.',
    'J’ai donné une fourchette de budget et une date.',
  ],
  faq: [
    {
      q: 'Faut-il un cahier des charges pour un petit site ?',
      a: 'Oui, mais court. Même une page avec les réponses aux douze questions suffit à obtenir des devis comparables et à éviter les malentendus.',
    },
    {
      q: 'Dois-je donner mon budget dès le premier échange ?',
      a: 'C’est recommandé. Une fourchette permet de vous proposer ce qui est réaliste, plutôt qu’un projet idéal hors de portée ou un site au rabais.',
    },
    {
      q: 'Combien de devis demander ?',
      a: 'Deux ou trois suffisent. Au-delà, on passe plus de temps à comparer qu’à avancer. Comparez surtout la compréhension de votre besoin, pas seulement le prix.',
    },
  ],
  side: {
    k: 'Premier échange',
    t: 'Vos douze réponses sont prêtes ?',
    d: 'Envoyez-les nous : on vous répond avec une proposition claire et un planning, sans engagement.',
    btn: 'Démarrer un projet',
  },
  cta: { t: 'Une refonte en vue ?', serif: 'Commençons par vos douze réponses.', btn: 'Démarrer un projet' },
  inside: ['Douze questions à copier', 'Ce qu’on peut déléguer', 'Une checklist en 7 points'],
  related: ['shopify-webflow-ou-sur-mesure', 'vitesse-de-site', 'independants-pages-indispensables'],
}
export default a
