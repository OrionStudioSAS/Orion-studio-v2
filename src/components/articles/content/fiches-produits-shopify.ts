import type { Article } from '../types'

const a: Article = {
  slug: 'fiches-produits-shopify',
  k: 'shop',
  cat: 'E-commerce',
  short: 'Fiches produits Shopify',
  title: 'Fiches produits Shopify : anatomie d’une page qui vend',
  dek: 'La fiche produit est la page où se décide l’achat. Voici ses éléments, de haut en bas, et ce que chacun doit faire pour lever les doutes du visiteur.',
  date: '9 septembre 2026',
  author: 'Théo',
  img: '/images/514c26ed6ab15b.png',
  imgAlt: 'Une boutique aux étagères remplies de boîtes et de colis, en pixel art',
  tldr: [
    'Le haut de la fiche doit répondre à trois questions : qu’est-ce que c’est, combien ça coûte, comment l’acheter.',
    'Les photos font le travail du vendeur en magasin : montrez le produit en vrai, à l’échelle, en usage.',
    'La description répond aux objections : taille, matière, compatibilité, entretien.',
    'Livraison, retours et avis rassurent juste avant le clic.',
    'Sur téléphone, le bouton d’achat doit rester accessible.',
  ],
  sections: [
    {
      t: 'Ce que le visiteur cherche en arrivant',
      b: [
        'Un visiteur arrive souvent directement sur une fiche produit, depuis Google, une publicité ou un réseau social. Il n’a vu ni votre page d’accueil ni votre histoire. La fiche doit donc tout faire seule : présenter le produit, rassurer, et rendre l’achat évident.',
        'Dans les premières secondes, il cherche trois réponses : qu’est-ce que c’est exactement, combien ça coûte, et comment je l’achète. Si l’une manque au premier écran, une partie des visiteurs repart.',
      ],
    },
    {
      t: 'Le haut de la fiche',
      b: [
        { h3: 'Le titre' },
        'Clair et descriptif : le nom du produit et ce qui le distingue (matière, contenance, modèle). « Housse de siège en simili cuir, Peugeot 3008 » dit plus que « Housse Premium ».',
        { h3: 'Le prix et les variantes' },
        'Le prix bien visible, avec les éventuelles réductions expliquées simplement. Les variantes (taille, couleur, modèle) doivent être faciles à choisir, avec la photo qui change selon la variante.',
        { h3: 'Le bouton d’achat' },
        'Un seul bouton principal, visible sans faire défiler, avec un texte direct : « Ajouter au panier ». Sur téléphone, un bouton qui reste accroché en bas de l’écran pendant la lecture aide beaucoup.',
      ],
    },
    {
      t: 'Les photos, votre vendeur silencieux',
      b: [
        'En ligne, le client ne peut ni toucher ni essayer. Les visuels doivent compenser.',
        {
          ul: [
            'Une photo nette sur fond neutre, pour voir le produit sans distraction.',
            'Des photos en situation, pour se projeter.',
            'Un repère d’échelle (une main, une pièce, une silhouette) pour juger la taille.',
            'Des gros plans sur les détails qui justifient le prix : coutures, finitions, matières.',
            'Une courte vidéo quand le produit bouge, se monte ou se manipule.',
          ],
        },
        {
          tip: 'Compressez les images et utilisez des formats modernes : de belles photos ne doivent pas rendre la page lente, surtout sur mobile.',
          k: 'Attention',
        },
      ],
    },
    {
      t: 'Une description qui répond aux objections',
      b: [
        'La description n’est pas là pour répéter le titre en plus long. Elle répond aux questions qui font hésiter : « est-ce que ça ira sur ma voiture ? », « ça se lave en machine ? », « c’est assez grand ? ».',
        { h3: 'Un format qui se lit' },
        'Quelques phrases pour dire à quoi sert le produit et pour qui, puis les caractéristiques sous forme de liste ou de tableau. Les visiteurs survolent : les informations clés doivent sauter aux yeux.',
        {
          table: {
            head: ['Caractéristique', 'Exemple'],
            rows: [
              ['Dimensions', '45 × 30 × 12 cm'],
              ['Matière', 'Simili cuir, coutures renforcées'],
              ['Compatibilité', 'Peugeot 3008 à partir de 2017'],
              ['Entretien', 'Chiffon humide, pas de machine'],
            ],
          },
        },
      ],
    },
    {
      t: 'Rassurer juste avant le clic',
      b: [
        'Juste sous le bouton d’achat, quelques lignes lèvent les dernières hésitations :',
        {
          ul: [
            'Le délai et le prix de livraison, ou le seuil de livraison offerte.',
            'Les conditions de retour, en une phrase.',
            'Les moyens de paiement acceptés.',
            'Un contact pour poser une question.',
          ],
        },
        'Les avis clients, avec photos si possible, sont souvent l’argument le plus convaincant. Montrez la note moyenne près du titre et les avis détaillés plus bas.',
        {
          quote: '« Chaque question sans réponse sur la fiche est une raison de partir comparer ailleurs. »',
        },
      ],
    },
    {
      t: 'Le bas de la fiche',
      b: [
        'Une fois l’essentiel posé, le bas de page peut approfondir : questions fréquentes sur le produit, guide des tailles, conseils d’utilisation, produits complémentaires. C’est aussi là que vos textes aident le référencement, sans gêner ceux qui veulent acheter vite.',
        'Sur Shopify, beaucoup de ces blocs se règlent dans le thème ou avec des métachamps (des champs personnalisés par produit). Bien les structurer dès le départ évite de tout ressaisir à la main quand le catalogue grandit.',
      ],
    },
  ],
  check: [
    'Le titre dit précisément ce qu’est le produit.',
    'Prix, variantes et bouton d’achat sont visibles sans défiler.',
    'Les photos montrent le produit en vrai, à l’échelle et en détail.',
    'La description répond aux questions qui font hésiter.',
    'Livraison et retours sont expliqués sous le bouton.',
    'Les avis clients sont visibles.',
    'La page reste rapide sur téléphone.',
  ],
  faq: [
    {
      q: 'Faut-il une description unique pour chaque produit ?',
      a: 'C’est préférable. Copier la description du fournisseur crée du contenu identique sur des dizaines de sites, ce qui n’aide ni le référencement ni la décision d’achat.',
    },
    {
      q: 'Combien de photos par produit ?',
      a: 'Assez pour répondre aux questions visuelles du client : en général entre quatre et huit, dont au moins une en situation et une qui donne l’échelle.',
    },
    {
      q: 'Un thème Shopify suffit-il ?',
      a: 'Pour démarrer, souvent oui. Quand votre produit a des besoins particuliers (personnalisation, configuration, guide de compatibilité), un développement sur-mesure dans le thème fait la différence.',
    },
  ],
  side: {
    k: 'E-commerce',
    t: 'Vos fiches produits convertissent-elles ?',
    d: 'On analyse une de vos fiches comme le ferait un client hésitant, et on vous dit ce qui le retient.',
    btn: 'Analyser mon site',
  },
  cta: {
    t: 'Une boutique qui pourrait vendre plus ?',
    serif: 'Regardons vos fiches ensemble.',
    btn: 'Analyser mon site',
  },
  inside: ['La fiche de haut en bas', 'Un tableau de caractéristiques', 'Une checklist en 7 points'],
  related: ['shopify-webflow-ou-sur-mesure', 'vitesse-de-site', 'sea-pme-petit-budget'],
}
export default a
