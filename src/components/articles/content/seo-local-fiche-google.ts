import type { Article } from '../types'

const a: Article = {
  slug: 'seo-local-fiche-google',
  k: 'seo',
  cat: 'SEO & GEO',
  short: 'SEO local',
  title: 'SEO local : les dix réglages de votre fiche Google',
  dek: 'Quand on cherche « près de moi », Google montre d’abord une carte et trois fiches. Voici les dix réglages qui décident si la vôtre en fait partie.',
  date: '7 octobre 2026',
  author: 'Julien',
  img: '/images/bf5c99b2affb23.png',
  imgAlt: 'Un phare sur une côte rocheuse au coucher du soleil, en pixel art',
  tldr: [
    'La fiche d’établissement Google pèse autant que votre site pour les recherches locales.',
    'La catégorie principale est le réglage le plus important : choisissez la plus précise.',
    'Un nom exact, des horaires à jour et des photos réelles inspirent confiance.',
    'Les avis comptent par leur nombre, leur régularité et vos réponses.',
    'Le site et la fiche doivent dire la même chose : adresse, téléphone, activité.',
  ],
  sections: [
    {
      t: 'Pourquoi la fiche compte autant',
      b: [
        'Pour une recherche comme « plombier Boulogne » ou « restaurant italien près de moi », Google affiche en haut un bloc avec une carte et quelques établissements. Beaucoup de clients s’arrêtent là : ils appellent, demandent l’itinéraire ou lisent les avis sans jamais visiter un site.',
        'Google classe ces fiches selon trois critères qu’il décrit lui-même : la pertinence (votre fiche correspond-elle à la recherche ?), la distance, et la notoriété (avis, mentions, qualité du site). On ne peut rien contre la distance. Le reste se travaille.',
      ],
    },
    {
      t: 'Les fondations (réglages 1 à 4)',
      b: [
        { h3: '1. La catégorie principale' },
        'C’est le réglage qui influence le plus votre visibilité. Choisissez la catégorie la plus précise possible : « Boulangerie » plutôt que « Magasin », « Cabinet d’avocats spécialisé en droit du travail » si elle existe, plutôt que « Avocat ».',
        { h3: '2. Les catégories secondaires' },
        'Ajoutez celles qui décrivent vraiment vos autres activités, sans en rajouter. Un restaurant qui fait aussi traiteur peut ajouter « Traiteur » ; inutile d’ajouter dix catégories voisines.',
        { h3: '3. Le nom exact' },
        'Utilisez le nom réel de votre établissement, tel qu’il apparaît sur votre devanture et vos documents. Ajouter des mots-clés (« Dupont Plomberie Urgence 24h Paris ») va contre les règles de Google et peut entraîner la suspension de la fiche.',
        { h3: '4. Adresse ou zone desservie' },
        'Si vous recevez des clients, indiquez l’adresse. Si vous vous déplacez chez eux, masquez l’adresse et déclarez plutôt les villes ou la zone que vous couvrez.',
      ],
    },
    {
      t: 'Les informations pratiques (réglages 5 à 7)',
      b: [
        { h3: '5. Les horaires, y compris exceptionnels' },
        'Des horaires faux font perdre des clients et attirent de mauvais avis. Renseignez les horaires spéciaux pour les jours fériés et les fermetures : Google le met en avant, et les clients aussi.',
        { h3: '6. La description' },
        'Vous disposez de 750 caractères. Les premières lignes s’affichent en priorité : dites ce que vous faites, pour qui et où, en phrases simples. Pas de liens, pas de promotions.',
        { h3: '7. Les services et les produits' },
        'Listez vos prestations avec une courte description, et un prix quand c’est possible. Ces informations aident Google à associer votre fiche à des recherches précises.',
      ],
    },
    {
      t: 'La confiance (réglages 8 à 10)',
      b: [
        { h3: '8. Les photos' },
        'Publiez des photos réelles : la devanture (pour qu’on vous reconnaisse), l’intérieur, l’équipe, vos réalisations. Ajoutez-en régulièrement. Les photos de banque d’images n’aident personne.',
        { h3: '9. Les avis et vos réponses' },
        'Demandez un avis à chaque client satisfait, au bon moment (après la livraison, après le rendez-vous), avec un lien direct. Répondez à tous les avis, positifs comme négatifs, avec calme et précision. Ne proposez jamais de contrepartie en échange d’un avis : c’est interdit.',
        {
          quote:
            '« Une réponse posée à un avis négatif rassure souvent plus qu’une dizaine d’avis parfaits. »',
        },
        { h3: '10. Le lien vers votre site' },
        'Faites pointer la fiche vers la page la plus utile : souvent l’accueil, parfois une page dédiée à la ville ou au service. Vous pouvez ajouter des paramètres UTM au lien pour distinguer, dans vos statistiques, les visites venues de la fiche.',
        {
          code: ['https://votre-site.fr/?utm_source=google&utm_medium=organic&utm_campaign=fiche'],
        },
      ],
    },
    {
      t: 'Le site, l’autre moitié du travail',
      b: [
        'La fiche et le site se renforcent l’un l’autre. Sur le site, l’adresse, le téléphone et les horaires doivent être identiques à ceux de la fiche, écrits en texte (pas dans une image). Une page par ville ou par service important, avec un vrai contenu, aide Google à comprendre où et pour quoi vous êtes pertinent.',
        'Les mêmes informations doivent se retrouver sur les annuaires où vous êtes inscrit (Pages Jaunes, annuaires professionnels, réseaux sociaux). Des coordonnées qui varient d’un site à l’autre sèment le doute.',
        {
          tip: 'Ces mêmes éléments (nom, adresse, avis, cohérence) sont aussi ceux que lisent les assistants comme ChatGPT quand on leur demande une adresse près de chez soi.',
          k: 'Bonus',
        },
      ],
    },
  ],
  check: [
    'Ma catégorie principale est la plus précise possible.',
    'Le nom de la fiche est exactement celui de mon établissement.',
    'Les horaires, y compris exceptionnels, sont à jour.',
    'La description dit ce que je fais, pour qui et où.',
    'Mes services sont listés, avec un prix quand c’est possible.',
    'J’ai publié des photos réelles ce mois-ci.',
    'J’ai répondu à tous les avis.',
    'Le lien de la fiche pointe vers la bonne page de mon site.',
    'Adresse et téléphone sont identiques sur le site, la fiche et les annuaires.',
    'Je demande un avis à chaque client satisfait.',
  ],
  faq: [
    {
      q: 'Combien de temps pour voir un effet ?',
      a: 'Les corrections de base (catégorie, horaires, nom) sont prises en compte en quelques jours à quelques semaines. Les avis et les photos agissent sur la durée : c’est la régularité qui compte.',
    },
    {
      q: 'Peut-on supprimer un avis négatif ?',
      a: 'Seulement s’il enfreint les règles de Google (insultes, faux avis, conflit d’intérêts) : vous pouvez alors le signaler. Sinon, la meilleure réponse est une réponse publique, factuelle et courtoise.',
    },
    {
      q: 'Faut-il payer pour apparaître dans la carte ?',
      a: 'Non, la fiche et son classement sont gratuits. Des annonces payantes peuvent s’afficher au-dessus, mais elles ne remplacent pas une fiche bien tenue.',
    },
  ],
  side: {
    k: 'Analyse gratuite',
    t: 'Votre fiche est-elle bien réglée ?',
    d: 'On passe votre fiche et votre site en revue, et on vous envoie la liste des corrections à faire, par ordre d’importance.',
    btn: 'Analyser mon site',
  },
  cta: {
    t: 'Être trouvé près de chez vous ?',
    serif: 'On regarde votre fiche gratuitement.',
    btn: 'Analyser mon site',
  },
  inside: ['Dix réglages expliqués', 'Un lien de suivi prêt à copier', 'Une checklist en 10 points'],
  related: ['etre-cite-par-chatgpt-perplexity', 'independants-pages-indispensables', 'sea-pme-petit-budget'],
}
export default a
