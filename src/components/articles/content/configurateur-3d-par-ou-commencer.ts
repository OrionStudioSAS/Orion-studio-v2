import type { Article } from '../types'

const a: Article = {
  slug: 'configurateur-3d-par-ou-commencer',
  k: '3d',
  cat: 'Configurateur 3D',
  short: 'Configurateur 3D',
  title: 'Configurateur 3D : par où commencer ?',
  dek: 'Un configurateur 3D laisse vos clients composer leur produit et le voir aussitôt. Avant de parler technique, il faut savoir ce qu’on configure, pour qui, et ce qui doit sortir au bout.',
  date: '2 décembre 2026',
  author: 'Théo',
  img: '/images/cabd38389825fd.png',
  imgAlt: 'Un stand d’exposition modulable, en pixel art',
  tldr: [
    'Un configurateur sert à vendre un produit qui existe en beaucoup de variantes, pas à décorer un site.',
    'On commence par lister les options réelles et les règles entre elles, avant la 3D.',
    'Ce qui sort au bout compte autant que la 3D : un devis, un bon de commande, une demande.',
    'Une première version avec les options principales vaut mieux qu’un catalogue complet jamais fini.',
    'Les modèles 3D se préparent pour le web : légers, propres, faciles à mettre à jour.',
  ],
  sections: [
    {
      t: 'À quoi sert vraiment un configurateur',
      b: [
        'Un configurateur 3D répond à une question simple de vos clients : « à quoi ça va ressembler ? ». Quand un produit existe en plusieurs tailles, couleurs, matières ou options, les photos ne suffisent plus. On ne peut pas photographier toutes les combinaisons.',
        'Le configurateur montre exactement la version choisie, sous tous les angles. Le client décide plus vite, et vous recevez une demande précise au lieu d’un échange de dix e-mails.',
      ],
    },
    {
      t: 'Les bons signaux',
      b: [
        'Un configurateur a du sens quand vous reconnaissez une de ces situations :',
        {
          ul: [
            'Votre produit se fabrique sur mesure ou à la commande.',
            'Vos clients hésitent entre plusieurs options et vous demandent des visuels.',
            'Vos devis dépendent de nombreuses variantes, et vous les calculez à la main.',
            'Vos commerciaux passent du temps à expliquer ce qui est possible et ce qui ne l’est pas.',
          ],
        },
        {
          tip: 'Comptez les combinaisons possibles de votre produit. Si elles sont trop nombreuses pour être photographiées, la 3D devient intéressante.',
          k: 'Le test',
        },
      ],
    },
    {
      t: 'Lister les options et les règles',
      b: [
        'Avant la moindre image, on écrit ce qui se configure : les dimensions, les matières, les couleurs, les accessoires. Puis les règles entre ces options : telle matière n’existe pas dans telle couleur, tel accessoire demande une taille minimum.',
        'Ce travail est souvent le plus utile du projet. Il oblige à mettre noir sur blanc ce que votre équipe sait déjà, et il évite au client de composer un produit impossible à fabriquer.',
        {
          table: {
            head: ['Ce qu’on liste', 'Exemple'],
            rows: [
              ['Les options', 'Couleur, matière, nombre de places, pieds'],
              ['Les règles', 'Le cuir n’existe qu’en trois couleurs'],
              ['Les prix', 'Un prix de base, puis un supplément par option'],
              ['Ce qui sort au bout', 'Un devis PDF, un bon de commande, une demande de rappel'],
            ],
          },
        },
      ],
    },
    {
      t: 'Penser à ce qui sort au bout',
      b: [
        'Un configurateur qui s’arrête sur une belle image laisse le client seul au moment de décider. Il doit déboucher sur quelque chose : un devis calculé, un récapitulatif envoyé par e-mail, une commande, ou une demande qui arrive chez vous avec toutes les options choisies.',
        'C’est ce qu’on a construit pour Stand-ING : le client compose son stand en ligne, le voit en 3D et reçoit son devis sans attendre.',
      ],
    },
    {
      t: 'Commencer petit',
      b: [
        'La première version peut se limiter au produit le plus demandé et à ses options principales. On la met en ligne, on regarde ce que les clients configurent, puis on ajoute les autres produits.',
        {
          quote:
            '« Un configurateur qui couvre bien un produit vaut mieux qu’un configurateur qui couvre mal tout le catalogue. »',
        },
      ],
    },
  ],
  check: [
    'Mon produit existe en trop de variantes pour être photographié.',
    'J’ai listé les options et les règles entre elles.',
    'Je sais ce que le client reçoit à la fin (devis, récapitulatif, commande).',
    'La première version se limite à un produit ou une gamme.',
    'Je sais qui mettra à jour les prix et les options.',
  ],
  faq: [
    {
      q: 'Faut-il déjà avoir des modèles 3D ?',
      a: 'Non. On peut partir de vos plans, de vos fichiers de fabrication ou de photos, et préparer les modèles pour le web.',
    },
    {
      q: 'Le configurateur fonctionne-t-il sur téléphone ?',
      a: 'Oui, s’il est pensé pour : des modèles légers et des commandes adaptées au doigt.',
    },
    {
      q: 'Peut-on le relier à nos outils ?',
      a: 'Oui : le devis, la commande ou la demande peuvent arriver directement dans vos outils, sans ressaisie.',
    },
  ],
  side: {
    k: 'Configurateur 3D',
    t: 'Un produit à faire configurer ?',
    d: 'Racontez-nous ce qu’il a de particulier : on vous dit par quoi la première version devrait commencer.',
    btn: 'Démarrer un projet',
  },
  cta: { t: 'Un produit sur mesure ?', serif: 'Faisons-le configurer.', btn: 'Démarrer un projet' },
  inside: ['Les bons signaux', 'Lister les options et les règles', 'Une checklist en 5 points'],
  related: ['modeles-3d-pour-le-web', 'configurateur-ou-photos', 'automatiser-devis-make'],
}
export default a
