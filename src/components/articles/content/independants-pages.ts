import type { Article } from '../types'

const a: Article = {
  slug: 'independants-pages-indispensables',
  k: 'guides',
  cat: 'Guides',
  short: 'Les cinq pages des indépendants',
  title: 'Indépendants : les cinq pages indispensables de votre site',
  dek: 'Pas besoin de vingt pages pour trouver des clients. Cinq pages bien faites suffisent, à condition que chacune ait un rôle précis.',
  date: '26 août 2026',
  author: 'Julien',
  img: '/images/b177a26d522956.png',
  imgAlt: 'Un bureau avec un carnet et un ordinateur, face à la mer, en pixel art',
  tldr: [
    'L’accueil dit en une phrase ce que vous faites, pour qui et où.',
    'La page services détaille vos offres avec des exemples et, si possible, des prix.',
    'La page « à propos » montre la personne derrière le métier.',
    'Les réalisations et les avis prouvent que vous savez faire.',
    'Le contact rend la prise de contact facile, sur tous les appareils.',
  ],
  sections: [
    {
      t: 'Moins de pages, plus de clarté',
      b: [
        'Un indépendant n’a pas besoin d’un site immense. Il a besoin d’un site qui répond aux questions d’un client potentiel, dans l’ordre où il se les pose : est-ce que cette personne fait ce dont j’ai besoin ? Est-ce qu’elle le fait bien ? Comment la joindre ?',
        'Cinq pages couvrent ces questions. Chacune a un rôle, et un seul.',
      ],
    },
    {
      t: '1. L’accueil : se reconnaître en cinq secondes',
      b: [
        'Le visiteur doit comprendre immédiatement s’il est au bon endroit. Le haut de la page dit ce que vous faites, pour qui et où, en une phrase simple, suivie d’un bouton vers le contact.',
        {
          table: {
            head: ['Trop vague', 'Clair'],
            rows: [
              [
                '« Des solutions sur mesure pour vos projets »',
                '« Électricien à Meaux, rénovation et dépannage pour les particuliers »',
              ],
              [
                '« Accompagner votre transformation »',
                '« Comptable pour les artisans et commerçants d’Île-de-France »',
              ],
            ],
          },
        },
        'Plus bas, l’accueil résume les autres pages : vos services principaux, deux ou trois réalisations, quelques avis.',
      ],
    },
    {
      t: '2. Les services : ce que vous faites, concrètement',
      b: [
        'Une page (ou une section par service si vous en avez plusieurs) qui explique ce que comprend chaque prestation, comment elle se déroule et combien de temps elle prend.',
        {
          tip: 'Afficher un prix de départ (« à partir de… ») filtre les demandes qui ne correspondent pas à votre budget et rassure les autres. Si vos prix varient trop, expliquez de quoi ils dépendent.',
          k: 'Les prix',
        },
      ],
    },
    {
      t: '3. À propos : la personne derrière le métier',
      b: [
        'Quand on choisit un indépendant, on choisit une personne. Une vraie photo, votre parcours, ce qui vous a amené à ce métier, votre façon de travailler : cette page crée la confiance que les grandes entreprises obtiennent par leur taille.',
        {
          quote:
            '« Un client hésite rarement sur la compétence. Il hésite sur la personne avec qui il va travailler. »',
        },
      ],
    },
    {
      t: '4. Réalisations et avis : la preuve',
      b: [
        'Montrez ce que vous avez fait : photos avant / après, projets réalisés, cas clients en quelques lignes (le besoin, ce que vous avez fait, le résultat). Ajoutez les avis de vos clients, avec leur nom ou leur entreprise s’ils l’acceptent.',
        'Si vous débutez, montrez vos premiers travaux, même modestes, et demandez systématiquement un avis à vos premiers clients. Quelques preuves réelles valent mieux qu’une page vide.',
      ],
    },
    {
      t: '5. Contact : rendre le premier pas facile',
      b: [
        {
          ul: [
            'Un formulaire court : nom, moyen de contact, message. Pas plus.',
            'Un numéro de téléphone cliquable sur mobile.',
            'Votre zone d’intervention et vos horaires.',
            'Un délai de réponse annoncé, et tenu.',
          ],
        },
        'Le bouton de contact doit être accessible depuis chaque page, pas seulement depuis le menu.',
      ],
    },
    {
      t: 'Et les mentions légales',
      b: [
        'Elles ne comptent pas parmi les cinq, mais elles sont obligatoires : identité de l’éditeur du site, numéro SIRET, hébergeur, et une politique de confidentialité dès que vous collectez des données (via un formulaire, par exemple).',
      ],
    },
  ],
  check: [
    'Mon accueil dit en une phrase ce que je fais, pour qui et où.',
    'Chaque service est expliqué, avec un prix de départ si possible.',
    'Ma page « à propos » a une vraie photo.',
    'J’affiche des réalisations et des avis réels.',
    'Mon formulaire de contact tient en trois champs.',
    'Mon téléphone est cliquable sur mobile.',
    'Les mentions légales sont en place.',
  ],
  faq: [
    {
      q: 'Faut-il un blog ?',
      a: 'Ce n’est pas indispensable au départ. Un blog aide le référencement s’il est alimenté régulièrement avec des articles utiles à vos clients ; sinon, mieux vaut soigner les cinq pages essentielles.',
    },
    {
      q: 'Une seule page peut-elle suffire ?',
      a: 'Pour démarrer, une page bien construite avec ces cinq sections peut suffire. Séparer en plusieurs pages aide ensuite le référencement, chaque service pouvant être trouvé sur Google.',
    },
    {
      q: 'Combien de temps pour créer ce site ?',
      a: 'Avec des contenus prêts, quelques semaines. Le plus long est souvent de rassembler les textes, les photos et les avis : commencez par là.',
    },
  ],
  side: {
    k: 'Indépendants',
    t: 'Votre site fait-il son travail ?',
    d: 'On analyse votre site gratuitement et on vous dit quelles pages manquent ou freinent les demandes.',
    btn: 'Analyser mon site',
  },
  cta: { t: 'Un site qui vous ressemble ?', serif: 'Cinq pages, bien faites.', btn: 'Démarrer un projet' },
  inside: ['Cinq pages et leur rôle', 'Des exemples de phrases d’accroche', 'Une checklist en 7 points'],
  related: ['seo-local-fiche-google', 'cahier-des-charges-refonte', 'vitesse-de-site'],
}
export default a
