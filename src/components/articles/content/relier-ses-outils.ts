import type { Article } from '../types'

const a: Article = {
  slug: 'relier-ses-outils',
  k: 'auto',
  cat: 'Automatisations',
  short: 'Relier ses outils',
  title: 'Relier ses outils entre eux : par où commencer',
  dek: 'Site, fichier clients, facturation, messagerie : quand chaque outil vit dans son coin, c’est l’équipe qui fait le lien à la main. Voici comment les faire se parler, sans tout changer.',
  date: '16 novembre 2026',
  author: 'Théo',
  img: '/images/f963f77cbfab80.png',
  imgAlt: 'Un port la nuit, en pixel art',
  tldr: [
    'On commence par dessiner le trajet d’une information, d’un outil à l’autre.',
    'Chaque information doit avoir un seul endroit de référence.',
    'La plupart des outils courants savent déjà échanger leurs données.',
    'Des plateformes comme Make relient les outils sans tout redévelopper.',
    'Une liaison qui échoue doit toujours prévenir quelqu’un.',
  ],
  sections: [
    {
      t: 'Dessiner le trajet d’une information',
      b: [
        'Prenez une demande de client et suivez-la : elle arrive par le site, elle est recopiée dans le fichier clients, quelqu’un est prévenu, un devis est fait, puis une facture. À chaque passage d’un outil à l’autre, quelqu’un recopie.',
        'Ce dessin, même sur une feuille, montre tout de suite où se trouvent les ressaisies et les oublis possibles.',
      ],
    },
    {
      t: 'Un seul endroit de référence',
      b: [
        'Avant de relier, on décide où vit chaque information. Les coordonnées d’un client vivent dans le fichier clients ; les montants dans la facturation. Les autres outils les lisent, sans en garder une copie qu’il faudrait mettre à jour.',
        {
          tip: 'Si une même information est tenue à jour à deux endroits, l’un des deux finit toujours par être faux.',
          k: 'La règle',
        },
      ],
    },
    {
      t: 'Comment les outils se parlent',
      b: [
        'La plupart des logiciels du quotidien savent échanger des données : ils ont une API, ou ils envoient un signal quand quelque chose se passe (une nouvelle commande, un formulaire rempli).',
        {
          table: {
            head: ['Le moyen', 'Quand l’utiliser'],
            rows: [
              ['Une plateforme comme Make ou Zapier', 'Relier des outils courants, rapidement'],
              ['Une liaison développée sur mesure', 'Des règles complexes ou un outil sans connecteur'],
              ['Un export et un import réguliers', 'En dernier recours, quand rien d’autre n’existe'],
            ],
          },
        },
      ],
    },
    {
      t: 'Prévoir les pannes',
      b: [
        'Une liaison peut échouer : un outil est indisponible, un mot de passe a changé. Une bonne automatisation le dit. On prévoit une alerte et une façon de relancer, pour qu’aucune demande ne se perde.',
        {
          ul: [
            'Une alerte quand une étape échoue.',
            'Un journal pour savoir ce qui est passé, et quand.',
            'Une personne qui sait relancer.',
          ],
        },
      ],
    },
  ],
  check: [
    'J’ai dessiné le trajet d’une demande, d’un outil à l’autre.',
    'Chaque information a un seul endroit de référence.',
    'J’ai vérifié que mes outils savent échanger leurs données.',
    'Une alerte est prévue si une liaison échoue.',
  ],
  faq: [
    {
      q: 'Make, Zapier ou du sur mesure ?',
      a: 'Une plateforme suffit dans beaucoup de cas et se met en place vite. Le sur mesure devient utile quand les règles sont complexes ou qu’un outil n’a pas de connecteur.',
    },
    {
      q: 'Nos données restent-elles chez nous ?',
      a: 'Les données passent d’un outil à l’autre, sans être stockées ailleurs que nécessaire. On choisit des services qui respectent le RGPD.',
    },
  ],
  side: {
    k: 'Audit offert',
    t: 'Trop d’outils qui ne se parlent pas ?',
    d: 'On dessine avec vous le trajet de vos informations et on vous dit quoi relier en premier.',
    btn: 'Demander l’audit offert',
  },
  cta: { t: 'Des outils isolés ?', serif: 'Relions-les.', btn: 'Demander l’audit offert' },
  inside: ['Dessiner le trajet d’une information', 'Comment les outils se parlent', 'Prévoir les pannes'],
  related: ['reperer-taches-a-automatiser', 'automatiser-devis-make', 'application-tableur-ou-logiciel'],
}
export default a
