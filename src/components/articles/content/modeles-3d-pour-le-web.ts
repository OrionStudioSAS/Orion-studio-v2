import type { Article } from '../types'

const a: Article = {
  slug: 'modeles-3d-pour-le-web',
  k: '3d',
  cat: 'Configurateur 3D',
  short: 'Modèles 3D pour le web',
  title: 'Préparer ses modèles 3D pour le web',
  dek: 'Un fichier 3D pensé pour la fabrication ou pour une belle image n’est pas fait pour s’afficher dans un navigateur. Voici ce qu’on fait pour qu’il soit léger, net et facile à faire évoluer.',
  date: '24 novembre 2026',
  author: 'Julien',
  img: '/images/39a74e2967868d.png',
  imgAlt: 'Un atelier de menuiserie, en pixel art',
  tldr: [
    'Les fichiers de fabrication sont trop lourds et trop détaillés pour le web.',
    'On simplifie la forme, sans toucher à ce que l’œil voit.',
    'Les matières se décrivent avec des textures légères, réutilisées partout.',
    'Chaque option du configurateur devient une pièce qu’on peut afficher ou cacher.',
    'Le format glTF est le standard du web pour la 3D.',
  ],
  sections: [
    {
      t: 'Pourquoi on ne peut pas reprendre le fichier tel quel',
      b: [
        'Les fichiers de conception (CAO) décrivent chaque vis et chaque perçage, parce qu’ils servent à fabriquer. Les fichiers de rendu, eux, visent une image parfaite, quitte à mettre plusieurs minutes à la calculer.',
        'Dans un navigateur, la scène doit s’afficher en une fraction de seconde, y compris sur un téléphone. Il faut donc un modèle préparé pour ça.',
      ],
    },
    {
      t: 'Alléger la forme',
      b: [
        'On garde ce que l’œil voit et on retire le reste : les pièces cachées, les détails invisibles à distance, les surfaces intérieures. Les courbes sont décrites avec juste assez de facettes pour rester douces.',
        {
          tip: 'Regardez votre produit à la distance où le client le verra à l’écran. Tout détail qu’on ne distingue pas à cette distance peut partir.',
          k: 'Le repère',
        },
      ],
    },
    {
      t: 'Les matières',
      b: [
        'Le bois, le tissu, le métal se décrivent avec des textures : des images qui donnent la couleur, le relief et la brillance. On les garde légères et on les réutilise d’une pièce à l’autre.',
        'Pour un configurateur, chaque matière proposée au client devient un réglage qu’on peut changer à la volée, sans recharger le modèle.',
      ],
    },
    {
      t: 'Découper selon les options',
      b: [
        'Un configurateur affiche, cache ou remplace des pièces. Le modèle doit donc être découpé de la même façon que vos options :',
        {
          ul: [
            'une pièce par élément qu’on peut ajouter ou retirer ;',
            'des noms clairs, qui reprennent ceux de votre catalogue ;',
            'des points d’accroche pour les accessoires ;',
            'des dimensions qui peuvent s’étirer quand la taille est réglable.',
          ],
        },
      ],
    },
    {
      t: 'Le bon format',
      b: [
        'Sur le web, le format de référence est le glTF (et sa version en un seul fichier, le GLB). Il est léger, bien pris en charge par les navigateurs, et se compresse très bien.',
        {
          table: {
            head: ['Fichier de départ', 'Ce qu’on en fait'],
            rows: [
              ['CAO (STEP, SolidWorks…)', 'On simplifie la forme puis on exporte en glTF'],
              ['Fichier de rendu (Blender, 3ds Max…)', 'On allège les textures et la géométrie'],
              ['Plans et photos seulement', 'On modélise directement pour le web'],
            ],
          },
        },
      ],
    },
  ],
  check: [
    'J’ai les fichiers de conception ou des plans précis.',
    'Les pièces cachées ou invisibles sont retirées.',
    'Les matières utilisent des textures légères et réutilisées.',
    'Le modèle est découpé comme mes options.',
    'Le modèle est exporté en glTF ou GLB.',
  ],
  faq: [
    {
      q: 'Peut-on partir de nos fichiers de fabrication ?',
      a: 'Oui, c’est souvent le meilleur point de départ : les dimensions sont justes. On les simplifie ensuite pour le web.',
    },
    {
      q: 'Qui met à jour les modèles quand le produit change ?',
      a: 'Si les pièces sont bien découpées, ajouter une couleur ou une matière se fait sans refaire le modèle. Pour une nouvelle pièce, on la prépare et on l’ajoute.',
    },
  ],
  side: {
    k: 'Configurateur 3D',
    t: 'Des fichiers 3D qui dorment ?',
    d: 'Envoyez-nous ce que vous avez : on vous dit ce qu’on peut en tirer pour le web.',
    btn: 'Démarrer un projet',
  },
  cta: { t: 'Vos produits en 3D ?', serif: 'Préparons-les pour le web.', btn: 'Démarrer un projet' },
  inside: ['Alléger la forme', 'Découper selon les options', 'Le bon format'],
  related: ['configurateur-3d-par-ou-commencer', 'configurateur-ou-photos', 'vitesse-de-site'],
}
export default a
