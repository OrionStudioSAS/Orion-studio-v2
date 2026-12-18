import type { Article } from '../types'

const a: Article = {
  slug: 'configurateur-ou-photos',
  k: '3d',
  cat: 'Configurateur 3D',
  short: 'Configurateur ou photos',
  title: 'Configurateur 3D ou photos produits : que choisir ?',
  dek: 'Les photos restent la meilleure façon de montrer beaucoup de produits. La 3D devient utile quand un seul produit existe en beaucoup de versions. Voici comment trancher.',
  date: '12 novembre 2026',
  author: 'Théo',
  img: '/images/2140baa9120499.png',
  imgAlt: 'Une bibliothèque sous un ciel étoilé, en pixel art',
  tldr: [
    'Peu de variantes par produit : les photos suffisent.',
    'Beaucoup de combinaisons : la 3D évite de toutes les photographier.',
    'Un produit fabriqué à la commande gagne presque toujours à être configuré.',
    'Les deux se complètent : photos d’ambiance et 3D pour choisir.',
  ],
  sections: [
    {
      t: 'Ce que font bien les photos',
      b: [
        'Une bonne photo montre le produit dans un vrai décor, avec une lumière naturelle et une matière qu’on a envie de toucher. Pour un catalogue de produits standards, c’est souvent le meilleur choix.',
        'Le problème arrive avec les variantes : chaque couleur, chaque taille, chaque option demande sa photo. Au-delà de quelques combinaisons, ce n’est plus tenable.',
      ],
    },
    {
      t: 'Ce que la 3D apporte',
      b: [
        'La 3D affiche n’importe quelle combinaison, à la demande, sous tous les angles. Le client voit exactement ce qu’il commande. Une nouvelle couleur s’ajoute sans nouvelle séance photo.',
        {
          table: {
            head: ['Votre situation', 'Ce qu’on conseille'],
            rows: [
              ['Beaucoup de produits, peu de variantes', 'Des photos'],
              ['Un produit, beaucoup de combinaisons', 'Un configurateur 3D'],
              ['Fabrication à la commande ou sur mesure', 'Un configurateur 3D'],
              ['Produit qu’on assemble (stand, mobilier modulaire)', 'Un configurateur 3D'],
              ['Les deux à la fois', 'Photos d’ambiance et 3D pour choisir'],
            ],
          },
        },
      ],
    },
    {
      t: 'Les deux ensemble',
      b: [
        'Le plus souvent, on ne choisit pas. Les photos racontent le produit dans son décor ; la 3D sert au moment où le client compose sa version. Elles ont chacune leur place sur la page.',
        {
          tip: 'Gardez vos plus belles photos pour l’envie, et confiez le choix des options à la 3D.',
          k: 'Notre conseil',
        },
      ],
    },
    {
      t: 'Et le budget ?',
      b: [
        'Une séance photo se paie à chaque nouvelle variante. Un configurateur demande un travail au départ, puis chaque nouvelle option coûte peu à ajouter. Plus votre gamme évolue souvent, plus la 3D devient intéressante.',
      ],
    },
  ],
  check: [
    'Je sais combien de combinaisons existent pour mon produit.',
    'Je sais combien de photos il faudrait pour toutes les montrer.',
    'Mes clients me demandent des visuels de leur version.',
    'Je garde des photos d’ambiance pour donner envie.',
  ],
  faq: [
    {
      q: 'La 3D peut-elle remplacer complètement les photos ?',
      a: 'Elle peut, mais on le conseille rarement : une photo dans un vrai décor reste très efficace pour donner envie.',
    },
    {
      q: 'Peut-on tirer des images fixes de la 3D ?',
      a: 'Oui : une fois le modèle préparé, on peut en tirer des visuels pour le catalogue ou les réseaux.',
    },
  ],
  side: {
    k: 'Configurateur 3D',
    t: 'Vous hésitez ?',
    d: 'Montrez-nous votre gamme : on vous dit honnêtement si la 3D vaut le coup.',
    btn: 'Démarrer un projet',
  },
  cta: { t: 'Photos ou 3D ?', serif: 'Parlons de votre gamme.', btn: 'Démarrer un projet' },
  inside: ['Ce que font bien les photos', 'Ce que la 3D apporte', 'Les deux ensemble'],
  related: ['configurateur-3d-par-ou-commencer', 'modeles-3d-pour-le-web', 'fiches-produits-shopify'],
}
export default a
