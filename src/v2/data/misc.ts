import { CUR, IS_STUDIO } from '../../site'

/** Le contenu de la FAQ et des pages légales, repris des pages d'origine. */
type LBlock = string | { h3: string } | { ul: string[] }
export type Legal = { title: string; lead: string; upd: string; secs: { t: string; b: LBlock[] }[] }

export const FAQ_PAGE: { a: string; b: string; cats: { t: string; items: { q: string; a: string }[] }[] } = {
  a: 'Questions fréquentes',
  b: 'sur nos sites, nos délais et nos tarifs.',
  cats: [
    {
      t: 'Budget & devis',
      items: [
        {
          q: 'Combien coûte un site internet ?',
          a: 'Chaque projet est chiffré sur devis après un premier échange. Le prix dépend du nombre de pages, des fonctionnalités (réservation, boutique, espace client) et du niveau de sur-mesure. Dans le formulaire de contact, vous indiquez une fourchette de budget : on vous oriente vers la bonne approche dès le premier appel.',
        },
        {
          q: 'Le devis est-il gratuit ?',
          a: 'Oui. Le premier échange et le devis sont gratuits et sans engagement. L’analyse de votre site actuel, avec sa maquette personnalisée, l’est aussi.',
        },
        {
          q: 'Comment se passe le paiement ?',
          a: 'Un acompte à la signature, puis des échéances calées sur les étapes du projet (maquettes validées, mise en ligne). L’échéancier exact figure dans le devis.',
        },
        {
          q: 'Le prix peut-il changer en cours de projet ?',
          a: 'Non, pas sans votre accord. Le devis fixe un périmètre ; si vous souhaitez ajouter une fonctionnalité en route, on vous chiffre l’ajout avant de le réaliser.',
        },
      ],
    },
    {
      t: 'Délais & méthode',
      items: [
        {
          q: 'Combien de temps faut-il pour un site ?',
          a: 'Un site vitrine prend en moyenne 4 à 8 semaines, selon sa complexité et le rythme des échanges. Une boutique ou une application demande davantage : le planning est fixé dans le devis.',
        },
        {
          q: 'Comment se déroule un projet ?',
          a: 'Cinq étapes : cadrer (objectifs, arborescence, devis), designer (maquettes validées écran par écran), développer (préprod ouverte pour tester), lancer (mise en ligne, formation), puis faire grandir si vous le souhaitez.',
        },
        {
          q: 'Comment suis-je informé de l’avancement ?',
          a: 'On vous tient au courant à chaque étape : vous voyez où en est le projet et vous validez avant qu’on passe à la suite.',
        },
        {
          q: 'Qui sont mes interlocuteurs ?',
          a: 'Les associés du studio, Julien et Théo. Pas de commercial ni de chef de projet intermédiaire : vous parlez directement à ceux qui conçoivent et développent votre site.',
        },
      ],
    },
    {
      t: 'Technique',
      items: [
        {
          q: 'Webflow, Shopify, WordPress ou code sur mesure ?',
          a: 'On choisit selon votre projet et votre équipe : Webflow pour un site vitrine que vous gérez facilement, Shopify pour l’e-commerce, du code sur mesure (Next.js, React) pour les applications et les besoins spécifiques.',
        },
        {
          q: 'Pourrai-je modifier mon site seul ?',
          a: 'Oui. On vous livre un back-office adapté et on vous forme à son utilisation. Textes, images, pages et actualités se modifient sans connaissances techniques.',
        },
        {
          q: 'Reprenez-vous un site existant ?',
          a: 'Oui, après un audit. On vous dit franchement s’il vaut mieux le faire évoluer ou repartir de zéro, et pourquoi.',
        },
        {
          q: 'Le site sera-t-il rapide et accessible ?',
          a: 'Oui. Images optimisées, code léger, contrastes lisibles et navigation au clavier sont vérifiés avant chaque mise en ligne.',
        },
        {
          q: 'Où mon site est-il hébergé ?',
          a: 'Selon la technologie : chez Webflow ou Shopify, ou sur un hébergeur adapté pour le code sur mesure. On vous recommande la solution la plus simple et la plus fiable pour votre cas.',
        },
      ],
    },
    {
      t: 'SEO, GEO & publicité',
      items: [
        {
          q: 'Le SEO est-il inclus dans la création de site ?',
          a: 'Oui. Un SEO complet (technique, contenus, suivi des positions) et un GEO complet (réponses claires, données structurées, suivi dans les IA) sont inclus dans le devis de chacun de nos clients.',
        },
        {
          q: 'Qu’est-ce que le GEO ?',
          a: 'Le GEO regroupe les actions qui aident les IA comme ChatGPT, Perplexity ou les aperçus IA de Google à comprendre votre activité et à citer votre marque dans leurs réponses.',
        },
        {
          q: 'Garantissez-vous la première position sur Google ?',
          a: 'Non, et personne ne peut le garantir honnêtement. On s’engage sur un travail mesurable : corrections, contenus et suivi mensuel des positions et des demandes.',
        },
        {
          q: 'Gérez-vous les campagnes SEA ?',
          a: 'Oui : audit, création des campagnes, pages d’atterrissage et pilotage mensuel, avec un suivi des conversions de l’annonce jusqu’à la demande.',
        },
      ],
    },
    {
      t: 'Après la mise en ligne',
      items: [
        {
          q: 'Que se passe-t-il après la mise en ligne ?',
          a: 'On reste disponibles pour les corrections et les questions. Vous pouvez ensuite choisir un suivi régulier (évolutions, SEO, maintenance) ou nous solliciter ponctuellement.',
        },
        {
          q: 'Proposez-vous une maintenance ?',
          a: 'Oui : mises à jour, sauvegardes, surveillance et petites évolutions. Le contenu de la maintenance dépend de la technologie de votre site et vous est proposé au devis.',
        },
        {
          q: 'Serai-je propriétaire de mon site ?',
          a: 'Oui. Le nom de domaine, les contenus et les accès sont à votre nom ; les conditions précises sur le code figurent dans le devis.',
        },
      ],
    },
    {
      t: 'Analyse gratuite',
      items: [
        {
          q: 'Qu’est-ce que l’analyse gratuite ?',
          a: 'Vous saisissez l’adresse de votre site et vos coordonnées. On étudie le design, le SEO, la vitesse et la conversion, puis on vous envoie l’analyse et une maquette de page d’accueil personnalisée.',
        },
        {
          q: 'Est-ce vraiment sans engagement ?',
          a: 'Oui. L’analyse est à vous, que vous travailliez avec nous ensuite ou non.',
        },
        {
          q: 'Sous quel délai vais-je la recevoir ?',
          a: 'Sous quelques jours ouvrés, par e-mail. On vous propose ensuite un appel de 30 minutes pour en parler, si vous le souhaitez.',
        },
      ],
    },
    {
      t: 'International',
      items: [
        {
          q: 'Travaillez-vous en anglais et à distance ?',
          a: 'Oui. Le studio est basé à Paris et travaille partout en France et à l’international, en français ou en anglais, sur place ou à distance.',
        },
        {
          q: 'Pouvez-vous créer un site multilingue ?',
          a: 'Oui : versions par langue, URL et balises hreflang propres, et un back-office pour gérer les traductions.',
        },
      ],
    },
  ],
}

export const LEGAL: Record<'mentions' | 'confidentialite', Legal> = {
  mentions: {
    title: 'Mentions légales',
    lead: 'Qui édite ce site, qui l’héberge, et ce que vous pouvez en faire.',
    upd: 'Dernière mise à jour : 4 novembre 2026',
    secs: [
      {
        t: 'Éditeur du site',
        b: [
          `Le site ${IS_STUDIO ? 'orion-studio.fr' : CUR.domain} est édité par Orion Studio, société par actions simplifiée (SAS) au capital de [capital social à compléter].`,
          'Siège social : 60 rue François Ier, 75008 Paris. RCS 938 775 368. Numéro de TVA intracommunautaire : [à compléter].',
          'Contact : hello@orion-studio.io.',
        ],
      },
      {
        t: 'Directeur de la publication',
        b: ['[Nom et fonction à compléter].'],
      },
      {
        t: 'Hébergement',
        b: ['Le site est hébergé par [nom, adresse et téléphone de l’hébergeur à compléter].'],
      },
      {
        t: 'Propriété intellectuelle',
        b: [
          'Les textes, illustrations, logos, maquettes et le code de ce site sont la propriété d’Orion Studio, sauf mention contraire. Toute reproduction, représentation ou adaptation, totale ou partielle, sans autorisation écrite préalable est interdite.',
          'Les noms, logos et captures des réalisations présentées restent la propriété de leurs titulaires respectifs.',
        ],
      },
      {
        t: 'Responsabilité',
        b: [
          'Orion Studio s’efforce de fournir des informations exactes et à jour, sans pouvoir garantir l’absence d’erreur ou d’omission. Le studio ne peut être tenu responsable d’un dommage résultant de l’utilisation du site ou d’un site vers lequel il renvoie.',
        ],
      },
      {
        t: 'Liens vers d’autres sites',
        b: [
          'Le site contient des liens vers des sites tiers, notamment ceux des réalisations présentées. Orion Studio n’exerce aucun contrôle sur leur contenu.',
        ],
      },
      {
        t: 'Crédits',
        b: [
          'Typographies : Geist, Geist Mono, Instrument Serif et Pixelify Sans (licence SIL Open Font License). Symboles d’outils : Simple Icons (CC0) et sites officiels des éditeurs.',
          'Illustrations en pixel art : Orion Studio, à partir de peintures générées puis retravaillées.',
        ],
      },
      {
        t: 'Nous écrire',
        b: ['Pour toute question sur ces mentions : hello@orion-studio.io.'],
      },
    ],
  },
  confidentialite: {
    title: 'Confidentialité',
    lead: 'Ce que nous faisons de vos données quand vous nous écrivez, et comment garder la main dessus.',
    upd: 'Dernière mise à jour : 4 novembre 2026',
    secs: [
      {
        t: 'Qui est responsable de vos données',
        b: [
          'Le responsable du traitement est Orion Studio (SAS), 60 rue François Ier, 75008 Paris, RCS 938 775 368. Pour toute question sur vos données : hello@orion-studio.io.',
        ],
      },
      {
        t: 'Les données que nous recevons',
        b: [
          'Analyse de site : l’adresse du site, ou la description de votre projet si vous n’avez pas encore de site ; vos prénom, nom, e-mail et, si vous le souhaitez, votre téléphone ; un fichier, si vous en joignez un.',
          'Prise de rendez-vous et demande de projet : vos coordonnées, le type de projet, le budget indicatif, votre message et le créneau choisi.',
          'E-mails : le contenu des messages que vous nous envoyez.',
        ],
      },
      {
        t: 'Pourquoi nous les utilisons',
        b: [
          'Pour réaliser l’analyse et la maquette demandées, vous répondre, préparer un devis ou un appel : c’est la base précontractuelle de votre demande.',
          'Pour suivre votre projet si nous travaillons ensemble : c’est l’exécution du contrat.',
          'Mesure d’audience du site : [outil et base légale à compléter, ou à supprimer si aucun outil n’est installé].',
          'Nous ne revendons aucune donnée et n’envoyons pas de prospection sans votre accord.',
        ],
      },
      {
        t: 'Qui y a accès',
        b: [
          'L’équipe d’Orion Studio, et les prestataires techniques nécessaires au fonctionnement du site et de la messagerie : [liste à compléter : hébergeur, messagerie, outil de prise de rendez-vous…].',
          'Transferts hors de l’Union européenne : [à compléter selon les prestataires].',
        ],
      },
      {
        t: 'Combien de temps nous les gardons',
        b: [
          'Demandes sans suite : [durée à valider, par exemple 3 ans après le dernier contact]. Clients : pendant la relation, puis [durée à valider] pour nos obligations légales et comptables.',
        ],
      },
      {
        t: 'Vos droits',
        b: [
          'Vous pouvez accéder à vos données, les faire rectifier ou effacer, vous opposer à leur utilisation, en demander la limitation ou la portabilité. Écrivez-nous à hello@orion-studio.io : nous répondons dans un délai d’un mois.',
          'Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir la CNIL (cnil.fr).',
        ],
      },
      {
        t: 'Cookies et traceurs',
        b: [
          '[À compléter selon les outils installés sur le site ; sans traceur non essentiel, aucun bandeau n’est nécessaire]',
        ],
      },
      {
        t: 'Sécurité',
        b: [
          'Les données sont transmises de façon chiffrée (HTTPS) et l’accès en est limité aux personnes qui en ont besoin pour traiter votre demande.',
        ],
      },
      {
        t: 'Mises à jour',
        b: ['Cette politique peut évoluer. Dernière mise à jour : 4 novembre 2026.'],
      },
    ],
  },
}
