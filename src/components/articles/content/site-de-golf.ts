import type { Article } from '../types'

const a: Article = {
  slug: 'site-de-golf-reservation',
  k: 'golf',
  cat: 'Golf',
  short: 'Site de golf',
  title: 'Site de golf : ce que les joueurs regardent avant de réserver',
  dek: 'Un joueur de passage décide en quelques minutes, souvent depuis son téléphone. Voici ce qu’il cherche sur le site d’un golf, dans l’ordre où il le cherche.',
  date: '30 septembre 2026',
  author: 'Théo',
  img: '/images/43c1e04cd1ba76.png',
  imgAlt: 'Un fairway bordé de pins au crépuscule, en pixel art',
  tldr: [
    'Le joueur veut savoir trois choses tout de suite : est-ce ouvert, combien ça coûte, comment réserver.',
    'Le parcours se vend avec des images réelles et une description trou par trou.',
    'Le site doit être parfait sur téléphone : c’est là que se prennent la plupart des décisions.',
    'Les membres ont d’autres besoins que les joueurs de passage : il faut deux parcours sur le site.',
    'Un site qui reste à jour seul, grâce à une administration simple, évite les appels à l’accueil.',
  ],
  sections: [
    {
      t: 'Deux publics, deux attentes',
      b: [
        'Le site d’un golf parle à deux publics très différents. Les joueurs de passage (en vacances, en déplacement, ou qui découvrent le club) cherchent une information rapide pour décider. Les membres, eux, viennent chercher le calendrier des compétitions, les résultats, l’état du terrain ou les actualités du club.',
        'Un bon site sépare clairement ces deux chemins dès la page d’accueil, au lieu de tout mélanger dans un même menu.',
      ],
    },
    {
      t: 'Les trois questions du joueur de passage',
      b: [
        { h3: '1. Est-ce ouvert aujourd’hui ?' },
        'L’état du parcours (ouvert, fermé, voiturettes autorisées ou non, practice disponible) est la première information cherchée, surtout après une averse. Affichée en haut de page et mise à jour par l’accueil, elle évite une bonne partie des appels.',
        { h3: '2. Combien ça coûte ?' },
        'Les tarifs du green-fee doivent être visibles sans chercher : en semaine, le week-end, en basse saison, avec ou sans voiturette, réductions éventuelles. Un tableau simple vaut mieux qu’un PDF à télécharger.',
        { h3: '3. Comment réserver ?' },
        'Un bouton « Réserver un départ » visible sur chaque page, qui mène directement au système de réservation. Chaque écran en plus fait perdre des joueurs.',
        {
          tip: 'Au Château l’Arc, l’accueil met lui-même à jour l’état du parcours et le bandeau d’information depuis l’interface d’administration du site : l’information est juste, sans passer par un prestataire.',
          k: 'Exemple',
        },
      ],
    },
    {
      t: 'Donner envie de jouer',
      b: [
        'Une fois rassuré sur le pratique, le joueur veut se projeter. C’est là que le site doit faire son travail de séduction.',
        {
          ul: [
            'Des photos réelles du parcours, à différentes saisons et heures de la journée.',
            'Une présentation trou par trou : longueur, par, conseil de jeu, une image ou un plan.',
            'Les points forts du club : restaurant, practice, pro, location de matériel, hébergement à proximité.',
            'Les avis de joueurs, quand vous en avez.',
          ],
        },
        {
          quote:
            '« Un golfeur choisit un parcours comme un randonneur choisit un sentier : il veut voir où il met les pieds. »',
        },
      ],
    },
    {
      t: 'Le téléphone d’abord',
      b: [
        'Beaucoup de décisions se prennent sur un téléphone : dans la voiture, à l’hôtel, la veille au soir. Le site doit donc être pensé pour un petit écran avant tout.',
        {
          ul: [
            'Le statut du parcours et le bouton de réservation visibles sans faire défiler.',
            'Un numéro de téléphone cliquable et un lien d’itinéraire.',
            'Des pages qui s’affichent vite, même avec une connexion moyenne à la campagne.',
            'Des tarifs lisibles sans zoomer.',
          ],
        },
      ],
    },
    {
      t: 'Les membres : un espace à part',
      b: [
        'Pour les membres, le site devient un outil du quotidien. Calendrier et inscription aux compétitions, résultats et classements, actualités du club, documents (règlement, cotisations) : tout cela gagne à être réuni dans un espace dédié, accessible en un clic depuis l’accueil.',
        'Publier les résultats rapidement après une compétition est souvent ce que les membres apprécient le plus. Si l’accueil peut le faire directement, sans ressaisir les données, c’est du temps gagné chaque semaine.',
      ],
    },
    {
      t: 'Les erreurs fréquentes',
      b: [
        {
          table: {
            head: ['Erreur', 'Ce que ça provoque', 'La correction'],
            rows: [
              ['Tarifs dans un PDF', 'Illisible sur téléphone', 'Un tableau sur la page'],
              ['État du parcours absent', 'Appels à l’accueil', 'Un bandeau mis à jour par l’accueil'],
              ['Réservation cachée', 'Joueurs perdus', 'Un bouton sur chaque page'],
              ['Photos de banque d’images', 'Aucune envie de venir', 'Des photos du vrai parcours'],
              ['Actualités vieilles d’un an', 'Image d’un club à l’abandon', 'Une administration simple'],
            ],
          },
        },
      ],
    },
  ],
  check: [
    'L’état du parcours est visible en haut de la page d’accueil.',
    'Les tarifs sont dans un tableau, pas dans un PDF.',
    'Le bouton de réservation est présent sur chaque page.',
    'Chaque trou est présenté avec une image ou un plan.',
    'Le site est rapide et lisible sur téléphone.',
    'Les membres ont un accès direct à leur espace.',
    'L’accueil peut mettre à jour les informations sans aide.',
  ],
  faq: [
    {
      q: 'Faut-il changer de logiciel de réservation pour refaire le site ?',
      a: 'Pas forcément. Le site peut renvoyer vers votre outil actuel ou l’intégrer. On regarde d’abord ce que vous utilisez et ce qu’il permet.',
    },
    {
      q: 'Le site doit-il être traduit ?',
      a: 'Si vous accueillez beaucoup de joueurs étrangers, oui, au moins pour les pages pratiques : tarifs, réservation, accès, présentation du parcours.',
    },
    {
      q: 'Qui met à jour le site au quotidien ?',
      a: 'Idéalement l’accueil ou le secrétariat, depuis une interface simple. C’est ce qui garantit que l’état du parcours et les actualités restent justes.',
    },
  ],
  side: {
    k: 'Pour les golfs',
    t: 'Votre site donne-t-il envie de jouer ?',
    d: 'On analyse votre site comme le ferait un joueur de passage, et on vous envoie ce qu’il faut améliorer en priorité.',
    btn: 'Analyser mon site',
  },
  cta: { t: 'Un golf à mettre en ligne ?', serif: 'On connaît le terrain.', btn: 'Démarrer un projet' },
  inside: ['Les trois questions du joueur', 'Un tableau des erreurs fréquentes', 'Une checklist en 7 points'],
  related: ['espace-client', 'vitesse-de-site', 'seo-local-fiche-google'],
}
export default a
