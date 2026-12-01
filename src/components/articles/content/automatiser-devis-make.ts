import type { Article } from '../types'

const a: Article = {
  slug: 'automatiser-devis-make',
  k: 'auto',
  cat: 'Automatisations',
  short: 'Automatiser ses devis',
  title: 'Automatiser ses devis avec Make : un exemple pas à pas',
  dek: 'Un client remplit un formulaire, et il reçoit son devis en PDF quelques minutes plus tard, sans que personne ne recopie quoi que ce soit. Voici comment on le construit.',
  date: '23 septembre 2026',
  author: 'Théo',
  img: '/images/8353e035bb2d3a.png',
  imgAlt: 'Un moulin à eau au bord d’une rivière, en pixel art',
  tldr: [
    'Make relie vos outils entre eux sans développement : formulaire, tableur, document, e-mail.',
    'Le principe : un déclencheur (le formulaire), puis une suite d’étapes qui s’enchaînent.',
    'Le devis part d’un modèle de document que vous gardez la main pour modifier.',
    'Gardez une validation humaine tant que les calculs ne sont pas parfaitement fiables.',
    'Commencez petit : un seul type de devis, puis étendez.',
  ],
  sections: [
    {
      t: 'Le problème de départ',
      b: [
        'Dans beaucoup d’entreprises, un devis suit le même chemin : une demande arrive par e-mail ou par formulaire, quelqu’un recopie les informations dans un tableur, calcule le prix, ouvre un modèle Word, remplit les champs, exporte en PDF, puis l’envoie. Vingt minutes, parfois plus, pour un document qui suit toujours la même logique.',
        'Quand cette logique est stable, elle peut être automatisée. Make (anciennement Integromat) est l’un des outils les plus simples pour le faire.',
      ],
    },
    {
      t: 'Make en deux mots',
      b: [
        'Make fonctionne avec des « scénarios » : un déclencheur (un formulaire envoyé, un e-mail reçu, une ligne ajoutée) lance une suite de modules, chacun relié à un outil (Google Sheets, Gmail, votre CRM…). On construit le scénario visuellement, en reliant des blocs.',
        {
          tip: 'Make facture selon le nombre d’opérations exécutées. Une offre gratuite permet de tester ; vérifiez les tarifs à jour avant de lancer un usage régulier.',
          k: 'Côté prix',
        },
      ],
    },
    {
      t: 'Le scénario, étape par étape',
      b: [
        'Prenons un exemple simple : une entreprise de nettoyage qui chiffre selon la surface, la fréquence et le type de locaux.',
        { h3: '1. Le formulaire' },
        'Sur le site, le formulaire demande ce qui sert au calcul : surface, fréquence, type de locaux, ville, coordonnées. À l’envoi, il transmet les réponses à Make grâce à un webhook (une adresse qui reçoit les données).',
        { h3: '2. Le calcul' },
        'Make récupère les réponses et calcule le prix. Pour une grille simple, les formules de Make suffisent. Pour une grille plus riche, on la place dans un Google Sheets : Make y écrit les réponses et relit le prix calculé par le tableur. Vous gardez ainsi la main sur vos tarifs, sans toucher au scénario.',
        { h3: '3. Le document' },
        'À partir d’un modèle Google Docs contenant des balises (comme {{client}} ou {{montant}}), Make crée une copie remplie avec les bonnes valeurs, puis l’exporte en PDF.',
        { h3: '4. L’envoi' },
        'Le PDF part par e-mail au client, avec un message préparé. Une copie arrive chez vous, et la demande est enregistrée dans votre tableur ou votre CRM pour le suivi.',
        {
          code: [
            'Formulaire du site',
            '  → Webhook Make (réception des réponses)',
            '  → Google Sheets (calcul du prix selon votre grille)',
            '  → Google Docs (copie du modèle, champs remplis)',
            '  → Export PDF',
            '  → Gmail (envoi au client + copie interne)',
            '  → CRM ou tableur (suivi de la demande)',
          ],
        },
      ],
    },
    {
      t: 'Garder la main',
      b: [
        'Automatiser ne veut pas dire tout lâcher. Tant que le scénario est jeune, on peut ajouter une étape de validation : le devis est préparé, mais il vous est d’abord envoyé pour relecture, avec un bouton pour l’approuver. Une fois que vous avez confiance, l’envoi devient direct.',
        {
          quote: '« Une bonne automatisation fait le travail répétitif, et vous laisse les décisions. »',
        },
        'Prévoyez aussi les erreurs : un champ vide, une surface farfelue, un service indisponible. Make permet de gérer ces cas (alerte par e-mail, demande mise de côté) plutôt que d’envoyer un devis faux.',
      ],
    },
    {
      t: 'Ce que ça change',
      b: [
        {
          table: {
            head: ['', 'Avant', 'Après'],
            rows: [
              ['Délai de réponse', 'Quelques heures à quelques jours', 'Quelques minutes'],
              ['Saisie manuelle', 'À chaque demande', 'Aucune'],
              ['Erreurs de recopie', 'Possibles', 'Supprimées'],
              ['Suivi des demandes', 'Dispersé', 'Centralisé'],
            ],
          },
        },
        'Le gain le plus visible est la rapidité : un prospect qui reçoit son devis pendant qu’il compare encore les offres a plus de chances de vous choisir.',
      ],
    },
    {
      t: 'Quand Make ne suffit plus',
      b: [
        'Make est idéal pour des enchaînements clairs entre outils existants. Si vos devis demandent une configuration complexe (options dépendantes, visuels générés, signature, paiement d’acompte), un outil développé sur-mesure devient plus adapté et plus économique à long terme.',
      ],
    },
  ],
  check: [
    'Ma grille de prix est écrite noir sur blanc.',
    'Mon formulaire demande toutes les informations utiles au calcul.',
    'J’ai un modèle de devis avec des champs à remplir.',
    'Le scénario prévoit les cas d’erreur.',
    'Une validation humaine est en place au démarrage.',
    'Chaque demande est enregistrée pour le suivi.',
  ],
  faq: [
    {
      q: 'Faut-il savoir coder pour utiliser Make ?',
      a: 'Non pour les scénarios simples. Pour des calculs ou des connexions plus poussés, un peu d’accompagnement fait gagner beaucoup de temps.',
    },
    {
      q: 'Make ou Zapier ?',
      a: 'Les deux font le même métier. Make est souvent plus souple pour les scénarios à plusieurs branches, Zapier plus simple à prendre en main. Le choix dépend aussi des outils que vous utilisez.',
    },
    {
      q: 'Mes données sont-elles en sécurité ?',
      a: 'Elles transitent par Make et par les outils reliés. Vérifiez où sont hébergées les données et limitez ce qui circule au strict nécessaire, surtout s’il s’agit de données personnelles.',
    },
  ],
  side: {
    k: 'Automatisations',
    t: 'Combien de temps perdez-vous en recopie ?',
    d: 'Décrivez-nous une tâche répétitive : on vous dit si elle peut être automatisée, et comment.',
    btn: 'Démarrer un projet',
  },
  cta: { t: 'Une tâche qui revient chaque jour ?', serif: 'Automatisons-la.', btn: 'Démarrer un projet' },
  inside: ['Un scénario complet', 'Un tableau avant / après', 'Une checklist en 6 points'],
  related: ['espace-client', 'cahier-des-charges-refonte', 'shopify-webflow-ou-sur-mesure'],
}
export default a
