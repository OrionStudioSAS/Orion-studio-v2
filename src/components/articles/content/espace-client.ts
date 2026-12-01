import type { Article } from '../types'

const a: Article = {
  slug: 'espace-client',
  k: 'methode',
  cat: 'Méthode',
  short: 'Espace client',
  title: 'Espace client : quand faut-il en créer un ?',
  dek: 'Un espace client peut faire gagner des heures chaque semaine, ou rester vide parce que personne ne s’y connecte. Voici comment savoir si vous en avez besoin.',
  date: '19 août 2026',
  author: 'Théo',
  img: '/images/bc4f84b8174216.png',
  imgAlt: 'Un atelier d’horloger, ses pendules et ses outils, en pixel art',
  tldr: [
    'Un espace client a du sens quand vos clients reviennent souvent chercher quelque chose.',
    'Le bon signal : votre équipe répond chaque semaine aux mêmes demandes (documents, suivi, réservations).',
    'Commencez par une ou deux fonctions vraiment utiles, pas par un portail complet.',
    'La connexion doit être simple, sinon personne ne l’utilisera.',
    'Sécurité et données personnelles se prévoient dès le départ.',
  ],
  sections: [
    {
      t: 'Ce qu’on appelle un espace client',
      b: [
        'Un espace client (ou espace membre) est une partie du site accessible avec un identifiant. Chaque client y retrouve ce qui le concerne : ses documents, ses commandes, ses réservations, l’avancement de son dossier, ses échanges avec vous.',
        'Bien conçu, il remplace des dizaines d’e-mails et d’appels. Mal pensé, il devient une étape de plus que vos clients contournent en vous appelant quand même.',
      ],
    },
    {
      t: 'Les signaux qui ne trompent pas',
      b: [
        'Un espace client devient utile quand vous reconnaissez au moins une de ces situations :',
        {
          ul: [
            'Vos clients vous demandent régulièrement des documents (factures, contrats, attestations).',
            'Ils appellent pour savoir où en est leur commande ou leur dossier.',
            'Ils réservent ou modifient des créneaux, et vous gérez tout à la main.',
            'Vous avez des membres ou des abonnés qui ont accès à des contenus réservés.',
            'Vos clients doivent vous transmettre des fichiers ou des informations au fil du projet.',
          ],
        },
        {
          tip: 'Notez pendant deux semaines les demandes répétitives que reçoit votre équipe. Si les mêmes reviennent, vous tenez votre première fonction.',
          k: 'Le test',
        },
      ],
    },
    {
      t: 'Les cas où ce n’est pas la peine',
      b: [
        'Si vos clients achètent une fois et ne reviennent pas, ou si vos échanges tiennent dans deux e-mails, un espace client ajoute de la complexité sans rien apporter. Un bon formulaire et un e-mail de confirmation clair suffisent souvent.',
        {
          quote:
            '« Un espace client n’est utile que si le client y gagne quelque chose. S’il y gagne seulement un mot de passe de plus, il ne reviendra pas. »',
        },
      ],
    },
    {
      t: 'Par quoi commencer',
      b: [
        'La tentation est de tout prévoir d’un coup. Mieux vaut commencer par la fonction qui répond à la demande la plus fréquente, la mettre en ligne, observer, puis ajouter la suivante.',
        {
          table: {
            head: ['Activité', 'Première fonction utile'],
            rows: [
              ['Cabinet, agence de services', 'Documents et suivi du dossier'],
              ['Golf, club, association', 'Inscriptions, résultats, cotisations'],
              ['E-commerce', 'Historique des commandes et retours'],
              ['Formation, coaching', 'Accès aux contenus et aux séances'],
              ['Artisan, BTP', 'Devis, photos de chantier, factures'],
            ],
          },
        },
      ],
    },
    {
      t: 'Une connexion qui ne décourage pas',
      b: [
        'La connexion est le premier obstacle. Plus elle est simple, plus l’espace est utilisé.',
        {
          ul: [
            'Un lien de connexion envoyé par e-mail évite d’avoir à retenir un mot de passe.',
            'La connexion doit rester active sur un appareil de confiance.',
            'Créez les comptes vous-même quand c’est possible, plutôt que de demander une inscription.',
            'Le premier écran montre tout de suite l’information utile, pas un tableau de bord vide.',
          ],
        },
      ],
    },
    {
      t: 'Sécurité et données personnelles',
      b: [
        'Un espace client contient des données personnelles, parfois sensibles. Quelques règles de base : connexion chiffrée, accès limité à ce qui concerne chaque client, possibilité de supprimer son compte, sauvegardes, et une politique de confidentialité à jour qui explique ce que vous conservez et pourquoi.',
        'Ces sujets se traitent dès la conception. Les rajouter après coup coûte toujours plus cher.',
      ],
    },
  ],
  check: [
    'J’ai identifié une demande répétitive que l’espace client remplacerait.',
    'Mes clients reviennent régulièrement chercher quelque chose.',
    'La première version se limite à une ou deux fonctions.',
    'La connexion se fait sans mot de passe compliqué.',
    'Chaque client ne voit que ce qui le concerne.',
    'Ma politique de confidentialité couvre l’espace client.',
  ],
  faq: [
    {
      q: 'Peut-on ajouter un espace client à un site existant ?',
      a: 'Oui dans la plupart des cas. Il peut être développé à part et relié au site, sans tout refaire. On regarde d’abord la technologie du site actuel.',
    },
    {
      q: 'Faut-il une application mobile ?',
      a: 'Rarement au départ. Un espace client bien conçu fonctionne très bien dans le navigateur du téléphone, sans passer par les stores.',
    },
    {
      q: 'Peut-on le relier à nos outils existants ?',
      a: 'Oui : facturation, CRM, logiciel de réservation… Ces connexions évitent la double saisie, mais il faut vérifier que vos outils le permettent.',
    },
  ],
  side: {
    k: 'Sur-mesure',
    t: 'Vos clients vous demandent toujours la même chose ?',
    d: 'Racontez-nous : on vous dit si un espace client vous ferait gagner du temps, et par quoi commencer.',
    btn: 'Démarrer un projet',
  },
  cta: { t: 'Un espace pour vos clients ?', serif: 'Commençons par l’essentiel.', btn: 'Démarrer un projet' },
  inside: [
    'Les signaux qui ne trompent pas',
    'Une première fonction par métier',
    'Une checklist en 6 points',
  ],
  related: ['automatiser-devis-make', 'site-de-golf-reservation', 'shopify-webflow-ou-sur-mesure'],
}
export default a
