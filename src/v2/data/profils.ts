import type { Cell } from '../Briques'

/** Contenu des pages « Pour qui ? » (secteurs et profils), repris des pages d'origine. */
export type Cas = {
  name: string
  tag: string
  desc: string
  quote: string
  url: string
  to: string
  href: string
  shots: { src: string; c: string }[]
  does: string[]
  results: string
}
export type Profil = {
  crumb: string
  a: string
  b: string
  lead: string
  img: string
  alt: string
  capt: string
  /** la seconde ligne de la bannière, en couleur */
  sub?: string
  ocs: { t: string; d: string }[]
  cells: Cell[]
  cas: Cas | null
  faq: { q: string; a: string }[]
  cta: { t: string; serif: string }
}

export const PROFILS: Record<string, Profil> = {
  boulangeries: {
    crumb: 'Pour qui ? / Boulangeries',
    a: 'Site internet pour boulangeries',
    b: 'qui donne faim avant l’ouverture.',
    lead: 'Boulangeries, pâtisseries, traiteurs : vos horaires toujours justes, les commandes de gâteaux et le retrait en boutique, sur un site que vous mettez à jour depuis votre téléphone.',
    img: '/images/d4351dc1e41ec8.png',
    alt: 'Un fournil de boulangerie au petit matin, en pixel art',
    capt: 'Le fournil, avant l’ouverture',
    ocs: [
      {
        t: 'Des horaires toujours justes',
        d: 'Congés, jours fériés, fermetures exceptionnelles : vous les changez en une minute depuis votre téléphone.',
      },
      {
        t: 'Les commandes sans le téléphone qui sonne',
        d: 'Gâteaux, pièces montées, plateaux : vos clients commandent en ligne, avec la date de retrait.',
      },
      {
        t: 'Trouvée par le quartier',
        d: 'Une fiche Google soignée et un site qui répond à « boulangerie près de chez moi ».',
      },
    ],
    cells: [
      {
        t: 'Vitrine de la boutique',
        d: 'Vos pains, vos pâtisseries et vos spécialités, en photos. Ici, le site du Moulin de Balme.',
        kind: 'shot',
        src: '/images/87791a3fdc31ca.jpg',
        url: 'moulin-de-balme.fr',
      },
      {
        t: 'Commande de gâteaux',
        d: 'Parfum, nombre de parts, date de retrait : tout est demandé dès la commande.',
        kind: 'form',
        h: 'Commander un gâteau',
        fields: [
          ['Gâteau', 'Fraisier'],
          ['Parts', '8'],
          ['Retrait', 'Samedi'],
          ['Message', 'Joyeux anniversaire'],
        ],
        cta: 'Valider la commande',
      },
      {
        t: 'Retrait en boutique',
        d: 'Vos clients choisissent un créneau, vous préparez à l’avance.',
        kind: 'slots',
        h: 'Retrait · samedi',
        slots: [
          ['7:30', 'off'],
          ['8:00', ''],
          ['8:30', 'on'],
          ['9:00', 'off'],
          ['9:30', ''],
          ['10:00', ''],
        ],
        cta: 'Choisir ce créneau',
      },
      {
        t: 'Horaires & fermetures',
        d: 'Modifiés depuis votre téléphone, affichés partout sur le site.',
        kind: 'list',
        h: 'Horaires',
        rows: [
          ['Mardi – samedi', '6:30 – 19:30'],
          ['Dimanche', '7:00 – 13:00'],
          ['Lundi', 'Fermé'],
        ],
      },
      {
        t: 'Fiche Google',
        d: 'Horaires, photos et itinéraire à jour sur Google.',
        kind: 'gbp',
        n: 'Votre boulangerie',
        m: 'Boulangerie · Ouvert · ferme à 19 h 30',
      },
      {
        t: 'SEO local',
        d: 'Être trouvée sur « boulangerie + votre quartier ».',
        kind: 'serp',
        q: 'boulangerie paris 11',
        u: 'votre-boulangerie.fr',
        title: '',
        desc: 'Pains, viennoiseries et gâteaux sur commande. Retrait en boutique.',
      },
    ],
    cas: {
      name: 'Le Moulin de Balme.',
      tag: 'Boulangerie · Site + click & collect · Brive-la-Gaillarde',
      desc: 'La boulangerie de Stéphane et Tomoko Reinat, à Brive-la-Gaillarde : pains au levain, farines anciennes, et un site qui prend les commandes la veille.',
      quote: 'Le pain de Brive, commandé la veille et retiré à la sortie du four.',
      url: 'moulin-de-balme.fr',
      to: '/realisations/moulin-de-balme',
      href: 'https://www.moulin-de-balme.fr/',
      shots: [
        {
          src: '/images/ce971a6eeb6bd1.jpg',
          c: '',
        },
        {
          src: '/images/87791a3fdc31ca.jpg',
          c: 'Sortie du four : les produits phares, ajoutés au panier en un geste.',
        },
        {
          src: '/images/501c118b126979.jpg',
          c: 'Le Moulin® : l’histoire de Stéphane et Tomoko, de Tokyo à Brive.',
        },
        {
          src: '/images/26e35bfa563679.jpg',
          c: 'Cette semaine : la carte du four et les horaires, jour par jour.',
        },
      ],
      does: [
        'Click & collect : commande avant 14 h, retrait dès 7 h le lendemain',
        'Compte à rebours jusqu’à la clôture des commandes',
        'Boutique en ligne : panier, recherche, meilleures ventes',
        '« Cette semaine » : les pains qui sortent du four, jour par jour',
        'L’histoire de la maison, de Tokyo à Brive',
      ],
      results:
        'Les chiffres (commandes en ligne, retraits, fréquentation) seront publiés avec l’accord de la boulangerie.',
    },
    faq: [
      {
        q: 'Combien coûte un site pour une boulangerie ?',
        a: 'Chaque projet est chiffré sur devis après un premier échange, gratuit et sans engagement. Le prix dépend du nombre de pages et des fonctionnalités (commande de gâteaux, retrait en boutique).',
      },
      {
        q: 'Combien de temps pour être en ligne ?',
        a: 'Un site vitrine prend en moyenne 4 à 8 semaines, selon sa complexité et le rythme des échanges. Des fonctionnalités sur mesure demandent davantage : le planning est fixé dans le devis.',
      },
      {
        q: 'Pourrai-je modifier mes horaires et mes produits moi-même ?',
        a: 'Oui. On vous livre un back-office adapté et on vous forme à son utilisation. Horaires, fermetures, produits et actualités se modifient sans connaissances techniques.',
      },
      {
        q: 'Pouvez-vous connecter notre caisse ou notre outil de commande ?',
        a: 'Oui, si l’outil le permet : la connexion (API, widget ou export) est vérifiée au cadrage, avant le devis.',
      },
    ],
    cta: {
      t: 'Et si votre site devenait',
      serif: 'la vitrine de votre boulangerie ?',
    },
  },
  restaurants: {
    crumb: 'Pour qui ? / Restaurants',
    a: 'Site internet pour restaurants',
    b: 'qui remplit les tables.',
    lead: 'Restaurants, bistrots, bars à vin : votre carte à jour, la réservation en ligne et les demandes de groupes, sur un site rapide sur téléphone, là où vos clients choisissent où dîner.',
    img: '/images/842065464d1d1d.png',
    alt: 'Une salle de bistrot avant le service, en pixel art',
    capt: 'La salle, avant le service du soir',
    ocs: [
      {
        t: 'Des réservations à toute heure',
        d: 'Vos clients réservent en ligne, même pendant le service, quand personne ne peut décrocher.',
      },
      {
        t: 'Une carte toujours à jour',
        d: 'Plat du jour, menu de saison, allergènes : vous modifiez la carte vous-même, en quelques secondes.',
      },
      {
        t: 'Les groupes et privatisations',
        d: 'Un formulaire qui pose les bonnes questions : date, nombre de couverts, occasion.',
      },
    ],
    cells: [
      {
        t: 'Réservation de table',
        d: 'Date, heure, nombre de couverts : en trois touches.',
        kind: 'slots',
        h: 'Mardi soir · 2 couverts',
        slots: [
          ['19:00', ''],
          ['19:30', ''],
          ['20:00', 'off'],
          ['20:30', 'on'],
          ['21:00', 'off'],
          ['21:30', ''],
        ],
        cta: 'Réserver la table',
      },
      {
        t: 'Carte & menus',
        d: 'Plats et allergènes, modifiés depuis le back-office.',
        kind: 'list',
        h: 'Menu du jour',
        rows: [
          ['Velouté de potimarron', 'Entrée'],
          ['Filet de bar, fenouil', 'Plat'],
          ['Tarte fine aux pommes', 'Dessert'],
        ],
      },
      {
        t: 'Privatisation & groupes',
        d: 'Les demandes arrivent complètes, prêtes à chiffrer.',
        kind: 'form',
        h: 'Demande de groupe',
        fields: [
          ['Date', '12 décembre'],
          ['Couverts', '24'],
          ['Occasion', 'Repas d’équipe'],
          ['Formule', 'À définir'],
        ],
        cta: 'Envoyer la demande',
      },
      {
        t: 'Fiche Google',
        d: 'Horaires, menu et réservation accessibles depuis Google.',
        kind: 'gbp',
        n: 'Votre restaurant',
        m: 'Restaurant · Ouvert · service jusqu’à 22 h 30',
      },
      {
        t: 'SEO local',
        d: 'Être trouvé sur « restaurant + votre quartier ».',
        kind: 'serp',
        q: 'bistrot lyon 2',
        u: 'votre-restaurant.fr',
        title: '',
        desc: 'Menu du jour, carte des vins et réservation en ligne.',
      },
      {
        t: 'Cartes cadeaux',
        d: 'Offrir un dîner, directement depuis le site.',
        kind: 'form',
        h: 'Carte cadeau',
        fields: [
          ['Montant', 'Au choix'],
          ['Pour', 'Claire'],
          ['De la part de', 'Thomas'],
          ['Envoi', 'Par e-mail'],
        ],
        cta: 'Offrir',
      },
    ],
    cas: null,
    faq: [
      {
        q: 'Combien coûte un site pour un restaurant ?',
        a: 'Chaque projet est chiffré sur devis après un premier échange, gratuit et sans engagement. Le prix dépend du nombre de pages et des fonctionnalités (réservation en ligne, carte, cartes cadeaux).',
      },
      {
        q: 'Combien de temps pour être en ligne ?',
        a: 'Un site vitrine prend en moyenne 4 à 8 semaines, selon sa complexité et le rythme des échanges. Des fonctionnalités sur mesure demandent davantage : le planning est fixé dans le devis.',
      },
      {
        q: 'Pourrai-je modifier ma carte et mes menus moi-même ?',
        a: 'Oui. On vous livre un back-office adapté et on vous forme à son utilisation. Carte, menus, horaires et actualités se modifient sans connaissances techniques.',
      },
      {
        q: 'Pouvez-vous connecter notre outil de réservation ?',
        a: 'Oui, si l’outil le permet : la connexion (API, widget ou export) est vérifiée au cadrage, avant le devis.',
      },
    ],
    cta: {
      t: 'Et si votre site',
      serif: 'remplissait vos tables ?',
    },
  },
  associations: {
    crumb: 'Pour qui ? / Associations',
    a: 'Site internet pour associations',
    b: 'qui fait venir des membres.',
    lead: 'Associations sportives, culturelles, solidaires ou professionnelles : adhésions et dons en ligne, agenda des événements et espace membres, sur un site que vos bénévoles peuvent faire vivre.',
    img: '/images/edfaec668cf002.png',
    alt: 'Une salle des fêtes prête pour une assemblée, en pixel art',
    capt: 'La salle des fêtes, avant l’assemblée',
    ocs: [
      {
        t: 'Des adhésions sans paperasse',
        d: 'Bulletin, cotisation et confirmation : tout se fait en ligne, et arrive dans votre liste de membres.',
      },
      {
        t: 'Des événements qui se remplissent',
        d: 'Un agenda clair et des inscriptions en ligne, avec le nombre de places restantes.',
      },
      {
        t: 'Un site que les bénévoles font vivre',
        d: 'Actualités, photos, comptes rendus : chacun publie depuis un back-office simple.',
      },
    ],
    cells: [
      {
        t: 'Adhésion en ligne',
        d: 'Le bulletin et la cotisation en une seule étape.',
        kind: 'form',
        h: 'Adhérer',
        fields: [
          ['Formule', 'Adhésion annuelle'],
          ['Nom', 'Claire Martin'],
          ['E-mail', 'claire@…'],
          ['Paiement', 'Carte bancaire'],
        ],
        cta: 'Valider mon adhésion',
      },
      {
        t: 'Agenda & inscriptions',
        d: 'Chaque événement avec sa page et ses places.',
        kind: 'slots',
        h: 'Atelier du samedi',
        slots: [
          ['9:00', 'off'],
          ['10:30', ''],
          ['14:00', 'on'],
          ['15:30', 'off'],
        ],
        cta: 'S’inscrire',
      },
      {
        t: 'Dons en ligne',
        d: 'Un formulaire de don clair, en quelques clics.',
        kind: 'form',
        h: 'Faire un don',
        fields: [
          ['Montant', 'Au choix'],
          ['Fréquence', 'Ponctuel'],
          ['Nom', 'Thomas'],
          ['Confirmation', 'Par e-mail'],
        ],
        cta: 'Donner',
      },
      {
        t: 'Espace membres',
        d: 'Documents, comptes rendus et annuaire, réservés aux adhérents.',
        kind: 'list',
        h: 'Espace membres',
        rows: [
          ['Compte rendu de l’AG', 'PDF'],
          ['Planning des bénévoles', 'Mis à jour'],
          ['Annuaire', 'Réservé'],
        ],
      },
      {
        t: 'Lettre d’information',
        d: 'Les nouvelles de l’association, envoyées aux membres.',
        kind: 'flow',
        rows: [
          ['Nouvel article', 'Publié'],
          ['Lettre', 'Préparée'],
          ['Membres', 'Envoyée'],
        ],
      },
      {
        t: 'Suivi après lancement',
        d: 'Un interlocuteur qui répond, aussi aux questions des bénévoles.',
        kind: 'chat',
        rows: [
          ['me', 'Vous', 'Pouvez-vous ajouter la date du gala ?'],
          ['', 'Théo', 'C’est en ligne, avec les inscriptions.'],
        ],
      },
    ],
    cas: {
      name: 'Association des Entrepreneurs du Vexin.',
      tag: 'Association · Site + espace membres · Vexin',
      desc: 'Le réseau des chefs d’entreprise du Vexin : petits-déjeuners, afterworks, conférences et visites d’entreprises, avec un site pour présenter les membres et faire adhérer.',
      quote: '« Tout seul on va vite, ensemble on va loin » : un site à l’image du réseau.',
      url: 'association-ev.fr',
      to: '',
      href: 'https://association-ev.fr/',
      shots: [
        {
          src: '/images/f7f70ac67d2f8d.jpg',
          c: '',
        },
        {
          src: '/images/a3f2097a4f9879.jpg',
          c: 'Nos membres : chaque entrepreneur présenté, avec son entreprise.',
        },
        {
          src: '/images/b6a413e2267a48.jpg',
          c: 'Nos événements : les prochains rendez-vous du réseau.',
        },
        {
          src: '/images/388ec2a8c02406.jpg',
          c: 'Les questions des futurs adhérents, avant de dire « J’adhère ».',
        },
      ],
      does: [
        'Présentation de l’association, de ses valeurs et de sa charte',
        'Annuaire des membres, avec une fiche par entrepreneur',
        'Agenda des événements, relié au blog',
        'Adhésion en ligne et espace membre (connexion, compte)',
        'FAQ pour les futurs adhérents',
      ],
      results: 'Les chiffres seront publiés avec l’accord du client.',
    },
    faq: [
      {
        q: 'Combien coûte un site pour une association ?',
        a: 'Chaque projet est chiffré sur devis après un premier échange, gratuit et sans engagement. Le prix dépend du nombre de pages et des fonctionnalités (adhésions, dons, inscriptions aux événements).',
      },
      {
        q: 'Combien de temps pour être en ligne ?',
        a: 'Un site vitrine prend en moyenne 4 à 8 semaines, selon sa complexité et le rythme des échanges. Des fonctionnalités sur mesure demandent davantage : le planning est fixé dans le devis.',
      },
      {
        q: 'Pourrai-je modifier l’agenda et les actualités moi-même ?',
        a: 'Oui. On vous livre un back-office adapté et on vous forme à son utilisation. Agenda, actualités, photos et documents se modifient sans connaissances techniques.',
      },
      {
        q: 'Pouvez-vous connecter notre outil de gestion des adhérents ?',
        a: 'Oui, si l’outil le permet : la connexion (API, widget ou export) est vérifiée au cadrage, avant le devis.',
      },
    ],
    cta: {
      t: 'Et si votre site',
      serif: 'faisait venir de nouveaux membres ?',
    },
  },
  artisans: {
    crumb: 'Pour qui ? / Artisans',
    a: 'Site internet pour artisans',
    b: 'qui remplit votre carnet de commandes.',
    lead: 'Plombiers, électriciens, menuisiers, peintres, paysagistes : vos chantiers en photos, une demande de devis claire et un site trouvé sur « votre métier + votre ville ».',
    img: '/images/adc62d737ddf91.png',
    alt: 'Le camion d’un artisan devant un chantier, en pixel art',
    capt: 'Le camion, avant le chantier',
    ocs: [
      {
        t: 'Des demandes de devis complètes',
        d: 'Type de travaux, photos, adresse, délai : vous rappelez en sachant déjà de quoi il s’agit.',
      },
      {
        t: 'Vos chantiers comme preuve',
        d: 'Des réalisations avant / après, ajoutées depuis votre téléphone en sortant du chantier.',
      },
      {
        t: 'Trouvé dans votre zone',
        d: 'Une page par service et par secteur d’intervention, pensée pour Google.',
      },
    ],
    cells: [
      {
        t: 'Demande de devis',
        d: 'Les bonnes questions dès la première demande.',
        kind: 'form',
        h: 'Demande de devis',
        fields: [
          ['Travaux', 'Salle de bains'],
          ['Ville', 'Nantes'],
          ['Délai', 'Printemps'],
          ['Photos', '3 ajoutées'],
        ],
        cta: 'Envoyer ma demande',
      },
      {
        t: 'Réalisations',
        d: 'Vos chantiers en photos, classés par type de travaux.',
        kind: 'list',
        h: 'Réalisations',
        rows: [
          ['Salle de bains, Nantes', 'Avant / après'],
          ['Terrasse bois, Rezé', 'Avant / après'],
          ['Cuisine, Saint-Herblain', 'Photos'],
        ],
      },
      {
        t: 'Zone d’intervention',
        d: 'Les villes que vous couvrez, chacune avec sa page.',
        kind: 'serp',
        q: 'plombier saint-herblain',
        u: 'votre-entreprise.fr',
        title: '',
        desc: 'Salles de bains, chauffage et dépannage dans l’agglomération nantaise.',
      },
      {
        t: 'Fiche Google',
        d: 'Votre fiche à jour, vos photos de chantier en avant.',
        kind: 'gbp',
        n: 'Votre entreprise',
        m: 'Plombier · Ouvert · ferme à 18 h',
      },
      {
        t: 'Automatisations',
        d: 'Chaque demande dans votre boîte mail et votre agenda, sans ressaisie.',
        kind: 'flow',
        rows: [
          ['Demande de devis', 'Reçue'],
          ['E-mail + agenda', 'Rappel créé'],
          ['Relance J+3', 'Automatique'],
        ],
      },
      {
        t: 'SEA',
        d: 'Des annonces locales quand vous voulez du travail rapidement.',
        kind: 'ad',
        u: 'votre-entreprise.fr',
        title: 'Plombier à Nantes — Salle de bains et chauffage',
        desc: 'Installation, rénovation et dépannage.',
        links: ['Demander un devis', 'Nos réalisations', 'Contact'],
      },
    ],
    cas: null,
    faq: [
      {
        q: 'Combien coûte un site pour un artisan ?',
        a: 'Chaque projet est chiffré sur devis après un premier échange, gratuit et sans engagement. Le prix dépend du nombre de pages et des fonctionnalités (demande de devis, réalisations, pages par ville).',
      },
      {
        q: 'Combien de temps pour être en ligne ?',
        a: 'Un site vitrine prend en moyenne 4 à 8 semaines, selon sa complexité et le rythme des échanges. Des fonctionnalités sur mesure demandent davantage : le planning est fixé dans le devis.',
      },
      {
        q: 'Pourrai-je modifier mes réalisations moi-même ?',
        a: 'Oui. On vous livre un back-office adapté et on vous forme à son utilisation. Réalisations, photos, services et actualités se modifient sans connaissances techniques.',
      },
      {
        q: 'Pouvez-vous connecter notre logiciel de devis ou notre agenda ?',
        a: 'Oui, si l’outil le permet : la connexion (API, widget ou export) est vérifiée au cadrage, avant le devis.',
      },
    ],
    cta: {
      t: 'Et si votre site',
      serif: 'remplissait votre carnet de commandes ?',
    },
  },
  'hotels-gites': {
    crumb: 'Pour qui ? / Hôtels & gîtes',
    a: 'Site internet pour hôtels et gîtes',
    b: 'qui donne envie de réserver en direct.',
    lead: 'Hôtels, chambres d’hôtes, gîtes et locations saisonnières : des photos qui font voyager, la réservation en direct à côté des plateformes, et un site dans la langue de vos voyageurs.',
    img: '/images/62ea6708aa2012.png',
    alt: 'Une chambre d’hôtes ouverte sur un jardin, en pixel art',
    capt: 'La chambre jardin, au petit-déjeuner',
    ocs: [
      {
        t: 'Plus de réservations en direct',
        d: 'Un parcours de réservation simple sur votre propre site, à côté des plateformes que vous utilisez déjà.',
      },
      {
        t: 'Des voyageurs qui se projettent',
        d: 'Chambres, environs, petit-déjeuner : de grandes photos et des informations pratiques claires.',
      },
      {
        t: 'Un site dans leur langue',
        d: 'Une version par langue, avec des adresses et des balises propres pour être trouvé à l’étranger.',
      },
    ],
    cells: [
      {
        t: 'Réservation en direct',
        d: 'Dates, chambre, voyageurs : en quelques écrans.',
        kind: 'form',
        h: 'Réserver',
        fields: [
          ['Arrivée', '14 juin'],
          ['Départ', '17 juin'],
          ['Voyageurs', '2 adultes'],
          ['Chambre', 'Vue jardin'],
        ],
        cta: 'Voir les disponibilités',
      },
      {
        t: 'Chambres',
        d: 'Chaque chambre avec sa page, ses photos et ses équipements.',
        kind: 'list',
        h: 'Nos chambres',
        rows: [
          ['Chambre jardin', '2 pers.'],
          ['Suite familiale', '4 pers.'],
          ['Studio', '2 pers.'],
        ],
      },
      {
        t: 'Site multilingue',
        d: 'Le français, l’anglais et les langues de vos voyageurs.',
        kind: 'list',
        h: 'Langue',
        rows: [
          ['Français', 'FR'],
          ['English', 'EN'],
          ['Deutsch', 'DE'],
        ],
      },
      {
        t: 'Fiche Google',
        d: 'Photos, itinéraire et lien de réservation sur Google.',
        kind: 'gbp',
        n: 'Votre établissement',
        m: 'Chambres d’hôtes · Arrivée à partir de 16 h',
      },
      {
        t: 'Connexion à vos outils',
        d: 'Votre logiciel de réservation relié au site. La connexion est vérifiée au cadrage, avant le devis.',
        kind: 'flow',
        rows: [
          ['Réservation sur le site', 'Nouvelle'],
          ['Votre logiciel', 'Synchronisé'],
          ['E-mail au voyageur', 'Envoyé'],
        ],
      },
      {
        t: 'Avant le séjour',
        d: 'Les informations pratiques envoyées au bon moment.',
        kind: 'chat',
        rows: [
          ['me', 'Voyageur', 'À quelle heure peut-on arriver ?'],
          ['', 'Accueil', 'À partir de 16 h. On vous envoie l’itinéraire la veille.'],
        ],
      },
    ],
    cas: null,
    faq: [
      {
        q: 'Combien coûte un site pour un hôtel ou un gîte ?',
        a: 'Chaque projet est chiffré sur devis après un premier échange, gratuit et sans engagement. Le prix dépend du nombre de pages et des fonctionnalités (réservation en direct, chambres, langues).',
      },
      {
        q: 'Combien de temps pour être en ligne ?',
        a: 'Un site vitrine prend en moyenne 4 à 8 semaines, selon sa complexité et le rythme des échanges. Des fonctionnalités sur mesure demandent davantage : le planning est fixé dans le devis.',
      },
      {
        q: 'Pourrai-je modifier mes chambres et mes photos moi-même ?',
        a: 'Oui. On vous livre un back-office adapté et on vous forme à son utilisation. Chambres, photos, informations pratiques et actualités se modifient sans connaissances techniques.',
      },
      {
        q: 'Pouvez-vous connecter notre logiciel de réservation ?',
        a: 'Oui, si l’outil le permet : la connexion (API, widget ou export) est vérifiée au cadrage, avant le devis.',
      },
    ],
    cta: {
      t: 'Et si votre site',
      serif: 'remplissait vos chambres en direct ?',
    },
  },
  coiffeurs: {
    crumb: 'Pour qui ? / Coiffeurs',
    a: 'Site internet pour coiffeurs',
    b: 'qui remplit l’agenda.',
    lead: 'Salons de coiffure, barbiers, instituts de beauté : la prise de rendez-vous en ligne, vos prestations à jour, et un site qui ressemble à votre salon.',
    img: '/images/2a83e4b33322ce.png',
    alt: 'Un salon de coiffure parisien, en pixel art',
    capt: 'Le salon, avant le premier rendez-vous',
    ocs: [
      {
        t: 'Un agenda qui se remplit',
        d: 'Vos clients réservent en ligne, à toute heure, sans appeler pendant que vous coupez.',
      },
      {
        t: 'Des prestations claires',
        d: 'Coupes, couleurs, soins : les durées affichées et mises à jour par vous.',
      },
      {
        t: 'Moins de rendez-vous oubliés',
        d: 'Un rappel envoyé automatiquement la veille.',
      },
    ],
    cells: [
      {
        t: 'Prise de rendez-vous',
        d: 'Prestation, coiffeur, créneau : en trois touches.',
        kind: 'slots',
        h: 'Coupe + brushing · 45 min',
        slots: [
          ['9:30', 'off'],
          ['10:15', ''],
          ['11:00', 'on'],
          ['14:00', 'off'],
          ['15:30', ''],
          ['16:15', ''],
        ],
        cta: 'Confirmer le rendez-vous',
      },
      {
        t: 'Prestations',
        d: 'Vos services et leurs durées, mis à jour par vous.',
        kind: 'list',
        h: 'Prestations',
        rows: [
          ['Coupe femme', '45 min'],
          ['Couleur', '1 h 30'],
          ['Barbe', '20 min'],
        ],
      },
      {
        t: 'Rappels automatiques',
        d: 'Un SMS ou un e-mail la veille du rendez-vous.',
        kind: 'chat',
        rows: [
          ['', 'Votre salon', 'Rappel : rendez-vous demain à 11 h.'],
          ['me', 'Cliente', 'Merci, à demain !'],
        ],
      },
      {
        t: 'Galerie',
        d: 'Vos réalisations et l’ambiance du salon en photos.',
        kind: 'site',
        url: 'votre-salon.fr',
      },
      {
        t: 'Fiche Google',
        d: 'Horaires et lien de réservation sur Google.',
        kind: 'gbp',
        n: 'Votre salon',
        m: 'Coiffeur · Ouvert · ferme à 19 h',
      },
      {
        t: 'SEO local',
        d: 'Être trouvé sur « coiffeur + votre quartier ».',
        kind: 'serp',
        q: 'coiffeur bordeaux chartrons',
        u: 'votre-salon.fr',
        title: '',
        desc: 'Coupes, couleurs et soins. Rendez-vous en ligne.',
      },
    ],
    cas: null,
    faq: [
      {
        q: 'Combien coûte un site pour un salon ?',
        a: 'Chaque projet est chiffré sur devis après un premier échange, gratuit et sans engagement. Le prix dépend du nombre de pages et des fonctionnalités (prise de rendez-vous, prestations, rappels).',
      },
      {
        q: 'Combien de temps pour être en ligne ?',
        a: 'Un site vitrine prend en moyenne 4 à 8 semaines, selon sa complexité et le rythme des échanges. Des fonctionnalités sur mesure demandent davantage : le planning est fixé dans le devis.',
      },
      {
        q: 'Pourrai-je modifier mes prestations et mes horaires moi-même ?',
        a: 'Oui. On vous livre un back-office adapté et on vous forme à son utilisation. Prestations, horaires, photos et actualités se modifient sans connaissances techniques.',
      },
      {
        q: 'Pouvez-vous connecter notre logiciel de rendez-vous ?',
        a: 'Oui, si l’outil le permet : la connexion (API, widget ou export) est vérifiée au cadrage, avant le devis.',
      },
    ],
    cta: {
      t: 'Et si votre site',
      serif: 'remplissait votre agenda ?',
    },
  },
  immobilier: {
    crumb: 'Pour qui ? / Immobilier',
    a: 'Site internet pour l’immobilier',
    b: 'qui fait rentrer des mandats.',
    lead: 'Agences indépendantes, réseaux, mandataires : vos annonces à jour sans double saisie, une demande d’estimation qui apporte des contacts vendeurs, et un site trouvé sur chaque quartier que vous couvrez.',
    img: '/images/697a463eb93c4a.png',
    alt: 'Une agence immobilière à Paris, en pixel art',
    capt: 'L’agence, en fin de journée',
    ocs: [
      {
        t: 'Des annonces toujours à jour',
        d: 'Vos biens publiés depuis votre logiciel de transaction, sans double saisie.',
      },
      {
        t: 'Des contacts vendeurs',
        d: 'Une demande d’estimation qui pose les bonnes questions et vous transmet le contact.',
      },
      {
        t: 'Présent sur chaque quartier',
        d: 'Des pages par ville et par quartier, pensées pour Google et pour vos futurs clients.',
      },
    ],
    cells: [
      {
        t: 'Annonces synchronisées',
        d: 'Votre logiciel relié au site. La connexion est vérifiée au cadrage, avant le devis.',
        kind: 'list',
        h: 'Biens en vente',
        rows: [
          ['Appartement T3', 'Nouveau'],
          ['Maison 5 pièces', 'Sous offre'],
          ['Studio', 'Vendu'],
        ],
      },
      {
        t: 'Demande d’estimation',
        d: 'Les demandes des vendeurs, complètes dès le premier contact.',
        kind: 'form',
        h: 'Faire estimer mon bien',
        fields: [
          ['Type', 'Appartement'],
          ['Pièces', '3'],
          ['Ville', 'Rennes'],
          ['Projet', 'Vendre'],
        ],
        cta: 'Être rappelé',
      },
      {
        t: 'Alertes acquéreurs',
        d: 'Les nouveaux biens envoyés aux acheteurs qui correspondent.',
        kind: 'flow',
        rows: [
          ['Nouveau bien', 'Publié'],
          ['Critères', 'Comparés'],
          ['Acquéreurs', 'Alertés'],
        ],
      },
      {
        t: 'SEO par quartier',
        d: 'Une page utile par secteur couvert.',
        kind: 'serp',
        q: 'agence immobilière rennes centre',
        u: 'votre-agence.fr',
        title: '',
        desc: 'Biens à vendre, estimation et repères sur le quartier.',
      },
      {
        t: 'Fiche Google',
        d: 'Votre agence visible sur Google, avec ses horaires.',
        kind: 'gbp',
        n: 'Votre agence',
        m: 'Agence immobilière · Ouvert · ferme à 19 h',
      },
      {
        t: 'SEA',
        d: 'Des annonces pour toucher les vendeurs de votre secteur.',
        kind: 'ad',
        u: 'votre-agence.fr',
        title: 'Vendre à Rennes — Faire estimer votre bien',
        desc: 'Une agence qui connaît votre quartier.',
        links: ['Faire estimer mon bien', 'Biens vendus', 'Contact'],
      },
    ],
    cas: null,
    faq: [
      {
        q: 'Combien coûte un site pour une agence immobilière ?',
        a: 'Chaque projet est chiffré sur devis après un premier échange, gratuit et sans engagement. Le prix dépend du nombre de pages et des fonctionnalités (annonces, estimation, pages par quartier).',
      },
      {
        q: 'Combien de temps pour être en ligne ?',
        a: 'Un site vitrine prend en moyenne 4 à 8 semaines, selon sa complexité et le rythme des échanges. Des fonctionnalités sur mesure demandent davantage : le planning est fixé dans le devis.',
      },
      {
        q: 'Pourrai-je modifier mes annonces et mes actualités moi-même ?',
        a: 'Oui. On vous livre un back-office adapté et on vous forme à son utilisation. Annonces, actualités, équipe et pages de quartier se modifient sans connaissances techniques.',
      },
      {
        q: 'Pouvez-vous connecter notre logiciel de transaction ?',
        a: 'Oui, si l’outil le permet : la connexion (API, widget ou export) est vérifiée au cadrage, avant le devis.',
      },
    ],
    cta: {
      t: 'Et si votre site',
      serif: 'vous apportait des mandats ?',
    },
  },
  'tpe-pme': {
    crumb: 'Pour qui ? / TPE & PME',
    a: 'Site internet pour TPE et PME',
    b: 'qui fait venir des demandes.',
    lead: 'Artisans, cabinets, commerces, entreprises de services : un site professionnel, rapide et bien référencé, que vous mettez à jour vous-même, sans y passer vos soirées.',
    img: '/images/39a74e2967868d.png',
    alt: 'Un atelier de menuiserie ouvert sur une rue de village, en pixel art',
    capt: 'Un bon artisan se recommande.',
    sub: 'Un bon site aussi.',
    ocs: [
      {
        t: 'Plus de demandes qualifiées',
        d: 'Un formulaire de devis qui pose les bonnes questions avant même le premier appel.',
      },
      {
        t: 'Une image professionnelle',
        d: 'Un site qui inspire confiance face à vos concurrents, sur ordinateur comme sur téléphone.',
      },
      {
        t: 'Du temps gagné',
        d: 'Des demandes triées, des relances automatiques et un site que vous modifiez seul.',
      },
    ],
    cells: [
      {
        t: 'Site vitrine sur mesure',
        d: 'Vos services, vos réalisations et vos avis, présentés clairement.',
        kind: 'site',
        url: 'votre-entreprise.fr',
      },
      {
        t: 'Formulaire de devis',
        d: 'Les bonnes questions posées dès la première demande.',
        kind: 'form',
        h: 'Demande de devis',
        fields: [
          ['Type de travaux', 'Fenêtres'],
          ['Ville', 'Nantes'],
          ['Délai souhaité', 'Printemps'],
          ['Budget', 'À préciser'],
        ],
        cta: 'Envoyer ma demande',
      },
      {
        t: 'Fiche Google & avis',
        d: 'Votre fiche optimisée et vos avis mis en avant sur le site.',
        kind: 'gbp',
        n: 'Votre entreprise',
        m: 'Artisan · Nantes · Ouvert jusqu’à 18 h',
      },
      {
        t: 'SEO local',
        d: 'Être trouvé sur « votre métier + votre ville ».',
        kind: 'serp',
        q: 'plombier nantes',
        u: 'votre-entreprise.fr',
        title: '',
        desc: 'Intervention rapide, devis gratuit, avis clients vérifiés.',
      },
      {
        t: 'Automatisations simples',
        d: 'Chaque demande dans votre boîte mail et votre agenda, sans ressaisie.',
        kind: 'flow',
        rows: [
          ['Formulaire de devis', 'Nouvelle demande'],
          ['E-mail + agenda', 'Rappel créé'],
          ['Relance J+3', 'Automatique'],
        ],
      },
      {
        t: 'Suivi après lancement',
        d: 'Un interlocuteur qui répond, et des évolutions quand vous en avez besoin.',
        kind: 'chat',
        rows: [
          ['me', 'Vous', 'Pouvez-vous ajouter notre nouveau chantier ?'],
          ['', 'Théo', 'C’est en ligne, avec les photos.'],
        ],
      },
    ],
    cas: {
      name: 'Housses Taxi.',
      tag: 'Fabricant · Site vitrine · Val-d’Oise',
      desc: 'Un atelier de Pierrelaye, dans le Val-d’Oise, qui fabrique des housses de sièges sur mesure pour les taxis, les VTC, les utilitaires et les vans, posées sur place par ses installateurs.',
      quote: 'Montrer le savoir-faire de l’atelier, et faire venir les rendez-vous.',
      url: 'houssestaxi.com',
      to: '/realisations/housses-taxi',
      href: 'https://www.houssestaxi.com/',
      shots: [
        {
          src: '/images/17eafb1d2deb75.jpg',
          c: '',
        },
        {
          src: '/images/1a94289d7d9cd0.jpg',
          c: 'Comment ça marche : rendez-vous, pose dans les locaux, départ avec un véhicule comme neuf.',
        },
        {
          src: '/images/0750102270d8d9.jpg',
          c: 'Les questions des chauffeurs, regroupées dans une FAQ claire.',
        },
      ],
      does: [
        'Présentation des housses par véhicule : taxi, VTC, utilitaire, van',
        'Le parcours client en trois étapes, du rendez-vous à la pose',
        'Prise de rendez-vous et coordonnées de l’atelier sur chaque page',
        'Pages « Notre histoire », « Nos marchés » et FAQ',
        'Version mobile soignée, pour les chauffeurs',
      ],
      results: 'Les chiffres seront publiés avec l’accord du client.',
    },
    faq: [
      {
        q: 'Combien coûte un site pour une TPE ou une PME ?',
        a: 'Le prix dépend du nombre de pages et des fonctionnalités (devis en ligne, prise de rendez-vous, espace client). On vous remet un devis ferme après un premier échange, sans engagement.',
      },
      {
        q: 'Pourrai-je modifier mon site moi-même ?',
        a: 'Oui. On vous livre un back-office adapté et on vous forme à son utilisation. Textes, images, pages et actualités se modifient sans connaissances techniques.',
      },
      {
        q: 'Le SEO est-il inclus dans la création de site ?',
        a: 'Oui. Un SEO complet (technique, contenus, suivi des positions) et un GEO complet (réponses claires, données structurées, suivi dans les IA) sont inclus dans le devis de chacun de nos clients.',
      },
      {
        q: 'Combien de temps pour être en ligne ?',
        a: 'Un site vitrine prend en moyenne 4 à 8 semaines, selon sa complexité et le rythme des échanges. Des fonctionnalités sur mesure demandent davantage : le planning est fixé dans le devis.',
      },
      {
        q: 'Proposez-vous un suivi après la mise en ligne ?',
        a: 'On reste disponibles pour les corrections et les questions. Vous pouvez ensuite choisir un suivi régulier (évolutions, SEO, maintenance) ou nous solliciter ponctuellement.',
      },
    ],
    cta: {
      t: 'Votre site devrait vous apporter des clients.',
      serif: 'Vérifions s’il le fait.',
    },
  },
  independants: {
    crumb: 'Pour qui ? / Indépendants',
    a: 'Site internet pour indépendants',
    b: 'lancé vite, sans rogner sur la qualité.',
    lead: 'Consultants, coachs, créatifs, artisans, professions libérales : une présence professionnelle, claire et bien référencée, lancée rapidement avec un budget maîtrisé.',
    img: '/images/83e4db5f4a715d.png',
    alt: 'Un bureau lumineux ouvert sur la mer, en pixel art',
    capt: 'Vous êtes seul à bord.',
    sub: 'Votre site travaille avec vous.',
    ocs: [
      {
        t: 'En ligne rapidement',
        d: 'Une méthode resserrée, des choix guidés : votre site est prêt sans des semaines d’allers-retours.',
      },
      {
        t: 'Crédible dès le premier clic',
        d: 'Une vraie identité, de vrais textes, une présentation qui vous ressemble.',
      },
      {
        t: 'Facile à faire vivre',
        d: 'Vous ajoutez une réalisation ou un article en quelques minutes.',
      },
    ],
    cells: [
      {
        t: 'Accueil & services',
        d: 'Qui vous êtes, ce que vous proposez, comment vous contacter.',
        kind: 'site',
        url: 'votre-nom.fr',
      },
      {
        t: 'Prise de rendez-vous',
        d: 'Vos clients réservent un créneau directement depuis le site.',
        kind: 'slots',
        h: 'Premier échange · 30 min',
        slots: [
          ['Lun 9:00', 'off'],
          ['Mar 10:30', ''],
          ['Mar 14:00', 'on'],
          ['Jeu 11:00', ''],
        ],
        cta: 'Confirmer le rendez-vous',
      },
      {
        t: 'Portfolio & réalisations',
        d: 'Vos projets mis en valeur, page par page.',
        kind: 'thumbs',
        imgs: ['/images/1547cebce5d492.png', '/images/204444271e8f06.png', '/images/b665a1ab308a17.png'],
      },
      {
        t: 'Fiche Google',
        d: 'Visible sur Google Maps, avec vos avis clients.',
        kind: 'gbp',
        n: 'Votre nom',
        m: 'Consultant · Nantes · Sur rendez-vous',
      },
      {
        t: 'Formulaire de contact',
        d: 'Court, clair, avec les bonnes questions.',
        kind: 'form',
        h: 'Parlons de votre projet',
        fields: [
          ['Nom', 'Claire Martin'],
          ['E-mail', 'claire@exemple.fr'],
          ['Besoin', 'Accompagnement'],
          ['Délai', 'Ce trimestre'],
        ],
        cta: 'Envoyer',
      },
      {
        t: 'Domaine & e-mail pro',
        d: 'Votre nom de domaine et une adresse e-mail à votre nom.',
        kind: 'list',
        h: 'Mise en route',
        rows: [
          ['votre-nom.fr', 'Réservé'],
          ['contact@votre-nom.fr', 'Actif'],
          ['Certificat HTTPS', 'Actif'],
          ['Mentions légales', 'En ligne'],
        ],
      },
    ],
    cas: {
      name: 'DATHY.',
      tag: 'AMO bâtiment & TP · Site vitrine · Vexin',
      desc: 'Deux associés, plus de 30 ans de terrain chacun, qui accompagnent communes et maîtres d’ouvrage en bâtiment et travaux publics, dans le Val-d’Oise et les Yvelines.',
      quote: 'Une identité de table à dessin, pour un métier de précision.',
      url: 'dathy.fr',
      to: '/realisations/dathy',
      href: '',
      shots: [
        {
          src: '/images/d6469bcda29f1a.jpg',
          c: '',
        },
        {
          src: '/images/f19dc14763e05b.jpg',
          c: 'De l’étude à la réception : à chaque étape, ce que le client a entre les mains.',
        },
        {
          src: '/images/61aa1aca5392f4.jpg',
          c: 'Voirie, réseaux, bâtiment, espaces extérieurs : une planche par domaine.',
        },
        {
          src: '/images/c350b0c0a4dbb1.jpg',
          c: 'Conseils et retours de terrain : les articles qui répondent aux communes.',
        },
      ],
      does: [
        'Une direction artistique « table à dessin » : planches au graphite et cartouche de plan en pied de page',
        'La méthode en six étapes, de l’étude à la réception, avec un exemple de livrable à chaque étape',
        'Une page par domaine : voirie, réseaux, bâtiment, espaces extérieurs',
        'Un blog et une FAQ pour répondre aux questions des communes',
        'Méga-menus et version mobile soignée',
      ],
      results: 'Les chiffres seront publiés avec l’accord du client.',
    },
    faq: [
      {
        q: 'Quel budget prévoir pour un site d’indépendant ?',
        a: 'On propose une approche resserrée pour les indépendants : moins de pages, des choix guidés, un périmètre clair. Le prix est fixé au devis après un premier échange de 30 minutes.',
      },
      {
        q: 'Combien de temps pour être en ligne ?',
        a: 'Un site vitrine prend en moyenne 4 à 8 semaines, selon sa complexité et le rythme des échanges. Des fonctionnalités sur mesure demandent davantage : le planning est fixé dans le devis.',
      },
      {
        q: 'Serai-je propriétaire de mon site et de mon nom de domaine ?',
        a: 'Oui. Le nom de domaine, les contenus et les accès sont à votre nom ; les conditions précises sur le code figurent dans le devis.',
      },
      {
        q: 'Pourrai-je modifier mon site moi-même ?',
        a: 'Oui. On vous livre un back-office adapté et on vous forme à son utilisation. Textes, images, pages et actualités se modifient sans connaissances techniques.',
      },
      {
        q: 'Pourrai-je faire évoluer mon site plus tard ?',
        a: 'On reste disponibles pour les corrections et les questions. Vous pouvez ensuite choisir un suivi régulier (évolutions, SEO, maintenance) ou nous solliciter ponctuellement.',
      },
    ],
    cta: {
      t: 'Votre activité mérite mieux qu’un profil sur une plateforme.',
      serif: 'Lançons votre site.',
    },
  },
  'marques-e-commerce': {
    crumb: 'Pour qui ? / Marques & e-commerçants',
    a: 'Agence e-commerce Shopify',
    b: 'pour les marques qui veulent grandir.',
    lead: 'Création et refonte de boutiques Shopify, fiches produits qui convertissent, intégrations logistiques et marketing : on construit la boutique, et les outils pour la faire grandir.',
    img: '/images/20caaf15c9d1a8.png',
    alt: 'Un atelier d’expédition avec des colis prêts à partir, en pixel art',
    capt: 'Chaque colis porte votre marque.',
    sub: 'Votre boutique aussi.',
    ocs: [
      {
        t: 'Plus de ventes',
        d: 'Des fiches produits claires, un panier fluide et un paiement sans friction.',
      },
      {
        t: 'Une boutique simple à gérer',
        d: 'Produits, stocks et commandes gérés au quotidien sans dépendre de nous.',
      },
      {
        t: 'Une marque qui se distingue',
        d: 'Un thème sur mesure, pas un modèle reconnu dès la page d’accueil.',
      },
    ],
    cells: [
      {
        t: 'Boutique Shopify sur mesure',
        d: 'Un thème dessiné pour votre marque et vos produits.',
        kind: 'site',
        url: 'votre-marque.fr',
      },
      {
        t: 'Fiches produits',
        d: 'Photos, variantes, avis et réassurance au bon endroit.',
        kind: 'shop',
        k: 'Épicerie · Bocaux',
        name: 'Soupe de potimarron',
        price: '6,90 €',
        cta: 'Ajouter au panier',
      },
      {
        t: 'Panier & paiement',
        d: 'Un tunnel court, des moyens de paiement adaptés à vos clients.',
        kind: 'cart',
        rows: [
          ['Coffret découverte', 'Quantité 2', '48,00 €'],
          ['Livraison', 'Point relais', 'Offerte'],
        ],
        cta: 'Commander',
      },
      {
        t: 'Abonnements & fidélité',
        d: 'Box, réassort automatique et programme de fidélité.',
        kind: 'list',
        h: 'Abonnement · Box mensuelle',
        rows: [
          ['Prochaine livraison', '5 décembre'],
          ['Produits choisis', '4'],
          ['Points fidélité', '320'],
        ],
      },
      {
        t: 'Intégrations',
        d: 'Logistique, avis, e-mailing et comptabilité reliés à Shopify.',
        kind: 'flow',
        rows: [
          ['Commande Shopify', 'Payée'],
          ['Logistique', 'Colis préparé'],
          ['E-mail + avis', 'Envoyés'],
        ],
      },
      {
        t: 'Optimisation (CRO)',
        d: 'Tests et ajustements mensuels pour vendre plus avec le même trafic.',
        kind: 'bars',
        h: 'Taux de conversion · tests successifs',
        bars: [46, 52, 50, 58, 60, 66, 64, 72, 78, 84],
      },
    ],
    cas: {
      name: 'Les Bocaux du Vexin.',
      tag: 'E-commerce · Shopify · Vexin',
      desc: 'Une conserverie du Vexin : des recettes artisanales et locales, prêtes en quelques minutes, livrées dans des bocaux consignés.',
      quote: 'Refondre la boutique Shopify, et donner faim dès la première page.',
      url: 'lesbocauxduvexin.fr',
      to: '',
      href: '',
      shots: [
        {
          src: '/images/4decbda594bb3c.jpg',
          c: '',
        },
        {
          src: '/images/d5e63f6f3b68a0.jpg',
          c: 'Les bocaux préférés, ajoutés au panier sans quitter la page.',
        },
        {
          src: '/images/724ec9d47d9598.jpg',
          c: 'Compose ta box : 6, 9 ou 12 bocaux, à son goût.',
        },
        {
          src: '/images/72072556a42d8b.jpg',
          c: 'La fiche produit : achat unique ou abonnement, en un geste.',
        },
      ],
      does: [
        'Refonte de la boutique Shopify sur le thème Ignite',
        'Les bocaux rangés par envie : apéro, entrées, plats, desserts',
        'Une box à composer soi-même : 6, 9 ou 12 bocaux',
        'Des fiches produit avec achat unique ou abonnement, ingrédients et allergènes',
        'Méga-menu, panier latéral et accès dédié aux professionnels',
      ],
      results: 'Les chiffres seront publiés avec l’accord du client.',
    },
    faq: [
      {
        q: 'Pourquoi choisir Shopify ?',
        a: 'Shopify gère pour vous l’hébergement, la sécurité et les paiements, et dispose d’un très large écosystème d’applications. C’est la base la plus sereine pour la plupart des marques ; on vous le dit franchement quand une autre solution convient mieux.',
      },
      {
        q: 'Reprenez-vous une boutique existante ?',
        a: 'Oui, après un audit. On vous dit franchement s’il vaut mieux le faire évoluer ou repartir de zéro, et pourquoi.',
      },
      {
        q: 'Combien coûte une boutique Shopify sur mesure ?',
        a: 'Chaque projet est chiffré sur devis après un premier échange, gratuit et sans engagement. Le prix dépend du nombre de pages et des fonctionnalités.',
      },
      {
        q: 'Proposez-vous un suivi après le lancement ?',
        a: 'On reste disponibles pour les corrections et les questions. Vous pouvez ensuite choisir un suivi régulier (évolutions, SEO, maintenance) ou nous solliciter ponctuellement.',
      },
    ],
    cta: {
      t: 'Votre boutique peut vendre plus.',
      serif: 'Regardons où ça bloque.',
    },
  },
  'start-up': {
    crumb: 'Pour qui ? / Start-up',
    a: 'Site internet pour start-up',
    b: 'qui fait comprendre votre produit.',
    lead: 'Start-up et jeunes entreprises innovantes : un site qui explique votre produit en quelques secondes, fait réserver des démos, et suit le rythme de vos versions. On développe aussi le produit, si vous en avez besoin.',
    img: '/images/fa463d74363266.png',
    alt: 'Un loft de start-up à Paris, en pixel art',
    capt: 'Le loft, la veille du lancement',
    ocs: [
      {
        t: 'Un produit compris en quelques secondes',
        d: 'Une promesse claire, de vrais écrans du produit et une démo : vos visiteurs comprennent ce que vous faites avant de quitter la page.',
      },
      {
        t: 'Des démos réservées, pas des visites perdues',
        d: 'Réservation de démo, essai ou liste d’attente : chaque page mène à une action que vous pouvez mesurer.',
      },
      {
        t: 'Un site qui suit vos versions',
        d: 'Fonctionnalités, tarifs, cas clients : vous les mettez à jour vous-même, au rythme de votre produit.',
      },
    ],
    cells: [
      {
        t: 'Page de lancement',
        d: 'La promesse, le produit en images et l’appel à l’action, sans détour.',
        kind: 'site',
        url: 'votre-startup.io',
      },
      {
        t: 'Réservation de démo',
        d: 'Un créneau choisi en deux clics, directement dans votre agenda.',
        kind: 'slots',
        h: 'Démo · 30 min',
        slots: [
          ['Lun 10:00', 'off'],
          ['Mar 11:00', ''],
          ['Mar 15:00', 'on'],
          ['Jeu 9:30', 'off'],
        ],
        cta: 'Réserver la démo',
      },
      {
        t: 'Simulateur de valeur',
        d: 'Le visiteur estime lui-même ce que votre produit lui apporte.',
        kind: 'form',
        h: 'Estimer mes gains',
        fields: [
          ['Équipe', '8 personnes'],
          ['Usage', 'Quotidien'],
          ['Secteur', 'Services'],
          ['Résultat', 'À l’écran'],
        ],
        cta: 'Voir l’estimation',
      },
      {
        t: 'Le produit lui-même',
        d: 'Application web, espace client, tableau de bord et intégrations, développés sur mesure.',
        kind: 'flow',
        rows: [
          ['Inscription', 'Nouveau compte'],
          ['Prise en main', 'Guidée'],
          ['Tableau de bord', 'Prêt'],
        ],
      },
      {
        t: 'SEO & GEO',
        d: 'Être trouvé sur votre catégorie de produit, et cité par les IA.',
        kind: 'serp',
        q: 'logiciel de planification équipe',
        u: 'votre-startup.io',
        title: '',
        desc: 'Essai et démo en ligne. Intégrations avec vos outils.',
      },
      {
        t: 'Mesure et itérations',
        d: 'Chaque page mesurée, pour savoir quoi améliorer à la version suivante.',
        kind: 'bars',
        h: 'Démos réservées',
        bars: [24, 30, 28, 38, 44, 52],
      },
    ],
    cas: {
      name: 'Swing Call.',
      tag: 'Start-up · Site produit · Golf',
      desc: 'Une start-up qui donne aux golfs un agent IA téléphonique : il répond aux appels 24 h/24, gère les réservations de départs et se synchronise avec le logiciel du club.',
      quote: 'Expliquer une technologie invisible, et faire réserver des démos.',
      url: 'swingcall.fr',
      to: '/realisations/swing-call',
      href: 'https://swingcall.fr/',
      shots: [
        {
          src: '/images/a4c19bfe3dd683.jpg',
          c: '',
        },
        {
          src: '/images/4cf5bf86b9cc95.jpg',
          c: 'L’écosystème : voix, interface joueur, synchronisation avec PrimaGolf, pilotage.',
        },
        {
          src: '/images/963bfca0d8ace4.jpg',
          c: 'Deux produits, un choix clair : tout le standard, ou seulement les appels manqués.',
        },
        {
          src: '/images/aed2fb5d579eb8.jpg',
          c: 'Une suite compatible avec les outils du club, présentée en un coup d’œil.',
        },
      ],
      does: [
        'Une page produit qui raconte l’appel, de la sonnerie au départ du trou n° 1',
        'Les deux produits présentés côte à côte : agent IA autonome et appels récupérés',
        'Une démo audio pour entendre l’assistant répondre',
        'Un calculateur des revenus récupérés sur les appels manqués',
        'La réservation de démo sur chaque page',
      ],
      results: 'Les chiffres seront publiés avec l’accord du client.',
    },
    faq: [
      {
        q: 'Combien coûte un site pour une start-up ?',
        a: 'Chaque projet est chiffré sur devis après un premier échange, gratuit et sans engagement. Le prix dépend du nombre de pages et des fonctionnalités.',
      },
      {
        q: 'Combien de temps pour être en ligne ?',
        a: 'Un site vitrine prend en moyenne 4 à 8 semaines, selon sa complexité et le rythme des échanges. Des fonctionnalités sur mesure demandent davantage : le planning est fixé dans le devis.',
      },
      {
        q: 'Pouvez-vous développer notre produit, pas seulement le site ?',
        a: 'Oui. On développe aussi des applications web sur mesure (Next.js, React) : espaces clients, outils métiers et SaaS, en plus du site.',
      },
      {
        q: 'Pourrai-je modifier mon site moi-même ?',
        a: 'Oui. On vous livre un back-office adapté et on vous forme à son utilisation. Textes, images, pages et actualités se modifient sans connaissances techniques.',
      },
    ],
    cta: {
      t: 'Votre produit mérite',
      serif: 'un site à sa hauteur.',
    },
  },
  golf: {
    crumb: 'Pour qui ? / Golfs',
    a: 'Votre golf mérite une expérience digitale',
    b: 'à la hauteur de son parcours.',
    lead: 'Nous concevons des sites internet sur mesure pour les golfs : une image premium, des réservations facilitées et des outils pensés pour les équipes comme pour les joueurs.',
    img: '/images/19687123837f56.png',
    alt: 'Parcours de golf en Provence au crépuscule, en pixel art',
    capt: 'Orion se lève sur le green du 18.',
    sub: 'Vos joueurs réservent déjà le prochain départ.',
    ocs: [
      {
        t: 'Sites internet',
        d: 'Création, refonte UX/UI, expérience mobile, référencement naturel.',
      },
      {
        t: 'E-commerce',
        d: 'Proshops en ligne, vente de produits, cartes cadeaux et expériences.',
      },
      {
        t: 'Vos outils, un seul écosystème',
        d: 'Connectez votre site aux outils que vous utilisez déjà. Pas de double saisie pour l’accueil, pas de parcours cassé pour les joueurs.',
      },
    ],
    cells: [
      {
        t: 'Réservation de départs',
        d: 'Réserver en ligne ou par téléphone, depuis n’importe quelle page du site.',
        kind: 'shot',
        src: '/images/8c9e1b90dcf458.jpg',
        url: 'Menu « Réserver un départ »',
      },
      {
        t: 'Le parcours',
        d: 'Le parcours présenté comme il le mérite : chiffres clés, architecte, visite en images.',
        kind: 'shot',
        src: '/images/7a925e15ecb2e0.jpg',
        url: 'Site · Le parcours',
      },
      {
        t: 'Tarifs & green fees',
        d: 'Green fees, carnets et abonnements, toujours à jour : c’est l’accueil qui les gère.',
        kind: 'shot',
        src: '/images/64525d51033540.jpg',
        url: 'Site · Tarifs & abonnements',
      },
      {
        t: 'Compétitions & résultats',
        d: 'Résultats importés, classement vérifié, publication en un clic.',
        kind: 'shot',
        src: '/images/5b81411ff7e76f.jpg',
        url: 'Back-office · Résultats',
      },
      {
        t: 'État du parcours & bandeau',
        d: 'Ouverture, voiturettes, practice, restaurant : l’accueil met à jour, le site suit.',
        kind: 'shot',
        src: '/images/640db08a1fe9fc.jpg',
        url: 'Back-office · Statut & bandeau',
      },
      {
        t: 'Pop-up marketing',
        d: 'Stages, événements, offres du moment : une pop-up pilotée depuis le back-office.',
        kind: 'shot',
        src: '/images/dd157dcd71774f.jpg',
        url: 'Back-office · Pop-up marketing',
      },
      {
        t: 'L’Académie',
        d: 'Cours et stages présentés par niveau, avec demande d’inscription.',
        kind: 'shot',
        src: '/images/5e9c86f1e60ec9.jpg',
        url: 'Site · L’Académie',
      },
      {
        t: 'Adhésion en ligne',
        d: 'Un parcours « Devenir membre » qui présente les formules et qualifie la demande.',
        kind: 'shot',
        src: '/images/8deab05355e477.jpg',
        url: 'Site · Devenir membre',
      },
      {
        t: 'Séminaires & privatisation',
        d: 'Les demandes d’entreprises guidées, puis envoyées au bon interlocuteur.',
        kind: 'shot',
        src: '/images/6656fa29418d13.jpg',
        url: 'Site · Séminaire & privatisation',
      },
    ],
    cas: {
      name: 'Château l’Arc Golf Club.',
      tag: 'Golf · Site + back-office · 2026',
      desc: 'Un club de Provence qui voulait un site à la hauteur de son domaine, et une équipe autonome au quotidien.',
      quote: 'Donner envie de venir jouer, et simplifier la vie de l’accueil.',
      url: 'chateaularcgolfclub.com',
      to: '/realisations/chateau-larc',
      href: '',
      shots: [
        {
          src: '/images/661531aedb86a4.jpg',
          c: 'La page d’accueil du club.',
        },
        {
          src: '/images/64525d51033540.jpg',
          c: 'Tarifs et abonnements, tenus à jour par l’accueil.',
        },
        {
          src: '/images/5b81411ff7e76f.jpg',
          c: 'Les résultats des compétitions, publiés en un clic.',
        },
      ],
      does: [
        'Refonte UX/UI et direction artistique',
        'Site sur-mesure, mobile d’abord',
        'Back-office départs, offres et événements',
        'Vidéo de lancement',
      ],
      results:
        'Les chiffres (réservations en ligne, trafic, demandes de séminaires) seront publiés avec l’accord du club.',
    },
    faq: [
      {
        q: 'Pouvez-vous connecter notre logiciel de réservation actuel ?',
        a: 'Dans la plupart des cas, oui : on intègre votre moteur de réservation existant (widget ou API) plutôt que de vous faire changer d’outil. On vérifie la faisabilité dès le cadrage, avant le devis.',
      },
      {
        q: 'Combien de temps faut-il pour le site d’un golf ?',
        a: 'Un site vitrine prend en moyenne 4 à 8 semaines, selon sa complexité et le rythme des échanges. Une boutique ou des modules sur-mesure demandent davantage : le planning est fixé dans le devis.',
      },
      {
        q: 'Le site peut-il être bilingue pour les joueurs étrangers ?',
        a: 'Oui. Les langues se décident au cadrage, avec les pages et les menus à traduire, avant le devis. Château l’Arc Golf Club a ainsi son site en français et en anglais.',
      },
      {
        q: 'Peut-on vendre des cartes cadeaux et des green fees en ligne ?',
        a: 'Oui : pro-shop, cartes cadeaux et expériences peuvent être vendus en ligne. Les green fees passent par votre logiciel de réservation, intégré au site.',
      },
      {
        q: 'Qui met à jour le site au quotidien ?',
        a: 'Votre équipe, depuis le back-office : tarifs, état du parcours, offres et événements. C’est ce que fait l’accueil du Château l’Arc Golf Club.',
      },
    ],
    cta: {
      t: 'Et si votre site devenait',
      serif: 'un véritable atout pour votre golf ?',
    },
  },
}
