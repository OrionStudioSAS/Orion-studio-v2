import type { Lecture } from '../Article'

/** L'article sur les IA, écrit à la main à l'origine, remis en données. */
export const IA: Lecture = {
  slug: 'etre-cite-par-chatgpt-perplexity',
  k: 'seo',
  cat: 'SEO & GEO',
  short: 'Être cité par les IA',
  title: 'Être cité par ChatGPT et Perplexity : ce qui marche vraiment',
  dek: 'Vos clients posent leurs questions aux IA avant de taper une recherche. Voici ce qui fait qu’une marque apparaît dans leurs réponses, ce qui ne sert à rien, et comment le mesurer.',
  date: '28 octobre 2026',
  updated: '2 novembre 2026',
  author: 'Julien',
  img: '/images/125257b1101030.png',
  imgAlt: 'Une bibliothèque ancienne avec un planétaire en laiton, en pixel art',
  tldr: [
    'Les IA citent des pages qui répondent clairement, avec des faits vérifiables.',
    'Votre marque doit être décrite de la même façon partout : site, Google, LinkedIn, annuaires.',
    'Les données structurées et une FAQ en clair aident les moteurs à vous comprendre.',
    'Être mentionné ailleurs (avis, presse, partenaires) compte autant que votre propre site.',
    'On mesure en interrogeant régulièrement les IA sur ses requêtes clés.',
  ],
  sections: [
    {
      t: 'On ne cherche plus, on demande',
      b: [
        'Pendant vingt ans, être visible voulait dire apparaître dans les dix liens bleus de Google. Aujourd’hui, une partie croissante de vos clients pose directement sa question à ChatGPT, à Perplexity ou aux aperçus IA de Google, et lit une réponse rédigée. Ils ne voient plus une liste de sites : ils voient quelques noms, parfois accompagnés de liens.',
        'Pour une entreprise, la question devient simple : quand quelqu’un demande « quelle agence pour… » ou « quel artisan à Paris pour… », votre nom fait-il partie de la réponse ? C’est l’objet du GEO, pour Generative Engine Optimization.',
      ],
    },
    {
      t: 'Comment une IA choisit ses sources',
      b: [
        'Les assistants qui citent leurs sources ne connaissent pas le web par cœur. Pour répondre à une question récente ou locale, ils lancent des recherches, lisent quelques pages, puis rédigent une synthèse. Les pages retenues ont souvent trois points communs : elles sont bien référencées, elles répondent clairement à la question, et leurs informations sont faciles à extraire.',
        {
          fig: '/images/d94e259aa63cc9.png',
          c: 'Une réponse générée cite rarement une seule source. Votre objectif : faire partie des pages citées, sur votre site et ailleurs.',
        },
        'Autrement dit, une IA cite plus volontiers une page qui dit « Un site vitrine prend en moyenne 4 à 8 semaines » qu’une page qui promet « des délais adaptés à chaque projet ». La première phrase répond, la seconde ne dit rien.',
      ],
    },
    {
      t: 'Les cinq leviers qui marchent',
      b: [
        {
          h3: 'Répondre tout de suite',
        },
        'Chaque page importante devrait commencer par une réponse courte à la question qu’elle traite, en deux ou trois phrases. Le détail vient après. C’est utile pour vos lecteurs pressés, et c’est exactement le passage qu’une IA reprend.',
        {
          h3: 'Écrire des faits, pas des promesses',
        },
        'Prix de départ, délais, zones d’intervention, technologies, types de clients : tout ce qui est vérifiable et précis a plus de chances d’être repris qu’un slogan.',
        {
          h3: 'Structurer pour les machines',
        },
        'Les données structurées (organisation, services, FAQ, avis) décrivent votre activité dans un format que les moteurs lisent sans ambiguïté. Une FAQ rédigée en HTML, avec une question par titre, joue le même rôle pour le texte.',
        {
          quote:
            '« Une IA ne devine pas ce que vous faites. Elle reprend ce qui est écrit clairement, au même endroit, de la même façon. »',
        },
        {
          h3: 'Raconter la même histoire partout',
        },
        'Votre site, votre fiche Google, votre page LinkedIn et les annuaires de votre secteur doivent décrire votre activité avec les mêmes mots. Quand les sources se contredisent, l’IA hésite, et cite quelqu’un d’autre.',
        {
          h3: 'Exister ailleurs que chez vous',
        },
        'Les réponses générées s’appuient aussi sur des sources tierces : avis clients, articles de presse locale, sites de partenaires, comparatifs indépendants. Chaque mention sérieuse renforce la confiance que le moteur accorde à votre marque.',
      ],
    },
    {
      t: 'Ce qui ne sert à rien',
      b: [
        'Répéter dix fois le même mot-clé, publier des dizaines d’articles creux générés à la chaîne, ou rédiger un « top 10 des meilleures agences » où vous vous classez premier : ces recettes vieillissent mal. Les moteurs savent les repérer, et elles abîment la crédibilité de votre site auprès des lecteurs humains.',
      ],
    },
    {
      t: 'SEO et GEO : ce qui change',
      b: [
        {
          table: {
            head: ['', 'SEO', 'GEO'],
            rows: [
              ['Objectif', 'Apparaître dans la liste des résultats', 'Être cité dans la réponse générée'],
              [
                'Ce qui compte',
                'Pertinence, technique, liens',
                'Clarté, faits vérifiables, cohérence de l’entité',
              ],
              [
                'Format gagnant',
                'Pages complètes sur un sujet',
                'Réponses courtes en tête de page, FAQ, tableaux',
              ],
              ['Mesure', 'Positions, clics, Search Console', 'Citations relevées, trafic venant des IA'],
            ],
          },
        },
        'Les fondations restent les mêmes : un site rapide, bien structuré et utile. Le GEO ajoute une exigence de clarté et de cohérence que beaucoup de sites n’ont jamais eue.',
      ],
    },
    {
      t: 'Et le fichier llms.txt ?',
      b: [
        'Le fichier llms.txt, placé à la racine de votre site, résume votre activité et liste vos pages clés dans un format pensé pour les modèles de langage. Il est simple à produire et ne coûte presque rien. Son effet sur les citations n’est pas encore démontré : à ajouter, sans en attendre de miracle.',
        {
          code: [
            '# Orion Studio',
            '> Studio de design et de développement web basé à Paris.',
            '',
            '## Expertises',
            '- [Site internet](https://orion-studio.io/expertises/site-internet)',
            '- [GEO](https://orion-studio.io/expertises/geo)',
            '',
            '## Questions fréquentes',
            '- [FAQ](https://orion-studio.io/faq)',
          ],
        },
      ],
    },
    {
      t: 'Mesurer sa visibilité',
      b: [
        'Il n’existe pas encore de Search Console des IA. La méthode la plus fiable reste manuelle : choisir une dizaine de questions que posent vos clients, les poser chaque mois à ChatGPT, Perplexity et Gemini, et noter qui est cité. En parallèle, votre outil de statistiques montre les visites qui arrivent depuis ces assistants.',
      ],
    },
  ],
  check: [
    'Chaque page clé commence par une réponse claire en deux ou trois phrases.',
    'Vos prix, délais, zones et spécialités sont écrits en toutes lettres.',
    'Une FAQ en HTML, une question par titre, des réponses de 40 à 60 mots.',
    'Données structurées : organisation, services, FAQ, avis.',
    'Même description de votre activité sur le site, Google, LinkedIn et les annuaires.',
    'Des avis récents et des mentions sur des sites tiers reconnus.',
    'Un relevé mensuel des citations sur vos dix requêtes principales.',
  ],
  faq: [
    {
      q: 'Le GEO remplace-t-il le SEO ?',
      a: 'Non. Les IA qui citent des sources s’appuient en grande partie sur des pages déjà bien référencées. Le GEO s’ajoute au SEO : mêmes fondations, avec une exigence plus forte de clarté et de cohérence.',
    },
    {
      q: 'Combien de temps avant d’être cité ?',
      a: 'Il n’y a pas de délai garanti. Les assistants qui font une recherche en direct peuvent reprendre une page dès qu’elle est bien indexée ; ce que les modèles savent de mémoire évolue plus lentement, au fil de leurs mises à jour. D’où l’intérêt d’un relevé chaque mois.',
    },
    {
      q: 'Faut-il écrire différemment pour les IA ?',
      a: 'Pas vraiment : on écrit pour vos lecteurs, avec plus de rigueur. Une réponse claire en tête de page, des faits précis, une idée par titre. Ce qui aide une IA à vous citer aide aussi un client pressé à vous choisir.',
    },
  ],
  side: {
    k: 'Analyse gratuite',
    t: 'Que disent les IA de votre marque ?',
    d: 'On interroge ChatGPT, Perplexity et Gemini sur vos requêtes clés, et on vous envoie le relevé avec nos recommandations.',
    btn: 'Analyser ma visibilité',
  },
  cta: {
    t: 'Que disent les IA de votre marque ?',
    serif: 'On vous le dit gratuitement.',
    btn: 'Analyser ma visibilité',
  },
  inside: ['Un tableau SEO / GEO', 'Un exemple de llms.txt', 'Une checklist en 7 points'],
  related: ['llms-txt', 'seo-local-fiche-google', 'shopify-webflow-ou-sur-mesure'],
}
