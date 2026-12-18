import type { Article } from '../types'

const a: Article = {
  slug: 'reperer-taches-a-automatiser',
  k: 'auto',
  cat: 'Automatisations',
  short: 'Tâches à automatiser',
  title: 'Repérer les tâches à automatiser dans son entreprise',
  dek: 'Les meilleures automatisations ne sont pas les plus impressionnantes : ce sont celles qui suppriment une tâche répétitive que tout le monde fait sans y penser. Voici comment les trouver.',
  date: '28 novembre 2026',
  author: 'Julien',
  img: '/images/aee46e2ea20958.png',
  imgAlt: 'Une table de plans, en pixel art',
  tldr: [
    'Une bonne tâche à automatiser est répétitive, suit toujours les mêmes règles et ne demande pas de jugement.',
    'Le signe le plus sûr : un copier-coller d’un outil à un autre.',
    'On note pendant deux semaines ce qui revient, avant de choisir.',
    'On commence par une seule automatisation, celle qui revient le plus souvent.',
    'Les décisions restent humaines : l’automatisation prépare, vous validez.',
  ],
  sections: [
    {
      t: 'Ce qui fait une bonne candidate',
      b: [
        'Une tâche s’automatise bien quand elle coche ces trois cases : elle revient souvent, elle suit toujours les mêmes règles, et elle ne demande pas de décision. Recopier une demande dans un tableur, envoyer le même e-mail de confirmation, ranger une facture dans le bon dossier.',
        'À l’inverse, tout ce qui demande d’apprécier une situation (répondre à un client mécontent, fixer un prix particulier) reste entre vos mains.',
      ],
    },
    {
      t: 'Les signaux à repérer',
      b: [
        {
          ul: [
            'Quelqu’un copie une information d’un outil pour la coller dans un autre.',
            'Le même e-mail part plusieurs fois par semaine, à peine modifié.',
            'Des relances sont oubliées parce qu’elles dépendent de la mémoire de quelqu’un.',
            'Un fichier est mis à jour à la main à partir d’un autre.',
            'Une information arrive, et il faut prévenir quelqu’un.',
          ],
        },
        {
          tip: 'Pendant deux semaines, chaque membre de l’équipe note les tâches qu’il refait à l’identique. Le même mot revient souvent ? Vous tenez votre première automatisation.',
          k: 'Le test',
        },
      ],
    },
    {
      t: 'Choisir par où commencer',
      b: [
        'Une fois la liste faite, on classe chaque tâche selon deux questions : combien de fois revient-elle, et quelle est la gêne quand elle est oubliée ou mal faite ?',
        {
          table: {
            head: ['La tâche', 'Ce qu’on regarde'],
            rows: [
              ['Revient chaque jour', 'Le temps gagné s’additionne vite'],
              ['Source d’erreurs', 'Une erreur de saisie coûte parfois plus que le temps'],
              ['Oubliée de temps en temps', 'Les relances et rappels sont des candidats idéaux'],
              ['Rare et différente à chaque fois', 'Mieux vaut la garder à la main'],
            ],
          },
        },
      ],
    },
    {
      t: 'Ce qu’on garde à la main',
      b: [
        'Automatiser ne veut pas dire tout confier à une machine. Une bonne automatisation prépare le travail et vous laisse la décision : le devis est prêt, vous le validez ; le client est relancé, mais seulement si vous ne l’avez pas déjà fait.',
        {
          quote:
            '« L’objectif n’est pas de retirer les gens de la boucle, mais de leur retirer ce qui ne demande pas leur attention. »',
        },
      ],
    },
  ],
  check: [
    'J’ai noté pendant deux semaines les tâches qui reviennent.',
    'J’ai repéré les copier-coller d’un outil à l’autre.',
    'J’ai classé les tâches par fréquence et par gêne quand elles sont oubliées.',
    'Je commence par une seule automatisation.',
    'Je sais quelles décisions restent humaines.',
  ],
  faq: [
    {
      q: 'Faut-il changer d’outils pour automatiser ?',
      a: 'Rarement. La plupart des outils courants peuvent être reliés entre eux. On part de ce que vous utilisez déjà.',
    },
    {
      q: 'Que se passe-t-il si une automatisation tombe en panne ?',
      a: 'Elle doit prévenir quelqu’un. On prévoit toujours une alerte, pour qu’aucune demande ne se perde en silence.',
    },
  ],
  side: {
    k: 'Audit offert',
    t: 'Vous ne savez pas par où commencer ?',
    d: 'On regarde avec vous comment vous travaillez et on vous dit ce qui vaut la peine d’être automatisé.',
    btn: 'Demander l’audit offert',
  },
  cta: { t: 'Des tâches qui reviennent ?', serif: 'Faisons-les tourner seules.', btn: 'Demander l’audit offert' },
  inside: ['Les signaux à repérer', 'Choisir par où commencer', 'Une checklist en 5 points'],
  related: ['relier-ses-outils', 'automatiser-devis-make', 'espace-client'],
}
export default a
