import { Link } from 'react-router-dom'
import { PROJECTS } from '../../components/services/servicesData'
import type { Work } from './shell'
import { Arrow, Avis, Etapes, Fin, Hud, Menu, Pied, Projets, STEPS, css, pad } from './shell'

/**
 * Labo : l'accueil raconté comme une nuit. On ne lit pas des sections, on suit une histoire :
 * le ciel d'Orion, l'étoile rouge qui devient le studio, un site qu'on démonte couche par couche,
 * les réalisations, la constellation des métiers, le lever du jour avec Orio, et la nuit qui revient.
 * Le fond change de couleur tout au long du défilement.
 */

// les chapitres : leur nom (affiché en haut), l'heure de la nuit et les couleurs du fond
const CHAPTERS = [
  { id: 'ciel', name: 'Le ciel', time: '22:40', bg: '#08102a', fg: '#f4f4f1' },
  { id: 'studio', name: 'Le studio', time: '23:15', bg: '#ff4d1a', fg: '#0e0e0c' },
  { id: 'offre', name: 'Ce qu’on fait', time: '01:30', bg: '#f1ede4', fg: '#0e0e0c' },
  { id: 'projets', name: 'Réalisations', time: '03:05', bg: '#0f1d3a', fg: '#f4f4f1' },
  { id: 'metiers', name: 'Nos métiers', time: '04:20', bg: '#070a18', fg: '#f4f4f1' },
  { id: 'etapes', name: 'Cinq étapes', time: '06:12', bg: '#1a1533', fg: '#f4f4f1' },
  { id: 'avis', name: 'Ils en parlent', time: '10:00', bg: '#fbf3e6', fg: '#0e0e0c' },
  { id: 'fin', name: 'À vous', time: '22:40', bg: '#08102a', fg: '#f4f4f1' },
] as const

// les étoiles d'Orion, en pixels de l'image du ciel (2688 × 1360)
const ORION = {
  betel: [1395, 210],
  bella: [1565, 182],
  alnitak: [1488, 380],
  alnilam: [1518, 363],
  mintaka: [1548, 347],
  saiph: [1492, 558],
  rigel: [1683, 530],
} as const
const LINES: [keyof typeof ORION, keyof typeof ORION][] = [
  ['betel', 'bella'],
  ['betel', 'alnitak'],
  ['bella', 'mintaka'],
  ['alnitak', 'alnilam'],
  ['alnilam', 'mintaka'],
  ['alnitak', 'saiph'],
  ['mintaka', 'rigel'],
]

const WORK: Work[] = [
  { p: PROJECTS.swing, bg: '#0f1d3a', fg: '#f4f4f1', acc: '#4f8cff' },
  { p: PROJECTS.housses, bg: '#f2c230', fg: '#0e0e0c', acc: '#0e0e0c' },
  { p: PROJECTS.entrepreneurs, bg: '#241f1c', fg: '#f4f4f1', acc: '#ff6a2b' },
  { p: PROJECTS.ocha, bg: '#2e4631', fg: '#f1ede4', acc: '#c9d98a' },
]
// la dernière carte : toutes les réalisations, en éventail
const FAN = [PROJECTS.chateau, PROJECTS.bocaux, PROJECTS.moulin, PROJECTS.osmose]

// la constellation des métiers : la position de chaque étoile dans un ciel de 1000 × 600
const SERVICES = [
  {
    id: 'site-internet',
    n: 'Site internet',
    d: 'Le site qui travaille pour votre entreprise, ouvert jour et nuit.',
    x: 90,
    y: 420,
  },
  {
    id: 'site-vitrine',
    n: 'Site vitrine',
    d: 'Présente votre activité et fait venir des demandes.',
    x: 180,
    y: 300,
  },
  {
    id: 'site-dynamique',
    n: 'Site dynamique',
    d: 'Un blog, des réservations ou un espace compte, que votre équipe fait vivre.',
    x: 300,
    y: 350,
  },
  {
    id: 'site-concept',
    n: 'Site concept',
    d: 'Une expérience forte, pour une marque qu’on n’oublie pas.',
    x: 360,
    y: 210,
  },
  {
    id: 'e-commerce',
    n: 'E-commerce',
    d: 'Votre boutique en ligne sur Shopify, simple à gérer au quotidien.',
    x: 480,
    y: 120,
  },
  {
    id: 'developpement-applications',
    n: 'Applications',
    d: 'Des outils sur mesure, taillés pour votre métier.',
    x: 560,
    y: 260,
  },
  {
    id: 'configurateur-3d',
    n: 'Configurateur 3D',
    d: 'Vos clients composent leur produit en 3D, avec le prix en direct.',
    x: 520,
    y: 430,
  },
  {
    id: 'saas',
    n: 'SaaS',
    d: 'Votre logiciel en ligne, de la première version au lancement.',
    x: 660,
    y: 500,
  },
  {
    id: 'automatisations',
    n: 'Automatisations',
    d: 'Vos tâches répétitives se font toutes seules.',
    x: 720,
    y: 340,
  },
  { id: 'seo', n: 'SEO', d: 'Être trouvé sur Google, au moment où on vous cherche.', x: 800, y: 190 },
  {
    id: 'geo',
    n: 'GEO',
    d: 'Être cité par ChatGPT, Perplexity et les réponses IA de Google.',
    x: 900,
    y: 90,
  },
  {
    id: 'sea',
    n: 'SEA',
    d: 'Des annonces qui rapportent des contacts, pas seulement des clics.',
    x: 930,
    y: 300,
  },
]

/** 1. Le ciel : on plonge dans Orion, les étoiles se relient, Bételgeuse devient le soleil du studio. */
function Ciel() {
  return (
    <section className="lr-ch lr-ciel" data-ch="0">
      <div className="lr-st">
        {/* l'image et le tracé d'Orion partagent le même repère : le script les cadre ensemble */}
        <div className="lr-sky">
          <img
            className="lr-sky-img"
            src="/images/e6d0322ad0257f.png"
            alt="Une baie la nuit sous la constellation d’Orion, en pixel art"
          />
          <svg className="lr-orion" viewBox="0 0 2688 1360" aria-hidden="true">
            {LINES.map(([a, b]) => (
              <line
                key={a + b}
                x1={ORION[a][0]}
                y1={ORION[a][1]}
                x2={ORION[b][0]}
                y2={ORION[b][1]}
                pathLength={1}
              />
            ))}
            {Object.entries(ORION).map(([k, [x, y]]) => (
              <circle
                key={k}
                className={k === 'betel' ? 'lr-betel' : undefined}
                cx={x}
                cy={y}
                r={k === 'betel' ? 9 : 6}
              />
            ))}
          </svg>
        </div>
        <div className="lr-veil" />
        <h1 className="lr-h1" aria-label="Agence de développement web pour les marques qui voient loin.">
          <span className="lr-l">Agence de</span>
          <span className="lr-l">développement web</span>
          <span className="lr-l serif">pour les marques</span>
          <span className="lr-l serif">qui voient loin.</span>
        </h1>
        <p className="lr-cap lr-cap-1">
          Chaque projet commence comme une constellation : quelques points dans le noir, et l’envie d’en faire
          une forme.
        </p>
        <p className="lr-cap lr-cap-2">
          On cherche l’étoile qui compte.
          <br />
          <span className="serif">La vôtre.</span>
        </p>
        <div className="lr-scroll">
          <span>Faites défiler, l’histoire commence</span>
          <i />
        </div>
        <span className="lr-sun" aria-hidden="true" />
      </div>
    </section>
  )
}

/** 2. Le studio : le texte s'allume mot à mot, l'équipe se pose dessus comme des photos. */
function Studio() {
  return (
    <section className="lr-ch lr-studio" data-ch="1">
      <div className="lr-studio-in">
        <span className="lr-k">Le studio · Paris · partout en France en visio</span>
        <p className="lr-mani">
          Orion Studio, c’est <img className="lr-ip" src="/images/a4d016edd40d8d.png" alt="" /> une équipe à
          taille humaine, basée à Paris, qui <em>dessine</em>
          <img className="lr-ip lr-ip-s pxsvg" src="/px/art-13e55d0a.svg" alt="" /> et <em>code</em> des sites
          qui font venir <img className="lr-ip" src="/images/7de98511bd76f4.png" alt="" /> des clients.
        </p>
        <div className="lr-team">
          {[
            ['Julien', 'Cofondateur', '/images/team-julien-px.png', '/images/team-julien.jpg'],
            ['Théo', 'Cofondateur', '/images/team-theo-px.png', '/images/team-theo.jpg'],
            ['Doggy', 'Chien du studio', '/images/team-doggy-px.png', '/images/team-doggy.jpg'],
          ].map(([n, r, px, ph]) => (
            <figure className="lr-pol" key={n}>
              <span className="lr-pol-ph">
                <img className="lr-pol-px" src={px} alt={`${n}, en pixel`} />
                <img className="lr-pol-o" src={ph} alt="" loading="lazy" />
              </span>
              <figcaption>
                <b>{n}</b>
                <span>{r}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <Link to="/le-studio" className="lr-link">
          Découvrir le studio <Arrow />
        </Link>
      </div>
    </section>
  )
}

// ce qu'il y a sous un site : on soulève les couches une à une (de la surface vers le fond)
const LAYERS: { id: string; k: string; t: string; d: string; tag?: string; to?: string; l?: string }[] = [
  {
    id: 'site',
    k: 'La surface',
    t: 'Le site que vos clients voient',
    d: 'Rapide, simple à mettre à jour et pensé pour faire venir des demandes. Dessous, six couches de travail.',
    to: '/realisations',
    l: 'Voir des réalisations',
  },
  {
    id: 'design',
    k: 'Couche 01',
    t: 'Le design',
    d: 'Direction artistique, maquettes Figma et prototype cliquable, validés écran par écran.',
  },
  {
    id: 'code',
    k: 'Couche 02',
    t: 'Le développement',
    d: 'Codé sur-mesure, ou sur Shopify pour une boutique en ligne. Un site rapide, simple à mettre à jour, qui grandit avec vous : une page, une réservation, une boutique en plus quand il le faut.',
    to: '/expertises/site-internet',
    l: 'Les types de sites',
  },
  {
    id: 'seo',
    k: 'Couche 03',
    t: 'Trouvé sur Google',
    d: 'SEO complet : technique, vitesse, contenus, fiche Google et suivi des positions.',
    tag: 'Inclus dans le devis',
    to: '/expertises/seo',
    l: 'Le SEO',
  },
  {
    id: 'geo',
    k: 'Couche 04',
    t: 'Cité par les IA',
    d: 'GEO complet : réponses claires, données structurées, sources citées et suivi dans ChatGPT ou Perplexity.',
    tag: 'Inclus dans le devis',
    to: '/expertises/geo',
    l: 'Le GEO',
  },
  {
    id: 'admin',
    k: 'Couche 05',
    t: 'Vous le pilotez',
    d: 'Vous changez vos textes, vos images et vos pages vous-même. Avec Orion Admin, une interface faite pour votre site.',
    tag: 'Orion Admin en option',
    to: '/orion-admin',
    l: 'Orion Admin',
  },
  {
    id: 'suivi',
    k: 'Couche 06',
    t: 'Et après',
    d: 'Mises à jour, sauvegardes, surveillance, petites évolutions. Le nom de domaine, les contenus et les accès restent à votre nom.',
    tag: 'Maintenance proposée dans le devis',
  },
]

// quelques lignes de code, colorées comme dans un éditeur
const CODE: [string, string][][] = [
  [
    ['c1', '<section '],
    ['c2', 'class'],
    ['', '='],
    ['c3', '"hero"'],
    ['c1', '>'],
  ],
  [
    ['', '  '],
    ['c1', '<h1>'],
    ['', '{titre}'],
    ['c1', '</h1>'],
  ],
  [
    ['', '  '],
    ['c1', '<p>'],
    ['', '{promesse}'],
    ['c1', '</p>'],
  ],
  [
    ['', '  '],
    ['c1', '<a '],
    ['c2', 'href'],
    ['', '='],
    ['c3', '"/contact"'],
    ['c1', '>'],
    ['', 'Démarrer'],
    ['c1', '</a>'],
  ],
  [['c1', '</section>']],
  [],
  [['c4', '// une page en plus, quand il le faut']],
  [
    ['c2', 'ajouter'],
    ['', '('],
    ['c3', "'réservation'"],
    ['', ') '],
    ['c4', '// ✓ en ligne'],
  ],
]

/** Ce qu'on voit de chaque couche, dessiné en HTML (repère 640 × 400). */
function LayerArt({ id }: { id: string }) {
  if (id === 'site') return <img className="lr-ly-img" src={PROJECTS.chateau.real} alt="" loading="lazy" />
  if (id === 'design')
    return (
      <div className="lr-ly-fig">
        <span className="lr-fig-side">
          {['Accueil', 'Hero', 'Titre', 'Bouton', 'Réalisations', 'Avis', 'Pied de page'].map((x, i) => (
            <i key={x} className={i === 2 ? 'on' : undefined}>
              {x}
            </i>
          ))}
        </span>
        <span className="lr-fig-cv">
          <span className="lr-fig-nav" />
          <span className="lr-fig-h" />
          <span className="lr-fig-h lr-fig-h2" />
          <span className="lr-fig-b" />
          <span className="lr-fig-sel">
            <em>Titre · 64 px</em>
          </span>
          <span className="lr-fig-cards">
            <i />
            <i />
            <i />
          </span>
          <span className="lr-fig-cur" />
        </span>
      </div>
    )
  if (id === 'code')
    return (
      <pre className="lr-ly-code" aria-hidden="true">
        {CODE.map((l, i) => (
          <span key={i}>
            {l.map(([c, s], k) =>
              c ? (
                <b className={c} key={k}>
                  {s}
                </b>
              ) : (
                s
              ),
            )}
            {'\n'}
          </span>
        ))}
      </pre>
    )
  if (id === 'seo')
    return (
      <div className="lr-ly-seo">
        <span className="lr-q-bar">plombier Lyon</span>
        <span className="lr-res">
          <small>votre-site.fr</small>
          <b>Votre entreprise</b>
          <span>Vos services, vos avis, vos coordonnées.</span>
        </span>
        <span className="lr-res lr-res-g">
          <small>un-autre-site.fr</small>
          <b>Un concurrent</b>
        </span>
        <svg className="lr-pos" viewBox="0 0 240 70" aria-hidden="true">
          <path d="M4 62 C 50 58, 70 44, 110 40 S 170 14, 236 8" />
        </svg>
        <em className="lr-ex">Exemple</em>
      </div>
    )
  if (id === 'geo')
    return (
      <div className="lr-ly-geo">
        <span className="lr-bub lr-bub-u">Quel plombier me conseilles-tu à Lyon ?</span>
        <span className="lr-bub lr-bub-a">
          Pour un dépannage rapide, <b>Votre entreprise</b> est souvent citée : services clairs, avis et
          horaires à jour.
          <small>Source · votre-site.fr</small>
        </span>
        <em className="lr-ex">Exemple</em>
      </div>
    )
  if (id === 'admin')
    return (
      <div className="lr-ly-adm">
        <span className="lr-adm-bar">
          <b>Orion Admin</b> · Mode édition
          <i>Publier</i>
        </span>
        <span className="lr-adm-pg">
          <small>Ouvert aujourd’hui · 12h – 14h30</small>
          <b className="lr-adm-ed">Le menu du jour</b>
          <span>Une cuisine maison, préparée chaque matin.</span>
          <em>1 modification</em>
        </span>
      </div>
    )
  return (
    <div className="lr-ly-suivi">
      {[
        ['Sauvegarde', 'faite'],
        ['Mises à jour', 'à jour'],
        ['Surveillance', 'en ligne'],
        ['Nom de domaine', 'à votre nom'],
      ].map(([a, b]) => (
        <span key={a}>
          <b>{a}</b>
          <i>{b}</i>
        </span>
      ))}
    </div>
  )
}

/** 3. Ce qu'on fait : le site se couche, on soulève ses couches une à une. */
function Offre() {
  return (
    <section className="lr-ch lr-offre" data-ch="2">
      <div className="lr-st">
        <div className="lr-of-head">
          <span className="lr-k">Ce qu’on fait, concrètement</span>
          <h2 className="lr-h2">
            Un site,
            <span className="serif">vu de l’intérieur.</span>
          </h2>
        </div>
        <div className="lr-of-txt">
          {LAYERS.map((x, i) => (
            <div className={i === 0 ? 'lr-of-i on' : 'lr-of-i'} key={x.id}>
              <span className="lr-of-k">{x.k}</span>
              <b>{x.t}</b>
              <p>{x.d}</p>
              {x.tag && <span className="lr-of-tag">{x.tag}</span>}
              {x.to && (
                <Link to={x.to} className="lr-link">
                  {x.l} <Arrow />
                </Link>
              )}
            </div>
          ))}
        </div>
        <ol className="lr-of-idx" aria-hidden="true">
          {LAYERS.map((x, i) => (
            <li className={i === 0 ? 'on' : undefined} key={x.id}>
              <em>{pad(i)}</em>
              {x.t}
            </li>
          ))}
        </ol>
        <div className="lr-of-scene" aria-hidden="true">
          <div className="lr-of-stk">
            {LAYERS.map((x, i) => (
              <div className={`lr-ly lr-ly--${x.id}`} style={css({ '--z': LAYERS.length - i })} key={x.id}>
                <LayerArt id={x.id} />
                <span className="lr-ly-k">
                  {pad(i)} · {x.t}
                </span>
              </div>
            ))}
            <span className="lr-of-shadow" />
          </div>
        </div>
      </div>
    </section>
  )
}

/** 5. Les métiers : une constellation qui se relie étoile après étoile. */
function Metiers() {
  return (
    <section className="lr-ch lr-metiers" data-ch="4" style={css({ '--n': SERVICES.length })}>
      <div className="lr-st">
        <canvas className="lr-stars" />
        <div className="lr-mt-t">
          <span className="lr-k">Nos métiers</span>
          <h2 className="lr-h2">
            Douze métiers,
            <span className="serif">une seule équipe.</span>
          </h2>
          <div className="lr-mt-cur">
            <span className="lr-mt-n">01 / 12</span>
            <div className="lr-mt-names">
              {SERVICES.map((s, i) => (
                <div className={i === 0 ? 'lr-mt-i on' : 'lr-mt-i'} key={s.id}>
                  <b>{s.n}</b>
                  <p>{s.d}</p>
                  <Link to={`/expertises/${s.id}`} className="lr-link">
                    Voir le métier <Arrow />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
        <svg className="lr-mt-sky" viewBox="0 0 1000 600" aria-hidden="true">
          {SERVICES.slice(1).map((s, i) => (
            <line key={s.id} x1={SERVICES[i].x} y1={SERVICES[i].y} x2={s.x} y2={s.y} pathLength={1} />
          ))}
          {SERVICES.map((s) => (
            <g key={s.id} className="lr-mt-star" transform={`translate(${s.x} ${s.y})`}>
              <circle r="22" className="lr-mt-halo" />
              <circle r="5" />
              <text y="-18">{s.n}</text>
            </g>
          ))}
        </svg>
      </div>
    </section>
  )
}

export function Recit({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className={mobile ? 'lr lr-m' : 'lr'} data-chapters={JSON.stringify(CHAPTERS)}>
      <Hud chapters={CHAPTERS} />
      <Menu />
      <Ciel />
      <Studio />
      <Offre />
      <Projets ch={3} work={WORK} fan={FAN} />
      <Metiers />
      <Etapes ch={5} mobile={mobile} steps={STEPS} />
      <Avis ch={6} />
      <Fin ch={7} mobile={mobile} />
      <Pied mobile={mobile} />
    </div>
  )
}
