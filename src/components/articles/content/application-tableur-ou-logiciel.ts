import type { Article } from '../types'

const a: Article = {
  slug: 'application-tableur-ou-logiciel',
  k: 'app',
  cat: 'Applications',
  short: 'Tableur, logiciel ou sur mesure',
  title: 'Tableur, logiciel du marché ou application sur mesure ?',
  dek: 'Le tableur dépanne, le logiciel du marché couvre les besoins courants, l’application sur mesure suit votre façon de travailler. Voici comment savoir où vous en êtes.',
  date: '20 novembre 2026',
  author: 'Théo',
  img: '/images/83e4db5f4a715d.png',
  imgAlt: 'Un bureau au bord de la mer, en pixel art',
  tldr: [
    'Un tableur suffit tant qu’une seule personne s’en sert et que les règles restent simples.',
    'Un logiciel du marché est le bon choix si votre métier y rentre sans contorsions.',
    'Le sur mesure devient utile quand votre façon de travailler est votre avantage.',
    'Le bon signal : vous adaptez votre travail à l’outil, au lieu de l’inverse.',
  ],
  sections: [
    {
      t: 'Quand le tableur suffit',
      b: [
        'Un tableur est rapide à mettre en place et tout le monde sait s’en servir. Pour suivre quelques dizaines de lignes, à une ou deux personnes, il fait très bien l’affaire.',
        'Les limites arrivent avec l’équipe : plusieurs versions du même fichier, des formules cassées, personne ne sait qui a modifié quoi, et des données sensibles qui circulent par e-mail.',
      ],
    },
    {
      t: 'Quand un logiciel du marché est le bon choix',
      b: [
        'Pour la comptabilité, la paie ou la gestion commerciale courante, des logiciels existent, éprouvés et maintenus. Si votre métier y rentre sans détour, inutile de réinventer : un abonnement coûte moins cher qu’un développement.',
        {
          tip: 'Essayez deux ou trois logiciels du marché avec un vrai dossier de votre activité. Si vous butez toujours sur les mêmes manques, notez-les : c’est le cahier des charges de votre futur outil.',
          k: 'Le test',
        },
      ],
    },
    {
      t: 'Quand le sur mesure devient utile',
      b: [
        {
          ul: [
            'Votre façon de travailler est ce qui vous distingue, et aucun logiciel ne la suit.',
            'Vous empilez plusieurs logiciels et un tableur pour faire le lien entre eux.',
            'Vos clients ou vos partenaires doivent accéder à une partie des informations.',
            'Vous payez des fonctions dont vous ne vous servez pas, et il manque celles dont vous avez besoin.',
          ],
        },
        'Une application sur mesure fait ce dont vous avez besoin, rien de plus, et grandit avec vous.',
      ],
    },
    {
      t: 'Comparer honnêtement',
      b: [
        {
          table: {
            head: ['', 'Tableur', 'Logiciel du marché', 'Sur mesure'],
            rows: [
              ['Mise en place', 'Immédiate', 'Rapide', 'Quelques semaines à quelques mois'],
              ['Coût', 'Presque nul', 'Un abonnement', 'Un développement, puis la maintenance'],
              ['Adapté à votre métier', 'Si c’est simple', 'Si c’est courant', 'Oui, par définition'],
              ['Travail à plusieurs', 'Fragile', 'Prévu', 'Prévu'],
            ],
          },
        },
      ],
    },
  ],
  check: [
    'Plusieurs personnes modifient le même fichier.',
    'J’ai essayé les logiciels du marché avec un vrai dossier.',
    'J’ai noté ce qui manque à chacun.',
    'Je sais quelle partie de mon travail me distingue.',
  ],
  faq: [
    {
      q: 'Peut-on reprendre les données de nos tableurs ?',
      a: 'Oui. On les importe dans l’application au moment de la mise en service, après les avoir nettoyées.',
    },
    {
      q: 'Et si nos besoins changent ?',
      a: 'Une application sur mesure évolue avec vous : chaque nouvelle fonction est chiffrée avant d’être réalisée.',
    },
  ],
  side: {
    k: 'Applications',
    t: 'Votre tableur ne suit plus ?',
    d: 'Montrez-nous comment vous travaillez : on vous dit si un logiciel existant suffit, ou ce que ferait un outil sur mesure.',
    btn: 'Démarrer un projet',
  },
  cta: { t: 'Un outil qui vous ressemble ?', serif: 'Dessinons-le ensemble.', btn: 'Démarrer un projet' },
  inside: ['Quand le tableur suffit', 'Quand le sur mesure devient utile', 'Comparer honnêtement'],
  related: ['premiere-version-saas', 'espace-client', 'relier-ses-outils'],
}
export default a
