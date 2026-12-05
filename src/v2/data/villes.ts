import type { Cell } from '../Briques'

/** Le contenu des pages locales (création de site internet dans une ville), repris des pages d'origine. */
type Bloc = { a: string; b: string; lead: string }
type Pt = { t: string; d: string }
export type Ville = {
  name: string
  a: string
  b: string
  lead: string
  img: string
  alt: string
  capt: string
  cr: Bloc & { pts: Pt[] }
  pq: Bloc & { items: Pt[] }
  lv: Bloc & { cells: Cell[] }
  ts: Bloc & { pts: Pt[] }
  au: { a: string; b: string; map: string; mapalt: string; towns: string[][]; note: string }
  faq: { q: string; a: string }[]
  cta: { t: string; serif: string }
}

export const VILLES_DATA: Record<string, Ville> = {
  versailles: {
    name: 'Versailles',
    a: 'Création de site internet à Versailles',
    b: 'pour les entreprises qui soignent leur image.',
    lead: 'Commerces du quartier Notre-Dame, restaurants, chambres d’hôtes, professions libérales, artisans du bâti ancien : on conçoit et on refond des sites sur mesure pour les entreprises versaillaises, pensés pour être trouvés sur Google et pour rassurer une clientèle exigeante.',
    img: '/images/lc-versailles.png',
    alt: 'L’avenue de Paris et le château de Versailles, en pixel art',
    capt: 'L’avenue de Paris, à l’heure bleue',
    cr: {
      a: 'Création et refonte',
      b: 'de sites internet à Versailles.',
      lead: 'Que vous lanciez votre activité ou que votre site ait fait son temps, on part de vos clients, à Versailles et au-delà.',
      pts: [
        {
          t: 'Créer votre site',
          d: 'Vous ouvrez une boutique près du marché Notre-Dame, un cabinet ou des chambres d’hôtes : on construit un site qui vous présente clairement, trouvable dès l’ouverture et prêt à accueillir aussi les visiteurs étrangers.',
        },
        {
          t: 'Refondre votre site',
          d: 'Votre site a quelques années, s’affiche mal sur mobile et ne remonte plus sur Google : on le refond sans perdre ce qui fonctionne, contenus et référencement compris.',
        },
      ],
    },
    pq: {
      a: 'Pour qui,',
      b: 'à Versailles.',
      lead: 'Les entreprises qu’on accompagne ici, et ce que leur site doit faire pour elles.',
      items: [
        {
          t: 'Commerçant du centre-ville',
          d: 'Être trouvé quand on cherche « près de moi » et donner envie de pousser la porte.',
        },
        {
          t: 'Restaurant, hôtel, chambre d’hôtes',
          d: 'Remplir les tables et les chambres sans dépendre uniquement des plateformes.',
        },
        {
          t: 'Profession libérale ou cabinet',
          d: 'Inspirer confiance avant le premier rendez-vous.',
        },
        {
          t: 'Artisan du bâtiment et du patrimoine',
          d: 'Montrer ses chantiers en bâti ancien et recevoir des demandes de devis qualifiées.',
        },
      ],
    },
    lv: {
      a: 'Ce qu’on livre,',
      b: 'pour Versailles.',
      lead: 'Les briques qui comptent pour les entreprises versaillaises. Les écrans ci-dessous sont des exemples.',
      cells: [
        {
          t: 'SEO local',
          d: 'Être trouvé sur « restaurant Versailles », « architecte Versailles », quartier par quartier.',
          kind: 'serp',
          q: '',
          u: 'votre-restaurant-versailles.fr',
          title: '',
          desc: 'Carte de saison, réservation en ligne et menu en anglais pour les visiteurs du château.',
        },
        {
          t: 'Fiche Google',
          d: 'Horaires, itinéraire et lien vers le site, tenus à jour.',
          kind: 'gbp',
          n: 'Votre boutique',
          m: 'Épicerie fine · Quartier Saint-Louis · Ouvert jusqu’à 19 h',
        },
        {
          t: 'Site bilingue',
          d: 'Le français et l’anglais pour les visiteurs du château, plus si besoin.',
          kind: 'list',
          h: 'Langue du site',
          rows: [
            ['Français', 'FR'],
            ['English', 'EN'],
            ['Español', 'ES'],
          ],
        },
        {
          t: 'Réservation en direct',
          d: 'Chambres d’hôtes et hôtels : sans commission de plateforme.',
          kind: 'form',
          h: 'Chambre d’hôtes · réserver',
          fields: [
            ['Arrivée', ''],
            ['Départ', ''],
            ['Voyageurs', ''],
            ['Visite du château', ''],
          ],
          cta: 'Voir les disponibilités',
        },
        {
          t: 'Prise de rendez-vous',
          d: 'Cabinets et professions libérales : un créneau en deux clics.',
          kind: 'slots',
          h: 'Cabinet · mardi',
          slots: [
            ['9:00', ''],
            ['10:30', 'off'],
            ['11:00', ''],
            ['14:30', ''],
            ['16:00', 'off'],
            ['17:30', ''],
          ],
          cta: 'Prendre rendez-vous',
        },
        {
          t: 'Demande de devis',
          d: 'Artisans du bâti ancien : des demandes complètes, photos comprises.',
          kind: 'form',
          h: 'Demande de devis',
          fields: [
            ['Travaux', ''],
            ['Ville', ''],
            ['Bâtiment', ''],
            ['Photos', ''],
          ],
          cta: 'Envoyer ma demande',
        },
      ],
    },
    ts: {
      a: 'Le tissu local,',
      b: 'secteur par secteur.',
      lead: 'Préfecture des Yvelines, Versailles vit au rythme de ses administrations, de ses professions libérales et d’un centre-ville commerçant très actif autour du marché Notre-Dame et du quartier Saint-Louis. Le château attire des visiteurs du monde entier : restaurants, hôtels, chambres d’hôtes et boutiques travaillent autant pour les Versaillais que pour une clientèle de passage, souvent étrangère.',
      pts: [
        {
          t: 'Commerces de centre-ville',
          d: 'Épiceries fines, antiquaires, boutiques de décoration, autour du marché Notre-Dame et du quartier Saint-Louis.',
        },
        {
          t: 'Tourisme et hébergement',
          d: 'Restaurants, hôtels et chambres d’hôtes qui reçoivent les visiteurs du château.',
        },
        {
          t: 'Professions libérales',
          d: 'Avocats, notaires, architectes, cabinets médicaux et paramédicaux.',
        },
        {
          t: 'Artisans du patrimoine',
          d: 'Rénovation, menuiserie, restauration de bâtiments anciens.',
        },
      ],
    },
    au: {
      a: 'Autour de Versailles,',
      b: 'on intervient aussi.',
      map: '/images/lc-map-versailles-d.svg',
      mapalt: 'Carte de Versailles et des communes voisines : routes, voies ferrées, parc du château',
      towns: [
        ['Le Chesnay-Rocquencourt', 'au nord'],
        ['Saint-Cyr-l’École', 'à l’ouest'],
        ['Viroflay', 'à l’est'],
        ['Vélizy-Villacoublay', 'au sud-est'],
        ['Jouy-en-Josas', 'au sud-est'],
        ['Buc', 'au sud'],
        ['Guyancourt', 'au sud-ouest'],
        ['Montigny-le-Bretonneux', 'au sud-ouest'],
      ],
      note: 'Et partout dans les Yvelines. Le studio est à Paris : on se déplace pour lancer le projet, puis on avance en visio.',
    },
    faq: [
      {
        q: 'Faut-il être à Versailles pour travailler avec vous ?',
        a: 'Non. Le studio est à Paris, dans le 8e : on peut se voir à Versailles pour lancer le projet, puis tout avance en visio et par message.',
      },
      {
        q: 'Mon site doit-il être en anglais pour les visiteurs du château ?',
        a: 'Si une partie de vos clients sont des visiteurs étrangers, oui : on conçoit le site en français et en anglais dès le départ, avec des contenus relus, et on le structure pour que chaque langue soit bien référencée.',
      },
      {
        q: 'Combien coûte une création de site internet à Versailles ?',
        a: 'Chaque projet est chiffré sur devis après un premier échange, gratuit et sans engagement. Le prix dépend du nombre de pages et des fonctionnalités, pas de la ville.',
      },
      {
        q: 'Combien de temps faut-il pour être en ligne ?',
        a: 'Un site vitrine prend en moyenne 4 à 8 semaines, selon sa complexité et le rythme des échanges. Une refonte avec reprise des contenus et du référencement, ou des fonctionnalités sur mesure, demandent davantage : le planning est fixé dans le devis.',
      },
      {
        q: 'Pouvez-vous refondre mon site sans perdre mon référencement ?',
        a: 'Oui : on reprend les contenus qui fonctionnent, on redirige les anciennes adresses vers les nouvelles et on vérifie l’indexation après la mise en ligne.',
      },
    ],
    cta: {
      t: 'Un projet à Versailles ?',
      serif: 'Parlons-en.',
    },
  },
  cergy: {
    name: 'Cergy',
    a: 'Création de site internet à Cergy',
    b: 'pour les entreprises de l’agglomération.',
    lead: 'Préfecture, université, grandes écoles, parcs d’activités : Cergy-Pontoise est le cœur économique du Val-d’Oise. On conçoit et on refond des sites sur mesure pour les PME, start-up, artisans et commerces de Cergy, et on travaille déjà avec plusieurs entreprises du Val-d’Oise et du Vexin.',
    img: '/images/lc-cergy.png',
    alt: 'L’Axe Majeur de Cergy et sa tour belvédère, en pixel art',
    capt: 'L’Axe Majeur, à l’heure bleue',
    cr: {
      a: 'Création et refonte',
      b: 'de sites internet à Cergy.',
      lead: 'De la jeune entreprise qui se lance à la PME dont le site ne suit plus : un site pensé pour vos clients du Val-d’Oise.',
      pts: [
        {
          t: 'Créer votre site',
          d: 'Vous lancez votre activité à Cergy ou dans le Vexin : on construit un site qui explique clairement ce que vous faites, trouvable sur Google dès le lancement.',
        },
        {
          t: 'Refondre votre site',
          d: 'Votre site a été fait il y a quelques années par un prestataire qui ne répond plus : on reprend tout, contenus, référencement et hébergement, et on vous rend la main.',
        },
      ],
    },
    pq: {
      a: 'Pour qui,',
      b: 'à Cergy.',
      lead: 'Les entreprises qu’on accompagne ici, et ce que leur site doit faire pour elles.',
      items: [
        {
          t: 'PME industrielle ou de services',
          d: 'Être trouvée par les acheteurs et les candidats, pas seulement par ceux qui la connaissent déjà.',
        },
        {
          t: 'Start-up de l’écosystème étudiant',
          d: 'Expliquer un produit en quelques secondes et obtenir des démos.',
        },
        {
          t: 'Commerce ou restaurant',
          d: 'Être trouvé sur « près de moi » et réserver sans passer par le téléphone.',
        },
        {
          t: 'Artisan, producteur, association',
          d: 'Recevoir des demandes et, parfois, vendre ou adhérer en ligne.',
        },
      ],
    },
    lv: {
      a: 'Ce qu’on livre,',
      b: 'pour Cergy.',
      lead: 'Les briques qui comptent pour les entreprises de Cergy et du Vexin. Les écrans ci-dessous sont des exemples.',
      cells: [
        {
          t: 'SEO local',
          d: 'Être trouvé sur « plombier Cergy », « restaurant Cergy-le-Haut », dans tout le Val-d’Oise.',
          kind: 'serp',
          q: '',
          u: 'votre-entreprise-cergy.fr',
          title: '',
          desc: 'Dépannage, rénovation de salle de bains, Cergy, Pontoise, Osny et alentours.',
        },
        {
          t: 'Fiche Google',
          d: 'Horaires, itinéraire et lien vers le site, tenus à jour.',
          kind: 'gbp',
          n: 'Votre restaurant',
          m: 'Restaurant · Port de Cergy · Ouvert jusqu’à 22 h',
        },
        {
          t: 'Démo en ligne',
          d: 'Start-up de l’écosystème étudiant : des démos réservées depuis le site.',
          kind: 'form',
          h: 'Réserver une démo',
          fields: [
            ['Entreprise', ''],
            ['Rôle', ''],
            ['Créneau', ''],
            ['Objet', ''],
          ],
          cta: 'Réserver la démo',
        },
        {
          t: 'Demande de devis',
          d: 'Artisans du Vexin : des demandes complètes, commune et photos comprises.',
          kind: 'form',
          h: 'Demande de devis',
          fields: [
            ['Prestation', ''],
            ['Commune', ''],
            ['Délai', ''],
            ['Photos', ''],
          ],
          cta: 'Envoyer ma demande',
        },
        {
          t: 'Adhésion en ligne',
          d: 'Associations et réseaux d’entrepreneurs : adhésions et inscriptions sans papier.',
          kind: 'form',
          h: 'Adhésion',
          fields: [
            ['Structure', ''],
            ['Activité', ''],
            ['Commune', ''],
            ['Formule', ''],
          ],
          cta: 'Adhérer en ligne',
        },
        {
          t: 'Réservation en ligne',
          d: 'Restaurants du Grand Centre et du port : des tables réservées sans téléphone.',
          kind: 'slots',
          h: 'Restaurant · samedi',
          slots: [
            ['12:00', ''],
            ['12:30', 'off'],
            ['13:00', ''],
            ['19:30', ''],
            ['20:00', 'off'],
            ['21:00', ''],
          ],
          cta: 'Réserver',
        },
      ],
    },
    ts: {
      a: 'Le tissu local,',
      b: 'secteur par secteur.',
      lead: 'Ville nouvelle devenue préfecture et pôle économique du Val-d’Oise, Cergy mêle PME, parcs d’activités, commerces du Grand Centre et de Cergy-le-Haut, et un écosystème étudiant, autour de CY Cergy Paris Université et de l’ESSEC, d’où naissent régulièrement de jeunes entreprises. Juste à côté, le Vexin français garde une économie d’artisans, de producteurs et de réseaux d’entrepreneurs.',
      pts: [
        {
          t: 'PME et parcs d’activités',
          d: 'Industrie, logistique, services aux entreprises : des sites B2B qui expliquent un métier technique.',
        },
        {
          t: 'Start-up et jeunes entreprises',
          d: 'Issues des écoles et de l’université, elles ont besoin d’un site qui fait comprendre leur produit.',
        },
        {
          t: 'Commerces et restauration',
          d: 'Grand Centre, Cergy-le-Haut, port de Cergy : des adresses à faire trouver sur Google Maps.',
        },
        {
          t: 'Artisans et producteurs du Vexin',
          d: 'Bâtiment, alimentation, circuits courts : recevoir des devis et vendre en direct.',
        },
      ],
    },
    au: {
      a: 'Autour de Cergy,',
      b: 'on intervient aussi.',
      map: '/images/lc-map-cergy-d.svg',
      mapalt: 'Carte de Cergy et des communes voisines : routes, voies ferrées, forêts et cours d’eau',
      towns: [
        ['Pontoise', 'à l’est'],
        ['Osny', 'au nord'],
        ['Vauréal', 'au sud-ouest'],
        ['Jouy-le-Moutier', 'au sud'],
        ['Éragny', 'au sud-est'],
        ['Saint-Ouen-l’Aumône', 'à l’est'],
        ['Courdimanche', 'à l’ouest'],
        ['Menucourt', 'à l’ouest'],
      ],
      note: 'Et partout dans le Val-d’Oise et le Vexin. Le studio est à Paris : on se déplace pour lancer le projet, puis on avance en visio.',
    },
    faq: [
      {
        q: 'Travaillez-vous déjà avec des entreprises du Val-d’Oise ?',
        a: 'Oui : l’Association des Entrepreneurs du Vexin, Housses Taxi à Pierrelaye, DATHY à Saint-Gervais et Les Bocaux du Vexin. Leurs projets sont présentés dans nos réalisations.',
      },
      {
        q: 'Faut-il venir à Paris pour travailler avec vous ?',
        a: 'Non. On peut se voir à Cergy pour lancer le projet, puis tout avance en visio et par message.',
      },
      {
        q: 'Notre start-up a besoin d’un site et d’un produit : pouvez-vous faire les deux ?',
        a: 'Oui. On développe aussi des applications web sur mesure (Next.js, React) : espaces clients, outils métiers et SaaS, en plus du site.',
      },
      {
        q: 'Combien coûte une création de site internet à Cergy ?',
        a: 'Chaque projet est chiffré sur devis après un premier échange, gratuit et sans engagement. Le prix dépend du nombre de pages et des fonctionnalités, pas de la ville.',
      },
      {
        q: 'Combien de temps faut-il pour être en ligne ?',
        a: 'Un site vitrine prend en moyenne 4 à 8 semaines, selon sa complexité et le rythme des échanges. Une refonte avec reprise des contenus et du référencement, ou des fonctionnalités sur mesure, demandent davantage : le planning est fixé dans le devis.',
      },
    ],
    cta: {
      t: 'Un projet à Cergy ?',
      serif: 'Parlons-en.',
    },
  },
  'boulogne-billancourt': {
    name: 'Boulogne-Billancourt',
    a: 'Création de site internet à Boulogne-Billancourt',
    b: 'pour les entreprises qui doivent convaincre vite.',
    lead: 'Sièges sociaux, agences, sociétés de l’audiovisuel, cabinets de conseil, praticiens et commerces : Boulogne-Billancourt concentre une économie tertiaire exigeante. On conçoit et on refond des sites sur mesure qui font sérieux dès la première seconde, et qui génèrent des demandes.',
    img: '/images/lc-boulogne.png',
    alt: 'La Seine, le pont de Sèvres et l’île Seguin, en pixel art',
    capt: 'La Seine et le pont de Sèvres, à l’heure bleue',
    cr: {
      a: 'Création et refonte',
      b: 'de sites internet à Boulogne-Billancourt.',
      lead: 'Pour des interlocuteurs qui comparent vite : un site net, rapide et à votre image.',
      pts: [
        {
          t: 'Créer votre site',
          d: 'Vous créez un cabinet, une agence ou une société de services à Boulogne : un site sur mesure, à la hauteur de vos interlocuteurs, prêt avant vos premiers rendez-vous.',
        },
        {
          t: 'Refondre votre site',
          d: 'Votre site ne reflète plus ce que vous êtes devenus : on le refond, on reprend le référencement acquis et on le relie à vos outils (CRM, agenda, newsletter).',
        },
      ],
    },
    pq: {
      a: 'Pour qui,',
      b: 'à Boulogne-Billancourt.',
      lead: 'Les entreprises qu’on accompagne ici, et ce que leur site doit faire pour elles.',
      items: [
        {
          t: 'Cabinet de conseil, ESN, agence',
          d: 'Passer d’un site plaquette à un site qui génère des rendez-vous.',
        },
        {
          t: 'Société de l’audiovisuel ou de la communication',
          d: 'Montrer ses réalisations avec un site aussi soigné que ses productions.',
        },
        {
          t: 'Praticien ou cabinet de santé',
          d: 'Rassurer et simplifier la prise de rendez-vous.',
        },
        {
          t: 'Commerce, restaurant, institut',
          d: 'Faire venir le quartier et les salariés des bureaux voisins.',
        },
      ],
    },
    lv: {
      a: 'Ce qu’on livre,',
      b: 'pour Boulogne.',
      lead: 'Les briques qui comptent pour les entreprises boulonnaises. Les écrans ci-dessous sont des exemples.',
      cells: [
        {
          t: 'SEO local',
          d: 'Être trouvé sur « cabinet conseil Boulogne », « kiné Boulogne-Billancourt », et dans les réponses des IA.',
          kind: 'serp',
          q: '',
          u: 'votre-cabinet-boulogne.fr',
          title: '',
          desc: 'Nos expertises, nos études de cas et un rendez-vous en ligne en deux clics.',
        },
        {
          t: 'Formulaire qualifiant',
          d: 'Conseil et services B2B : besoin, taille et échéance, avant même le premier appel.',
          kind: 'form',
          h: 'Parlons de votre projet',
          fields: [
            ['Besoin', ''],
            ['Entreprise', ''],
            ['Effectif', ''],
            ['Échéance', ''],
          ],
          cta: 'Être rappelé',
        },
        {
          t: 'Rendez-vous en ligne',
          d: 'Praticiens et cabinets : un créneau réservé, synchronisé avec votre agenda.',
          kind: 'slots',
          h: 'Cabinet · jeudi',
          slots: [
            ['8:30', ''],
            ['9:15', 'off'],
            ['10:00', ''],
            ['12:30', 'off'],
            ['14:00', ''],
            ['18:30', ''],
          ],
          cta: 'Prendre rendez-vous',
        },
        {
          t: 'Brief en ligne',
          d: 'Audiovisuel et communication : des demandes cadrées dès le premier message.',
          kind: 'form',
          h: 'Brief de production',
          fields: [
            ['Format', ''],
            ['Durée', ''],
            ['Diffusion', ''],
            ['Livraison', ''],
          ],
          cta: 'Envoyer le brief',
        },
        {
          t: 'Vos outils branchés',
          d: 'CRM, agenda, newsletter : connexions vérifiées au cadrage, avant le devis.',
          kind: 'list',
          h: 'Connecté à vos outils',
          rows: [
            ['CRM', 'OK'],
            ['Agenda', 'OK'],
            ['Newsletter', 'OK'],
          ],
        },
        {
          t: 'Fiche Google',
          d: 'Commerces et restaurants : horaires, itinéraire et site, tenus à jour.',
          kind: 'gbp',
          n: 'Votre restaurant',
          m: 'Restaurant · Centre-ville · Ouvert ce midi',
        },
      ],
    },
    ts: {
      a: 'Le tissu local,',
      b: 'secteur par secteur.',
      lead: 'Ancienne terre des usines Renault, Boulogne-Billancourt est devenue l’un des grands pôles tertiaires de l’ouest parisien : sièges d’entreprises, groupes de médias et de l’audiovisuel, agences, start-up et cabinets se partagent le Trapèze, le Pont de Sèvres et le centre-ville. Les rues commerçantes, de la route de la Reine au boulevard Jean-Jaurès, comptent aussi beaucoup de commerces, de restaurants et de praticiens.',
      pts: [
        {
          t: 'Médias, audiovisuel, communication',
          d: 'Des marques qui doivent montrer un savoir-faire créatif.',
        },
        {
          t: 'Conseil et services B2B',
          d: 'Cabinets, ESN, agences : des sites qui transforment l’expertise en rendez-vous.',
        },
        {
          t: 'Santé et praticiens',
          d: 'Cabinets médicaux, paramédicaux et bien-être : rendez-vous et confiance.',
        },
        {
          t: 'Commerces et restauration',
          d: 'Restaurants, boutiques et instituts du centre-ville et du Trapèze.',
        },
      ],
    },
    au: {
      a: 'Autour de Boulogne-Billancourt,',
      b: 'on intervient aussi.',
      map: '/images/lc-map-boulogne-d.svg',
      mapalt:
        'Carte de Boulogne-Billancourt et des communes voisines : routes, voies ferrées, forêts et cours d’eau',
      towns: [
        ['Issy-les-Moulineaux', 'au sud-est'],
        ['Sèvres', 'au sud-ouest'],
        ['Saint-Cloud', 'à l’ouest'],
        ['Meudon', 'au sud'],
        ['Chaville', 'au sud-ouest'],
        ['Ville-d’Avray', 'à l’ouest'],
        ['Paris 16e', 'au nord-est'],
        ['Paris 15e', 'à l’est'],
      ],
      note: 'Et partout dans les Hauts-de-Seine et l’ouest parisien. Le studio est à Paris : on se déplace pour lancer le projet, puis on avance en visio.',
    },
    faq: [
      {
        q: 'Travaillez-vous déjà avec des entreprises de Boulogne-Billancourt ?',
        a: 'Oui : DATHY, dont le siège est à Boulogne-Billancourt. On a conçu son site, de la direction artistique au blog.',
      },
      {
        q: 'Pouvez-vous refondre un site B2B sans casser nos outils ?',
        a: 'Oui, si les outils le permettent : la connexion (API, widget ou export) avec votre CRM, votre agenda ou votre newsletter est vérifiée au cadrage, avant le devis.',
      },
      {
        q: 'Pourquoi une équipe à taille humaine plutôt qu’une grande agence ?',
        a: 'Vous parlez directement à ceux qui conçoivent et développent votre site, du premier appel à la mise en ligne. Moins d’intermédiaires, des décisions plus rapides.',
      },
      {
        q: 'Combien coûte une refonte de site à Boulogne-Billancourt ?',
        a: 'Chaque projet est chiffré sur devis après un premier échange, gratuit et sans engagement. Le prix dépend du nombre de pages et des fonctionnalités, pas de la ville.',
      },
      {
        q: 'Combien de temps faut-il pour être en ligne ?',
        a: 'Un site vitrine prend en moyenne 4 à 8 semaines, selon sa complexité et le rythme des échanges. Une refonte avec reprise des contenus et du référencement, ou des fonctionnalités sur mesure, demandent davantage : le planning est fixé dans le devis.',
      },
    ],
    cta: {
      t: 'Un projet à Boulogne-Billancourt ?',
      serif: 'Parlons-en.',
    },
  },
  meaux: {
    name: 'Meaux',
    a: 'Création de site internet à Meaux',
    b: 'pour les commerces, artisans et PME du pays de Meaux.',
    lead: 'Commerces du centre historique, artisans, restaurants, producteurs et PME des zones d’activités : on conçoit et on refond des sites sur mesure pour les entreprises de Meaux et des communes voisines, pensés pour être trouvés sur Google par une clientèle locale.',
    img: '/images/lc-meaux.png',
    alt: 'La cathédrale Saint-Étienne de Meaux au-dessus de la Marne, en pixel art',
    capt: 'La cathédrale Saint-Étienne et la Marne, à l’heure bleue',
    cr: {
      a: 'Création et refonte',
      b: 'de sites internet à Meaux.',
      lead: 'Un site clair, rapide sur mobile et trouvable dans le pays de Meaux.',
      pts: [
        {
          t: 'Créer votre site',
          d: 'Vous ouvrez un commerce dans le centre ou vous vous installez comme artisan dans le pays de Meaux : un site clair, prêt pour Google dès l’ouverture.',
        },
        {
          t: 'Refondre votre site',
          d: 'Votre site date, s’affiche mal sur mobile ou n’apparaît pas dans les résultats locaux : on le refond en gardant ce qui fonctionne.',
        },
      ],
    },
    pq: {
      a: 'Pour qui,',
      b: 'à Meaux.',
      lead: 'Les entreprises qu’on accompagne ici, et ce que leur site doit faire pour elles.',
      items: [
        {
          t: 'Commerçant du centre-ville',
          d: 'Attirer au-delà des habitués et annoncer ses nouveautés.',
        },
        {
          t: 'Artisan',
          d: 'Recevoir des demandes de devis précises, dans sa zone d’intervention.',
        },
        {
          t: 'Restaurant ou hébergement',
          d: 'Réserver en direct plutôt que via les plateformes.',
        },
        {
          t: 'PME locale',
          d: 'Se présenter comme un acteur sérieux, et recruter.',
        },
      ],
    },
    lv: {
      a: 'Ce qu’on livre,',
      b: 'pour Meaux.',
      lead: 'Les briques qui comptent pour les entreprises du pays de Meaux. Les écrans ci-dessous sont des exemples.',
      cells: [
        {
          t: 'SEO local',
          d: 'Être trouvé sur « fromagerie Meaux », « artisan Meaux », dans tout le pays de Meaux.',
          kind: 'serp',
          q: '',
          u: 'votre-fromagerie-meaux.fr',
          title: '',
          desc: 'Horaires, produits du moment et commande à retirer en boutique.',
        },
        {
          t: 'Fiche Google',
          d: 'Horaires, itinéraire et lien vers le site, tenus à jour.',
          kind: 'gbp',
          n: 'Votre boutique',
          m: 'Fromagerie · Centre-ville · Ouvert jusqu’à 19 h',
        },
        {
          t: 'Commande avec retrait',
          d: 'Commerces de bouche : commander en ligne, retirer en boutique.',
          kind: 'form',
          h: 'Commande à retirer',
          fields: [
            ['Produit', ''],
            ['Quantité', ''],
            ['Retrait', ''],
            ['Nom', ''],
          ],
          cta: 'Commander',
        },
        {
          t: 'Demande de devis',
          d: 'Artisans : des demandes qui précisent la commune, le besoin et le délai.',
          kind: 'form',
          h: 'Demande de devis',
          fields: [
            ['Travaux', ''],
            ['Commune', ''],
            ['Délai', ''],
            ['Photos', ''],
          ],
          cta: 'Envoyer ma demande',
        },
        {
          t: 'Réservation en ligne',
          d: 'Restaurants et hébergements : réserver en direct, sans commission de plateforme.',
          kind: 'slots',
          h: 'Restaurant · dimanche',
          slots: [
            ['12:00', ''],
            ['12:30', 'off'],
            ['13:00', ''],
            ['13:30', ''],
            ['14:00', 'off'],
            ['19:30', ''],
          ],
          cta: 'Réserver',
        },
        {
          t: 'Page recrutement',
          d: 'PME des zones d’activités : des candidatures reçues depuis le site.',
          kind: 'form',
          h: 'Candidature',
          fields: [
            ['Poste', ''],
            ['Contrat', ''],
            ['Lieu', ''],
            ['CV', ''],
          ],
          cta: 'Postuler',
        },
      ],
    },
    ts: {
      a: 'Le tissu local,',
      b: 'secteur par secteur.',
      lead: 'Au bord de la Marne, Meaux s’organise autour de sa cité épiscopale et de la cathédrale Saint-Étienne, d’un centre-ville commerçant et de zones d’activités qui accueillent PME et artisans. Son nom porte aussi deux produits connus bien au-delà de la Seine-et-Marne, le brie et la moutarde, et le musée de la Grande Guerre attire des visiteurs de toute la région.',
      pts: [
        {
          t: 'Commerces du centre historique',
          d: 'Boutiques, fromagers, cavistes, autour de la cathédrale et du marché.',
        },
        {
          t: 'Artisans',
          d: 'Bâtiment, rénovation, métiers de bouche : être appelé pour un devis.',
        },
        {
          t: 'Restauration et tourisme',
          d: 'Restaurants et hébergements qui reçoivent les visiteurs de la cité épiscopale et du musée de la Grande Guerre.',
        },
        {
          t: 'PME des zones d’activités',
          d: 'Services, négoce, industrie : un site qui présente l’entreprise aux clients et aux candidats.',
        },
      ],
    },
    au: {
      a: 'Autour de Meaux,',
      b: 'on intervient aussi.',
      map: '/images/lc-map-meaux-d.svg',
      mapalt: 'Carte de Meaux et des communes voisines : routes, voies ferrées, forêts et cours d’eau',
      towns: [
        ['Trilport', 'à l’est'],
        ['Villenoy', 'au sud-ouest'],
        ['Nanteuil-lès-Meaux', 'au sud'],
        ['Chauconin-Neufmontiers', 'à l’ouest'],
        ['Crégy-lès-Meaux', 'au nord-ouest'],
        ['Mareuil-lès-Meaux', 'au sud-ouest'],
        ['Poincy', 'au nord-est'],
        ['Lagny-sur-Marne', 'au sud-ouest'],
      ],
      note: 'Et partout dans le pays de Meaux et en Seine-et-Marne. Le studio est à Paris : on se déplace pour lancer le projet, puis on avance en visio.',
    },
    faq: [
      {
        q: 'Intervenez-vous à Meaux ?',
        a: 'Oui. Le studio est à Paris : on peut se voir à Meaux pour lancer le projet, puis tout avance en visio et par message.',
      },
      {
        q: 'Je suis artisan autour de Meaux : comment être trouvé dans les communes voisines ?',
        a: 'Avec des pages par prestation et par secteur desservi, rédigées pour vos clients, et une fiche Google soignée. On évite les pages copiées-collées pour chaque ville, que Google ne valorise pas.',
      },
      {
        q: 'Pouvez-vous vendre nos produits en ligne, avec retrait en boutique ?',
        a: 'Oui : boutique en ligne ou commande avec retrait, comme pour Le Moulin de Balme, qui a aussi un back-office pour tout gérer depuis le fournil.',
      },
      {
        q: 'Combien coûte une création de site internet à Meaux ?',
        a: 'Chaque projet est chiffré sur devis après un premier échange, gratuit et sans engagement. Le prix dépend du nombre de pages et des fonctionnalités, pas de la ville.',
      },
      {
        q: 'Combien de temps faut-il pour être en ligne ?',
        a: 'Un site vitrine prend en moyenne 4 à 8 semaines, selon sa complexité et le rythme des échanges. Une refonte avec reprise des contenus et du référencement, ou des fonctionnalités sur mesure, demandent davantage : le planning est fixé dans le devis.',
      },
    ],
    cta: {
      t: 'Un projet à Meaux ?',
      serif: 'Parlons-en.',
    },
  },
  massy: {
    name: 'Massy',
    a: 'Création de site internet à Massy',
    b: 'pour les entreprises de Massy Atlantis et alentour.',
    lead: 'Desservie par sa gare TGV et toute proche du plateau de Saclay, Massy attire sièges d’entreprises, sociétés de services, start-up et commerces. On conçoit et on refond des sites sur mesure pour les entreprises massicoises, avec un objectif simple : générer des contacts.',
    img: '/images/lc-massy.png',
    alt: 'Le quartier Massy Atlantis et la gare TGV, en pixel art',
    capt: 'Massy Atlantis, à l’heure bleue',
    cr: {
      a: 'Création et refonte',
      b: 'de sites internet à Massy.',
      lead: 'Pour des entreprises qui vendent une expertise ou une technologie : un site qui explique, puis qui convertit.',
      pts: [
        {
          t: 'Créer votre site',
          d: 'Vous lancez une société de services ou une start-up à Massy : un site prêt pour vos premiers rendez-vous, qui évolue avec votre offre.',
        },
        {
          t: 'Refondre votre site',
          d: 'Votre site ne génère pas de contacts : on revoit l’arborescence, les messages et les parcours, en gardant le référencement acquis.',
        },
      ],
    },
    pq: {
      a: 'Pour qui,',
      b: 'à Massy.',
      lead: 'Les entreprises qu’on accompagne ici, et ce que leur site doit faire pour elles.',
      items: [
        {
          t: 'PME de services ou ESN',
          d: 'Transformer un site plaquette en source de rendez-vous.',
        },
        {
          t: 'Start-up technologique',
          d: 'Expliquer un produit complexe et obtenir des démos.',
        },
        {
          t: 'Hôtel ou restaurant',
          d: 'Capter les voyageurs d’affaires de la gare TGV.',
        },
        {
          t: 'Commerce ou indépendant',
          d: 'Être trouvé dans le quartier et prendre des rendez-vous.',
        },
      ],
    },
    lv: {
      a: 'Ce qu’on livre,',
      b: 'pour Massy.',
      lead: 'Les briques qui comptent pour les entreprises massicoises. Les écrans ci-dessous sont des exemples.',
      cells: [
        {
          t: 'SEO local',
          d: 'Être trouvé sur « ESN Massy », « hôtel Massy TGV », et dans les réponses des IA.',
          kind: 'serp',
          q: '',
          u: 'votre-societe-massy.fr',
          title: '',
          desc: 'Nos expertises, nos références et un rendez-vous en ligne avec un consultant.',
        },
        {
          t: 'Démo en ligne',
          d: 'Start-up et deeptech : des démos réservées depuis la page produit.',
          kind: 'form',
          h: 'Réserver une démo',
          fields: [
            ['Entreprise', ''],
            ['Poste', ''],
            ['Besoin', ''],
            ['Créneau', ''],
          ],
          cta: 'Réserver la démo',
        },
        {
          t: 'Réservation directe',
          d: 'Hôtels près de la gare : réserver en direct, sans commission de plateforme.',
          kind: 'form',
          h: 'Hôtel · réserver',
          fields: [
            ['Arrivée', ''],
            ['Départ', ''],
            ['Voyageurs', ''],
            ['Motif', ''],
          ],
          cta: 'Voir les disponibilités',
        },
        {
          t: 'Site bilingue',
          d: 'Le français et l’anglais pour les voyageurs d’affaires et les clients à l’étranger.',
          kind: 'list',
          h: 'Langue du site',
          rows: [
            ['Français', 'FR'],
            ['English', 'EN'],
            ['Deutsch', 'DE'],
          ],
        },
        {
          t: 'Relié à votre CRM',
          d: 'Chaque demande arrive dans votre CRM, avec sa page d’origine.',
          kind: 'list',
          h: 'Demande reçue',
          rows: [
            ['Formulaire', 'OK'],
            ['CRM', 'OK'],
            ['Équipe commerciale', 'OK'],
          ],
        },
        {
          t: 'Prise de rendez-vous',
          d: 'Cabinets et indépendants : un créneau en deux clics.',
          kind: 'slots',
          h: 'Cabinet · mercredi',
          slots: [
            ['9:00', ''],
            ['9:30', 'off'],
            ['10:30', ''],
            ['14:00', 'off'],
            ['15:30', ''],
            ['17:00', ''],
          ],
          cta: 'Prendre rendez-vous',
        },
      ],
    },
    ts: {
      a: 'Le tissu local,',
      b: 'secteur par secteur.',
      lead: 'Massy s’est imposée comme un pôle d’affaires du sud francilien : la gare TGV et les RER B et C la relient à Paris et à toute la France, le quartier Atlantis réunit bureaux, logements et commerces, et le plateau de Saclay, avec ses écoles et ses centres de recherche, est à deux pas. Le tissu local mêle grands comptes, PME de services, start-up technologiques, commerces et indépendants.',
      pts: [
        {
          t: 'Services aux entreprises',
          d: 'ESN, ingénierie, conseil : des sites qui vendent une expertise.',
        },
        {
          t: 'Start-up et deeptech',
          d: 'Proches du plateau de Saclay, elles doivent rendre une technologie compréhensible.',
        },
        {
          t: 'Hôtellerie et restauration',
          d: 'Autour de la gare et d’Atlantis, pour une clientèle d’affaires.',
        },
        {
          t: 'Santé, commerces, indépendants',
          d: 'Cabinets, boutiques et prestataires de proximité.',
        },
      ],
    },
    au: {
      a: 'Autour de Massy,',
      b: 'on intervient aussi.',
      map: '/images/lc-map-massy-d.svg',
      mapalt: 'Carte de Massy et des communes voisines : routes, voies ferrées, forêts et cours d’eau',
      towns: [
        ['Palaiseau', 'au sud-ouest'],
        ['Antony', 'au nord-est'],
        ['Verrières-le-Buisson', 'au nord-ouest'],
        ['Chilly-Mazarin', 'au sud-est'],
        ['Wissous', 'à l’est'],
        ['Champlan', 'au sud'],
        ['Igny', 'à l’ouest'],
        ['Saclay', 'à l’ouest'],
      ],
      note: 'Et partout en Essonne et sur le plateau de Saclay. Le studio est à Paris : on se déplace pour lancer le projet, puis on avance en visio.',
    },
    faq: [
      {
        q: 'Intervenez-vous à Massy ?',
        a: 'Oui. Le studio est à Paris : on peut se voir à Massy pour lancer le projet, puis tout avance en visio et par message.',
      },
      {
        q: 'Notre start-up a besoin d’un site et d’une application : pouvez-vous faire les deux ?',
        a: 'Oui. On développe aussi des applications web sur mesure (Next.js, React) : espaces clients, outils métiers et SaaS, en plus du site.',
      },
      {
        q: 'Pouvez-vous connecter le site à notre CRM ?',
        a: 'Oui, si l’outil le permet : la connexion (API, widget ou export) est vérifiée au cadrage, avant le devis.',
      },
      {
        q: 'Combien coûte une création de site internet à Massy ?',
        a: 'Chaque projet est chiffré sur devis après un premier échange, gratuit et sans engagement. Le prix dépend du nombre de pages et des fonctionnalités, pas de la ville.',
      },
      {
        q: 'Combien de temps faut-il pour être en ligne ?',
        a: 'Un site vitrine prend en moyenne 4 à 8 semaines, selon sa complexité et le rythme des échanges. Une refonte avec reprise des contenus et du référencement, ou des fonctionnalités sur mesure, demandent davantage : le planning est fixé dans le devis.',
      },
    ],
    cta: {
      t: 'Un projet à Massy ?',
      serif: 'Parlons-en.',
    },
  },
}
