/** Le contenu des pages réalisations, repris des pages d'origine. */
export type Tile = { src: string; t: string; d: string; video?: string }
export type Real = {
  key: string
  name: string
  serif: string
  lead: string
  facts: string[][]
  pixel: string
  shot: string
  url: string
  capt: string
  brief: string
  does: string[]
  href: string
  secs: { a: string; b: string; lead: string; url: string; tiles: Tile[]; phones: boolean }[]
  cta: { t: string; serif: string }
}

export const REALS: Record<string, Real> = {
  'housses-taxi': {
    key: 'housses',
    name: 'Housses Taxi',
    serif: 'Des housses sur mesure, posées à l’atelier.',
    lead: 'Un atelier de Pierrelaye, dans le Val-d’Oise, qui fabrique des housses de sièges sur mesure pour les taxis, les VTC, les utilitaires et les vans, posées sur place par ses installateurs.',
    facts: [
      ['Client', 'Fabricant de housses · Val-d’Oise'],
      ['Projet', 'Site vitrine'],
      ['Pour', 'Taxis, VTC, utilitaires, vans'],
      ['En ligne', 'houssestaxi.com'],
    ],
    pixel: '/images/6fd799a3a74785.png',
    shot: '/images/17eafb1d2deb75.jpg',
    url: 'houssestaxi.com',
    capt: 'L’atelier, en pixel',
    brief: 'Montrer le savoir-faire de l’atelier, et faire venir les rendez-vous.',
    does: [
      'Présentation des housses par véhicule : taxi, VTC, utilitaire, van',
      'Le parcours client en trois étapes, du rendez-vous à la pose',
      'Prise de rendez-vous et coordonnées de l’atelier sur chaque page',
      'Pages « Notre histoire », « Nos marchés » et FAQ',
      'Version mobile soignée, pour les chauffeurs',
    ],
    href: 'https://www.houssestaxi.com/',
    secs: [
      {
        a: 'Le projet,',
        b: 'en images.',
        lead: 'Les écrans clés, tels qu’on les a conçus.',
        url: 'houssestaxi.com',
        tiles: [
          {
            src: '/images/1a94289d7d9cd0.jpg',
            t: 'Comment ça marche',
            d: 'Rendez-vous, pose dans les locaux, départ avec un véhicule comme neuf.',
          },
          {
            src: '/images/0750102270d8d9.jpg',
            t: 'La FAQ',
            d: 'Les questions des chauffeurs, regroupées dans une FAQ claire.',
          },
        ],
        phones: false,
      },
      {
        a: 'Sur mobile,',
        b: 'pensé pour le pouce.',
        lead: 'La version mobile n’est pas une réduction du site : menus, boutons et contenus sont repensés pour une main.',
        url: 'houssestaxi.com',
        tiles: [
          {
            src: '/images/afaca6e7e387d4.jpg',
            t: '',
            d: '',
          },
          {
            src: '/images/309c514cdd4e40.jpg',
            t: '',
            d: '',
          },
        ],
        phones: true,
      },
    ],
    cta: {
      t: 'Un atelier à faire connaître ?',
      serif: 'Montrons-le.',
    },
  },
  'chateau-larc': {
    key: 'chateau',
    name: 'Château l’Arc Golf Club',
    serif: 'Donner envie de venir jouer.',
    lead: 'Un club de Provence qui voulait un site à la hauteur de son domaine, et une équipe autonome au quotidien. On a dessiné et développé le site, puis le back-office qui permet à l’accueil de tout mettre à jour.',
    facts: [
      ['Club', 'Golf 18 trous · Fuveau, aux portes d’Aix-en-Provence'],
      ['Projet', 'Site + back-office'],
      ['Année', '2026'],
      ['En ligne', 'chateaularcgolfclub.com'],
    ],
    pixel: '/images/0c7a0e0257cfb3.png',
    shot: '',
    url: 'chateaularcgolfclub.com',
    capt: 'Le parcours du Château l’Arc, en pixel',
    brief: 'Un site à la hauteur du domaine, et une équipe autonome au quotidien.',
    does: [
      'Tarifs, carnets et abonnements',
      'État du parcours et bandeau',
      'Pop-up marketing',
      'Résultats des compétitions',
    ],
    href: '',
    secs: [
      {
        a: 'Le site,',
        b: 'réserver depuis chaque page.',
        lead: 'Captures du site en ligne. La réservation de départs est accessible depuis chaque page, en ligne ou par téléphone.',
        url: 'chateaularcgolfclub.com',
        tiles: [
          {
            src: '/images/8c9e1b90dcf458.jpg',
            t: 'Réservation de départs',
            d: 'Réserver en ligne ou par téléphone, depuis n’importe quelle page du site.',
          },
          {
            src: '/images/7a925e15ecb2e0.jpg',
            t: 'Le parcours',
            d: 'Le parcours présenté comme il le mérite : chiffres clés, architecte, visite en images.',
          },
          {
            src: '/images/64525d51033540.jpg',
            t: 'Tarifs & green fees',
            d: 'Green fees, carnets et abonnements, toujours à jour : c’est l’accueil qui les gère.',
          },
          {
            src: '/images/5e9c86f1e60ec9.jpg',
            t: 'L’Académie',
            d: 'Cours et stages présentés par niveau, avec demande d’inscription.',
          },
          {
            src: '/images/8deab05355e477.jpg',
            t: 'Adhésion en ligne',
            d: 'Un parcours « Devenir membre » qui présente les formules et qualifie la demande.',
          },
          {
            src: '/images/6656fa29418d13.jpg',
            t: 'Séminaires & privatisation',
            d: 'Les demandes d’entreprises guidées, puis envoyées au bon interlocuteur.',
          },
        ],
        phones: false,
      },
      {
        a: 'Le back-office,',
        b: 'dans Orion Admin.',
        lead: 'L’accueil met à jour le site sans nous appeler : statut du parcours, tarifs, pop-up, résultats. Les changements sont visibles dès la publication.',
        url: 'Orion Admin — Château l’Arc Golf Club',
        tiles: [
          {
            src: '/images/5b81411ff7e76f.jpg',
            t: 'Compétitions & résultats',
            d: 'Résultats importés, classement vérifié, publication en un clic.',
          },
          {
            src: '/images/640db08a1fe9fc.jpg',
            t: 'État du parcours & bandeau',
            d: 'Ouverture, voiturettes, practice, restaurant : l’accueil met à jour, le site suit.',
          },
          {
            src: '/images/dd157dcd71774f.jpg',
            t: 'Pop-up marketing',
            d: 'Stages, événements, offres du moment : une pop-up pilotée depuis le back-office.',
          },
        ],
        phones: false,
      },
    ],
    cta: {
      t: 'Un club, un domaine ?',
      serif: 'Construisons votre site.',
    },
  },
  standing: {
    key: 'standing',
    name: 'Stand-ING',
    serif: 'Imaginez. Personnalisez. Exposez.',
    lead: 'Un configurateur en ligne pour les exposants des salons : chacun compose son stand, le voit en 3D à l’échelle réelle et valide sa commande en quelques clics. On l’a conçu et développé, puis on a réalisé la vidéo qui le présente.',
    facts: [
      ['Client', 'Stand-ING · stands de salon'],
      ['Projet', 'Configurateur 3D + vidéo'],
      ['Année', '2026'],
      ['Format', 'Application web'],
    ],
    pixel: '/images/cabd38389825fd.png',
    shot: '/images/cfe60288d854b0.png',
    url: 'Stand-ING — Configurateur de stand 3D',
    capt: 'Un stand Stand-ING, en pixel',
    brief: 'Que l’exposant compose son stand seul, et le commande en quelques clics.',
    does: [
      'Se connecter avec son code personnel',
      'Personnaliser sol, cloisons, réserve et arche',
      'Ajouter mobilier, multimédia et signalétique',
      'Valider et recevoir son bon de commande',
    ],
    href: '',
    secs: [
      {
        a: 'Le parcours exposant,',
        b: 'en quatre étapes.',
        lead: 'Les mêmes quatre étapes que dans l’application : Accueil, Configuration, Boutique, Validation. Images extraites de la vidéo de présentation, reproduite à partir du vrai configurateur.',
        url: 'Accueil',
        tiles: [
          {
            src: '/images/72fba341afabc8.jpg',
            t: 'Accueil',
            d: 'L’exposant reçoit son invitation et se connecte avec son code personnel. Son stand l’attend, en 3D, à l’échelle réelle.',
          },
          {
            src: '/images/0728f74559c19f.jpg',
            t: 'Configuration',
            d: 'Moquette, cloisons, réserve, têtes de cloison, arche : tout se met à jour en temps réel dans la vue 3D.',
          },
          {
            src: '/images/9bdf57c828f6bb.jpg',
            t: 'Boutique',
            d: 'Mobilier, multimédia, signalétique : chaque accessoire prend place directement sur le stand.',
          },
          {
            src: '/images/b1046185927fed.jpg',
            t: 'Validation',
            d: 'Un récapitulatif, un clic, et le bon de commande est généré instantanément.',
          },
        ],
        phones: false,
      },
      {
        a: 'La vidéo,',
        b: 'format story.',
        lead: '',
        url: 'Stand-ING — Configurateur de stand 3D',
        tiles: [
          {
            src: '',
            t: '',
            d: '',
            video: '/media/standing-ad.mp4',
          },
        ],
        phones: false,
      },
      {
        a: 'Dans le configurateur,',
        b: 'le stand se construit en direct.',
        lead: 'Chaque choix se voit aussitôt sur le stand en 3D : la moquette, les cloisons, l’arche, l’enseigne haute, le mobilier.',
        url: 'Stand-ING — Boutique',
        tiles: [
          {
            src: '/images/b3624ef1019ca0.jpg',
            t: 'Tourner autour du stand',
            d: 'Une orbite libre pour explorer chaque détail avant de choisir.',
          },
          {
            src: '/images/cd45015e1fa265.jpg',
            t: 'Questions et remarques',
            d: 'Un besoin spécifique ? L’exposant écrit, l’équipe Stand-ING prend le relais.',
          },
          {
            src: '/images/a0ea3932c74f0c.jpg',
            t: 'L’invitation par e-mail',
            d: 'Le parcours commence dans la boîte mail, avec le code d’accès au configurateur.',
          },
        ],
        phones: false,
      },
    ],
    cta: {
      t: 'Un produit à configurer ?',
      serif: 'Construisons votre outil.',
    },
  },
  'moulin-de-balme': {
    key: 'moulin',
    name: 'Le Moulin de Balme',
    serif: 'Le pain de Brive, réinventé par un voyageur.',
    lead: 'La boulangerie de Stéphane et Tomoko Reinat, à Brive-la-Gaillarde. On a réalisé son site avec click & collect, et conçu le back-office qui permet à la boutique de tout gérer : produits, carte de la semaine, recettes et commandes.',
    facts: [
      ['Client', 'Boulangerie artisanale · Brive-la-Gaillarde'],
      ['Projet', 'Site + click & collect + back-office'],
      ['Back-office', 'Français et japonais, desktop et mobile'],
      ['En ligne', 'moulin-de-balme.fr'],
    ],
    pixel: '/images/4a723a9387332c.png',
    shot: '/images/ce971a6eeb6bd1.jpg',
    url: 'moulin-de-balme.fr',
    capt: 'Le four du Moulin de Balme, en pixel',
    brief: 'Que le pain se commande la veille, et que la boutique gère tout, seule.',
    does: [
      'Mettre un produit en ligne, ou le retirer, d’un geste',
      'Composer la carte de la semaine, jour par jour',
      'Préparer les commandes du lendemain',
      'Publier une recette sur le site',
    ],
    href: 'https://www.moulin-de-balme.fr/',
    secs: [
      {
        a: 'Le site,',
        b: 'côté clients.',
        lead: 'Commander avant 14 h, retirer dès 7 h le lendemain : le click & collect est au cœur du site, avec un compte à rebours jusqu’à la clôture des commandes.',
        url: 'moulin-de-balme.fr',
        tiles: [
          {
            src: '/images/87791a3fdc31ca.jpg',
            t: 'Sortie du four',
            d: 'Les produits phares, ajoutés au panier en un geste, avec la commande avant 14 h pour le lendemain.',
          },
          {
            src: '/images/501c118b126979.jpg',
            t: 'Le Moulin®',
            d: 'L’histoire de Stéphane et Tomoko, de Tokyo à Brive, racontée sur la page d’accueil.',
          },
          {
            src: '/images/26e35bfa563679.jpg',
            t: 'Cette semaine',
            d: 'Les pains qui sortent du four jour par jour, avec les horaires de la boutique.',
          },
        ],
        phones: false,
      },
      {
        a: 'Le back-office,',
        b: 'côté fournil.',
        lead: 'Un outil pensé pour la boulangerie : ce qu’il faut préparer demain d’abord, le reste à deux clics.',
        url: 'Le Moulin de Balme — Administration',
        tiles: [
          {
            src: '/images/d9139b697b0568.jpg',
            t: 'Produits',
            d: 'Disponible, mis en avant : un interrupteur par produit, et une recherche immédiate dans le catalogue.',
          },
          {
            src: '/images/64e10a453deeb5.jpg',
            t: 'La semaine',
            d: 'Chaque jour, les produits proposés : une case à cocher, enregistrée aussitôt.',
          },
          {
            src: '/images/99cad20b25e72f.jpg',
            t: 'Une commande',
            d: 'Le détail, l’heure de retrait et une seule action selon le statut : confirmer, marquer prête, retirée.',
          },
          {
            src: '/images/eccd84255782dd.jpg',
            t: 'Les recettes',
            d: 'Ingrédients, étapes et photos : les recettes du site s’écrivent comme une fiche produit.',
          },
        ],
        phones: false,
      },
      {
        a: 'Sur mobile,',
        b: 'et en japonais.',
        lead: 'Le back-office suit Stéphane au fournil et parle la langue de Tomoko.',
        url: 'Le Moulin de Balme — Administration',
        tiles: [
          {
            src: '/images/916cfee082e014.jpg',
            t: '',
            d: '',
          },
          {
            src: '/images/dd48dfda618299.jpg',
            t: '',
            d: '',
          },
          {
            src: '/images/b18dc2409ae4a5.jpg',
            t: '',
            d: '',
          },
        ],
        phones: true,
      },
    ],
    cta: {
      t: 'Une boutique à mettre en ligne ?',
      serif: 'Faisons lever le projet.',
    },
  },
  dathy: {
    key: 'dathy',
    name: 'DATHY',
    serif: 'Le trait juste, pour un métier de précision.',
    lead: 'Deux associés, plus de 30 ans de terrain chacun, qui accompagnent communes et maîtres d’ouvrage en bâtiment et travaux publics, dans le Val-d’Oise et les Yvelines.',
    facts: [
      ['Client', 'Assistance à maîtrise d’ouvrage · Vexin'],
      ['Projet', 'Site vitrine + direction artistique'],
      ['Pages', 'Méthode, domaines, associés, blog, FAQ'],
      ['Format', 'Desktop et mobile'],
    ],
    pixel: '/images/dc0beeb280fba7.png',
    shot: '/images/d6469bcda29f1a.jpg',
    url: 'dathy.fr',
    capt: 'Une planche « Voirie » du site, en pixel',
    brief: 'Montrer un savoir-faire de terrain, avec la précision d’un plan.',
    does: [
      'Une direction artistique « table à dessin » : planches au graphite et cartouche de plan en pied de page',
      'La méthode en six étapes, de l’étude à la réception, avec un exemple de livrable à chaque étape',
      'Une page par domaine : voirie, réseaux, bâtiment, espaces extérieurs',
      'Un blog et une FAQ pour répondre aux questions des communes',
      'Méga-menus et version mobile soignée',
    ],
    href: '',
    secs: [
      {
        a: 'Le projet,',
        b: 'en images.',
        lead: 'Les écrans clés, tels qu’on les a conçus.',
        url: 'dathy.fr',
        tiles: [
          {
            src: '/images/f19dc14763e05b.jpg',
            t: 'De l’étude à la réception',
            d: 'À chaque étape, ce que le client a entre les mains.',
          },
          {
            src: '/images/61aa1aca5392f4.jpg',
            t: 'Voirie, réseaux, bâtiment, espaces extérieurs',
            d: 'Une planche par domaine.',
          },
          {
            src: '/images/c350b0c0a4dbb1.jpg',
            t: 'Conseils et retours de terrain',
            d: 'Les articles qui répondent aux communes.',
          },
        ],
        phones: false,
      },
      {
        a: 'Sur mobile,',
        b: 'pensé pour le pouce.',
        lead: 'La version mobile n’est pas une réduction du site : menus, boutons et contenus sont repensés pour une main.',
        url: 'dathy.fr',
        tiles: [
          {
            src: '/images/5267a9059c97a6.jpg',
            t: '',
            d: '',
          },
          {
            src: '/images/a29ba2169ad980.jpg',
            t: '',
            d: '',
          },
        ],
        phones: true,
      },
    ],
    cta: {
      t: 'Un cabinet à faire connaître ?',
      serif: 'Traçons votre site.',
    },
  },
  'les-bocaux-du-vexin': {
    key: 'bocaux',
    name: 'Les Bocaux du Vexin',
    serif: 'La vraie cuisine du Vexin, en bocal.',
    lead: 'Une conserverie du Vexin : des recettes artisanales et locales, prêtes en quelques minutes, livrées dans des bocaux consignés.',
    facts: [
      ['Client', 'Conserverie artisanale · Vexin'],
      ['Projet', 'Refonte Shopify, thème Ignite'],
      ['Boutique', 'Bocaux, box à composer, abonnement'],
      ['Livrable', 'Maquettes desktop'],
    ],
    pixel: '/images/07246a74f6555c.png',
    shot: '/images/4decbda594bb3c.jpg',
    url: 'lesbocauxduvexin.fr',
    capt: 'Le Vexin, en pixel',
    brief: 'Une boutique qui donne faim, et simple à tenir au quotidien.',
    does: [
      'Refonte de la boutique Shopify sur le thème Ignite',
      'Les bocaux rangés par envie : apéro, entrées, plats, desserts',
      'Une box à composer soi-même : 6, 9 ou 12 bocaux',
      'Des fiches produit avec achat unique ou abonnement, ingrédients et allergènes',
      'Méga-menu, panier latéral et accès dédié aux professionnels',
    ],
    href: '',
    secs: [
      {
        a: 'Le projet,',
        b: 'en images.',
        lead: 'Les écrans clés, tels qu’on les a conçus.',
        url: 'lesbocauxduvexin.fr',
        tiles: [
          {
            src: '/images/d5e63f6f3b68a0.jpg',
            t: 'Les préférés',
            d: 'Les bocaux préférés, ajoutés au panier sans quitter la page.',
          },
          {
            src: '/images/724ec9d47d9598.jpg',
            t: 'Compose ta box',
            d: '6, 9 ou 12 bocaux, à son goût.',
          },
          {
            src: '/images/72072556a42d8b.jpg',
            t: 'La fiche produit',
            d: 'Achat unique ou abonnement, en un geste.',
          },
        ],
        phones: false,
      },
    ],
    cta: {
      t: 'Une boutique Shopify en tête ?',
      serif: 'Construisons-la.',
    },
  },
  'osmose-nutrition': {
    key: 'osmose',
    name: 'Osmose Nutrition',
    serif: 'Du diagnostic à l’abonnement.',
    lead: 'Osmose Nutrition (O.N) fabrique en France des compléments alimentaires. On a repensé toute la boutique pour la conversion : du diagnostic à l’abonnement, jusqu’aux e-mails de relance.',
    facts: [
      ['Client', 'Compléments alimentaires · fabriqués en France'],
      ['Projet', 'Refonte UX/CRO de la boutique'],
      ['Parcours', 'Diagnostic, routine, abonnement'],
      ['E-mails', 'Séquences Klaviyo'],
    ],
    pixel: '/images/5e44d143820ccb.png',
    shot: '/images/b351708a31fde9.jpg',
    url: 'Osmose Nutrition — maquettes',
    capt: 'Osmose Nutrition, en pixel',
    brief: 'Aider chacun à trouver sa cure, puis lui donner envie de revenir.',
    does: [
      'Page d’accueil et méga-menu par objectif : énergie, immunité, sommeil…',
      'Un diagnostic en quelques questions, qui recommande une cure',
      '« Composez votre routine » : un pack sur mesure, construit produit par produit',
      'Fiche produit avec abonnement et barre d’achat fixe sur mobile',
      'Panier latéral, compte client et gestion des abonnements',
      'Séquences d’e-mails Klaviyo : bienvenue, panier abandonné, réachat',
    ],
    href: '',
    secs: [
      {
        a: 'Le projet,',
        b: 'en images.',
        lead: 'Les écrans clés, tels qu’on les a conçus.',
        url: 'Osmose Nutrition — maquettes',
        tiles: [
          {
            src: '/images/f18125d7351f9c.jpg',
            t: 'Le diagnostic',
            d: 'Quelques questions, puis une cure recommandée.',
          },
          {
            src: '/images/a32872dd39f5d4.jpg',
            t: 'Composez votre routine',
            d: 'La cure se construit produit par produit.',
          },
          {
            src: '/images/8a597c2e12ae53.jpg',
            t: 'Le compte client',
            d: 'Abonnements, prochaines livraisons, modifications.',
          },
        ],
        phones: false,
      },
      {
        a: 'Sur mobile,',
        b: 'pensé pour le pouce.',
        lead: 'La version mobile n’est pas une réduction du site : menus, boutons et contenus sont repensés pour une main.',
        url: 'Osmose Nutrition — maquettes',
        tiles: [
          {
            src: '/images/ecac3c9eeb863c.jpg',
            t: '',
            d: '',
          },
          {
            src: '/images/895a729eedcaa4.jpg',
            t: '',
            d: '',
          },
        ],
        phones: true,
      },
    ],
    cta: {
      t: 'Une boutique qui doit mieux vendre ?',
      serif: 'Regardons-la ensemble.',
    },
  },
  'ocha-and-co': {
    key: 'ocha',
    name: 'Ocha & Co.',
    serif: 'Le thé japonais, à portée de clic.',
    lead: 'Une maison de thé japonaise familiale, installée à Shizuoka, qui vend ses matchas et ses thés bio en ligne, en Europe comme aux États-Unis.',
    facts: [
      ['Client', 'Maison de thé japonaise · Shizuoka'],
      ['Projet', 'Boutique Shopify internationale'],
      ['Parcours', 'Quiz « Tea finder »'],
      ['En ligne', 'ochaandco.com'],
    ],
    pixel: '/images/881de3b40197db.png',
    shot: '/images/71eb80b3e243f6.jpg',
    url: 'ochaandco.com',
    capt: 'Ocha & Co., en pixel',
    brief: 'Faire découvrir le thé japonais, et guider chacun vers le bon.',
    does: [
      'Boutique Shopify multidevise, livrée à l’international',
      'Un quiz « Tea finder » pour trouver son matcha ou son thé vert',
      'Catalogue par familles : matcha, thés verts, hojicha, thés de saison',
      'Le récit de la maison : le producteur, la culture bio, la fraîcheur',
      'Un espace dédié aux professionnels pour la revente',
    ],
    href: 'https://www.ochaandco.com/',
    secs: [
      {
        a: 'Le projet,',
        b: 'en images.',
        lead: 'Les écrans clés, tels qu’on les a conçus.',
        url: 'ochaandco.com',
        tiles: [
          {
            src: '/images/b97d35e8690d69.jpg',
            t: 'Le Tea finder',
            d: 'Deux quiz pour trouver son thé en une minute.',
          },
          {
            src: '/images/2685c9ee94e19a.jpg',
            t: 'La boutique',
            d: 'Les thés, leurs prix et leurs avis, en un coup d’œil.',
          },
          {
            src: '/images/a3f708de3d060d.jpg',
            t: 'Les familles de thés',
            d: 'Les familles de thés, pour parcourir le catalogue autrement.',
          },
        ],
        phones: false,
      },
      {
        a: 'Sur mobile,',
        b: 'pensé pour le pouce.',
        lead: 'La version mobile n’est pas une réduction du site : menus, boutons et contenus sont repensés pour une main.',
        url: 'ochaandco.com',
        tiles: [
          {
            src: '/images/b3e851d1416d6e.jpg',
            t: '',
            d: '',
          },
          {
            src: '/images/91efd754b4bd4f.jpg',
            t: '',
            d: '',
          },
        ],
        phones: true,
      },
    ],
    cta: {
      t: 'Vendre à l’international ?',
      serif: 'Ouvrons la boutique.',
    },
  },
  'swing-call': {
    key: 'swing',
    name: 'Swing Call',
    serif: 'Un agent IA qui décroche pour les golfs.',
    lead: 'Une start-up qui donne aux golfs un agent IA téléphonique : il répond aux appels 24 h/24, gère les réservations de départs et se synchronise avec le logiciel du club.',
    facts: [
      ['Client', 'Start-up · agent IA pour les golfs'],
      ['Projet', 'Site produit'],
      ['Au programme', 'Démo audio, calculateur, réservation de démo'],
      ['En ligne', 'swingcall.fr'],
    ],
    pixel: '/images/6cb0d8d4f25c2a.png',
    shot: '/images/a4c19bfe3dd683.jpg',
    url: 'swingcall.fr',
    capt: 'Swing Call, en pixel',
    brief: 'Expliquer une technologie invisible, et faire réserver des démos.',
    does: [
      'Une page produit qui raconte l’appel, de la sonnerie au départ du trou n° 1',
      'Les deux produits présentés côte à côte : agent IA autonome et appels récupérés',
      'Une démo audio pour entendre l’assistant répondre',
      'Un calculateur des revenus récupérés sur les appels manqués',
      'La réservation de démo sur chaque page',
    ],
    href: 'https://swingcall.fr/',
    secs: [
      {
        a: 'Le projet,',
        b: 'en images.',
        lead: 'Les écrans clés, tels qu’on les a conçus.',
        url: 'swingcall.fr',
        tiles: [
          {
            src: '/images/4cf5bf86b9cc95.jpg',
            t: 'L’écosystème',
            d: 'Voix, interface joueur, synchronisation avec PrimaGolf, pilotage.',
          },
          {
            src: '/images/963bfca0d8ace4.jpg',
            t: 'Deux produits, un choix clair',
            d: 'Tout le standard, ou seulement les appels manqués.',
          },
          {
            src: '/images/aed2fb5d579eb8.jpg',
            t: 'La suite',
            d: 'Une suite compatible avec les outils du club, présentée en un coup d’œil.',
          },
        ],
        phones: false,
      },
      {
        a: 'Sur mobile,',
        b: 'pensé pour le pouce.',
        lead: 'La version mobile n’est pas une réduction du site : menus, boutons et contenus sont repensés pour une main.',
        url: 'swingcall.fr',
        tiles: [
          {
            src: '/images/1fa831215552e3.jpg',
            t: '',
            d: '',
          },
          {
            src: '/images/18a976544de7b4.jpg',
            t: '',
            d: '',
          },
        ],
        phones: true,
      },
    ],
    cta: {
      t: 'Un produit à faire comprendre ?',
      serif: 'Racontons-le.',
    },
  },
  'entrepreneurs-du-vexin': {
    key: 'entrepreneurs',
    name: 'Association des Entrepreneurs du Vexin',
    serif: 'Le réseau des chefs d’entreprise du Vexin.',
    lead: 'Le réseau des chefs d’entreprise du Vexin : petits-déjeuners, afterworks, conférences et visites d’entreprises, avec un site pour présenter les membres et faire adhérer.',
    facts: [
      ['Client', 'Association · Vexin'],
      ['Projet', 'Site + espace membres'],
      ['Fonctions', 'Annuaire, agenda, adhésion en ligne'],
      ['En ligne', 'association-ev.fr'],
    ],
    pixel: '/images/17682ce2f50cef.png',
    shot: '',
    url: 'association-ev.fr',
    capt: 'Le Vexin, en pixel',
    brief: 'Présenter les membres du réseau, et donner envie d’adhérer.',
    does: [
      'Présentation de l’association, de ses valeurs et de sa charte',
      'Annuaire des membres, avec une fiche par entrepreneur',
      'Agenda des événements, relié au blog',
      'Adhésion en ligne et espace membre (connexion, compte)',
      'FAQ pour les futurs adhérents',
    ],
    href: 'https://association-ev.fr/',
    secs: [
      {
        a: 'Le projet,',
        b: 'en images.',
        lead: 'Les écrans clés, tels qu’on les a conçus.',
        url: 'association-ev.fr',
        tiles: [
          {
            src: '/images/a3f2097a4f9879.jpg',
            t: 'Nos membres',
            d: 'Chaque entrepreneur présenté, avec son entreprise.',
          },
          {
            src: '/images/b6a413e2267a48.jpg',
            t: 'Nos événements',
            d: 'Les prochains rendez-vous du réseau.',
          },
          {
            src: '/images/388ec2a8c02406.jpg',
            t: 'La FAQ',
            d: 'Les questions des futurs adhérents, avant de dire « J’adhère ».',
          },
        ],
        phones: false,
      },
      {
        a: 'Sur mobile,',
        b: 'pensé pour le pouce.',
        lead: 'La version mobile n’est pas une réduction du site : menus, boutons et contenus sont repensés pour une main.',
        url: 'association-ev.fr',
        tiles: [
          {
            src: '/images/7c5a27924f6eb5.jpg',
            t: '',
            d: '',
          },
          {
            src: '/images/0532b458e8d391.jpg',
            t: '',
            d: '',
          },
        ],
        phones: true,
      },
    ],
    cta: {
      t: 'Une association à faire grandir ?',
      serif: 'Parlons-en.',
    },
  },
}
