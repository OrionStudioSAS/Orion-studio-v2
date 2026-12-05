/** Les ouvertures des pages expertises, reprises des pages d'origine. */
export type Hero = {
  crumb: string
  a: string
  b: string
  lead: string
  img: string
  alt: string
  capt: string
  cta: { t: string; serif: string } | null
}

export const EXPERTISES_HERO: Record<string, Hero> = {
  'site-internet': {
    crumb: 'Expertises / Site internet',
    a: 'Création de site internet',
    b: 'qui travaille pour votre entreprise.',
    lead: 'Site vitrine, site dynamique, site concept ou boutique en ligne : on conçoit, on code et on met en ligne le site qui correspond à ce que vous devez faire en ligne, rapide, simple à mettre à jour et pensé pour faire venir des demandes. Votre site est référencé sur Google et par les IA.',
    img: '/images/823b3a1053ce98.png',
    alt: '',
    capt: 'Une villa sur la Riviera, 18 h 30',
    cta: null,
  },
  'site-vitrine': {
    crumb: 'Expertises / Site internet / Site vitrine',
    a: 'Site vitrine',
    b: 'qui présente bien et fait venir des demandes.',
    lead: 'Artisans, cabinets, commerces, indépendants : vos services, vos réalisations et vos avis présentés clairement, un formulaire qui pose les bonnes questions, et un site que vous mettez à jour vous-même. Votre site est référencé sur Google et par les IA.',
    img: '/images/0c766d5f03172d.png',
    alt: '',
    capt: 'L’atelier ouvre ses portes, 8 h',
    cta: null,
  },
  'site-dynamique': {
    crumb: 'Expertises / Site internet / Site dynamique',
    a: 'Site dynamique',
    b: 'que votre équipe fait vivre chaque jour.',
    lead: 'Blog, réservation, espace client ou espace membres : un site relié à un back-office, où vos contenus et vos demandes se gèrent sans nous appeler. Votre site est référencé sur Google et par les IA.',
    img: '/images/292b03574ca10b.png',
    alt: '',
    capt: 'L’atelier d’expédition, 10 h',
    cta: {
      t: 'Et si votre site',
      serif: 'prenait les commandes à votre place ?',
    },
  },
  'site-concept': {
    crumb: 'Expertises / Site internet / Site concept',
    a: 'Site concept',
    b: 'pour une marque qu’on n’oublie pas.',
    lead: 'Lancement, nouvelle marque, campagne : un site pensé comme une expérience, avec une direction artistique forte, des animations et un récit qui se déroule au scroll. Une seule page suffit parfois. Votre site est référencé sur Google et par les IA.',
    img: '/images/125257b1101030.png',
    alt: '',
    capt: 'L’observatoire, 22 h',
    cta: {
      t: 'Un lancement en vue ?',
      serif: 'Racontons-le en grand.',
    },
  },
  'e-commerce': {
    crumb: 'Expertises / E-commerce',
    a: 'Site e-commerce',
    b: 'sur Shopify, simple à gérer au quotidien.',
    lead: 'Fiches produits claires, panier fluide, paiement sans friction : une boutique sur mesure que vous gérez vous-même. Elle est référencée sur Google et par les IA.',
    img: '/images/20caaf15c9d1a8.png',
    alt: '',
    capt: 'L’atelier d’expédition, 10 h',
    cta: {
      t: 'Et si votre site',
      serif: 'prenait les commandes à votre place ?',
    },
  },
  'developpement-applications': {
    crumb: 'Expertises / Développement d’applications',
    a: 'Développement d’applications web',
    b: 'taillées pour votre métier.',
    lead: 'Espaces clients, outils internes, back-offices, plateformes SaaS : on développe des applications web robustes, agréables à utiliser et faciles à faire évoluer.',
    img: '/images/0b3671704f979c.png',
    alt: '',
    capt: 'L’atelier de l’horloger, 15 h',
    cta: {
      t: 'Un outil métier en tête ?',
      serif: 'Dessinons-le ensemble.',
    },
  },
  'configurateur-3d': {
    crumb: 'Expertises / Configurateur 3D',
    a: 'Configurateur 3D',
    b: 'vos clients composent, voient et commandent.',
    lead: 'Vos clients choisissent les options de votre produit, le voient en 3D et suivent le prix en direct. À la fin, vous recevez une commande ou une demande de devis complète.',
    img: '/images/cabd38389825fd.png',
    alt: '',
    capt: 'Stand-ING, en pixels',
    cta: {
      t: 'Un produit à faire configurer ?',
      serif: 'Montrons-le en 3D.',
    },
  },
  saas: {
    crumb: 'Expertises / SaaS',
    a: 'Votre logiciel en ligne,',
    b: 'de la première version au lancement.',
    lead: 'Comptes utilisateurs, abonnements, tableaux de bord : on conçoit et on développe votre logiciel en ligne, prêt à accueillir vos premiers clients et à grandir avec eux.',
    img: '/images/2c63fe08cd774a.png',
    alt: '',
    capt: 'Stand-ING, en pixels',
    cta: {
      t: 'Un produit à lancer ?',
      serif: 'Construisons-le ensemble.',
    },
  },
  seo: {
    crumb: 'Expertises / SEO',
    a: 'Référencement naturel (SEO)',
    b: 'pour être trouvé au bon moment.',
    lead: 'Audit, SEO technique, contenus et référencement local : on fait remonter votre site sur les recherches qui amènent de vrais clients, pas seulement du trafic.',
    img: '/images/c4883e4acec6de.png',
    alt: '',
    capt: 'Le phare guide les bateaux, 20 h',
    cta: {
      t: 'Vos clients vous cherchent déjà.',
      serif: 'Faisons en sorte qu’ils vous trouvent.',
    },
  },
  geo: {
    crumb: 'Expertises / GEO',
    a: 'GEO : être cité',
    b: 'par ChatGPT, Perplexity et Google.',
    lead: 'Vos clients posent désormais leurs questions aux IA. On structure votre site et vos contenus pour que votre marque apparaisse, et soit citée, dans leurs réponses.',
    img: '/images/f218e6edb91810.png',
    alt: '',
    capt: 'La grande bibliothèque, 21 h',
    cta: {
      t: 'Demain, vos clients demanderont à une IA.',
      serif: 'Soyez dans la réponse.',
    },
  },
  sea: {
    crumb: 'Expertises / SEA',
    a: 'Campagnes SEA',
    b: 'pilotées au nombre de contacts.',
    lead: 'Search, Performance Max, campagnes locales : on construit et on pilote vos campagnes pour qu’elles génèrent des demandes, avec des pages d’atterrissage qui convertissent.',
    img: '/images/17166791ed4c03.png',
    alt: '',
    capt: 'Jour de marché sur le port, 9 h',
    cta: {
      t: 'Vos annonces dépensent déjà.',
      serif: 'Faisons-les rapporter.',
    },
  },
  automatisations: {
    crumb: 'Expertises / Automatisations',
    a: 'Automatisez vos tâches répétitives,',
    b: 'payez sur les heures gagnées.',
    lead: 'On commence par une demi-journée dans vos locaux, offerte, pour observer vos process et repérer ce qui peut tourner tout seul. Ensuite, notre rémunération est calculée sur les heures que ces automatisations font gagner à vos équipes.',
    img: '/images/71429f3644f5e0.png',
    alt: 'Moulin à eau en pixel art, qui tourne tout seul',
    capt: 'Le moulin tourne tout seul, 11 h — Orion veille',
    cta: {
      t: 'Combien d’heures perdez-vous',
      serif: 'chaque semaine ? On vient les compter.',
    },
  },
}
