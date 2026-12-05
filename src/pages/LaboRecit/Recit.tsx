import type React from 'react'
import { Link } from 'react-router-dom'
import { PROJECTS } from '../../components/services/servicesData'
import { REVIEWS } from '../../components/shared/reviewsData'

/**
 * Labo : l'accueil raconté comme une nuit. On ne lit pas des sections, on suit une histoire :
 * le ciel d'Orion, l'étoile rouge qui devient le studio, le croquis qui devient un site,
 * les réalisations, la constellation des métiers, le lever du jour avec Orio, et la nuit qui revient.
 * Le fond change de couleur tout au long du défilement.
 */

const css = (o: Record<string, string | number>) => o as React.CSSProperties

// les chapitres : leur nom (affiché en haut), l'heure de la nuit et les couleurs du fond
const CHAPTERS = [
  { id: 'ciel', name: 'Le ciel', time: '22:40', bg: '#08102a', fg: '#f4f4f1' },
  { id: 'studio', name: 'Le studio', time: '23:15', bg: '#ff4d1a', fg: '#0e0e0c' },
  { id: 'croquis', name: 'Du croquis au code', time: '01:30', bg: '#f1ede4', fg: '#0e0e0c' },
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

const WORK = [
  { p: PROJECTS.swing, bg: '#0f1d3a', fg: '#f4f4f1', acc: '#4f8cff' },
  { p: PROJECTS.housses, bg: '#f2c230', fg: '#0e0e0c', acc: '#0e0e0c' },
  { p: PROJECTS.entrepreneurs, bg: '#241f1c', fg: '#f4f4f1', acc: '#ff6a2b' },
  { p: PROJECTS.ocha, bg: '#2e4631', fg: '#f1ede4', acc: '#c9d98a' },
  { p: PROJECTS.chateau, bg: '#e7dfcf', fg: '#0e0e0c', acc: '#2e5b3a' },
  { p: PROJECTS.bocaux, bg: '#7d3424', fg: '#fbf3e6', acc: '#f3b07a' },
]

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

const STEPS = [
  [
    'Cadrer',
    'Atelier, objectifs, arborescence et devis ferme. On sait ce qu’on construit avant de dessiner.',
  ],
  ['Designer', 'Direction artistique, maquettes Figma et prototype cliquable, validés écran par écran.'],
  ['Développer', 'Intégration, CMS ou Shopify, automatisations. Une préprod ouverte pour tester en continu.'],
  ['Lancer', 'Mise en ligne, redirections, SEO technique et prise en main par votre équipe.'],
  ['Faire grandir', 'Mesure, tests et évolutions au fil de l’eau, quand vous en avez besoin.'],
]

const pad = (n: number) => String(n).padStart(2, '0')
const Arrow = () => <i aria-hidden="true">→</i>

/** En haut de l'écran pendant toute la lecture : le logo, le chapitre, l'heure de la nuit, et Orio sur le fil. */
function Hud() {
  return (
    <div className="lr-hud" aria-hidden="false">
      <div className="lr-bar">
        <Link to="/" className="lr-logo">
          <img className="pxsvg" src="/px/omark-214dbacb.svg" alt="" width={18} height={18} />
          Orion Studio
        </Link>
        <div className="lr-chap" aria-live="polite">
          <span className="lr-chap-n">01</span>
          <span className="lr-chap-t">Le ciel</span>
        </div>
        <div className="lr-clock">
          <span className="lr-dot" />
          <span className="lr-time">22:40</span>
        </div>
        <a className="lr-cta" data-go="cta">
          Démarrer un projet
        </a>
      </div>
      <div className="lr-rail" aria-hidden="true">
        <span className="lr-rail-l">
          <span className="lr-rail-f" />
        </span>
        {CHAPTERS.map((c, i) => (
          <span className="lr-tick" style={css({ '--i': i })} key={c.id} />
        ))}
        <img className="pxsvg lr-rail-o" src="/px/orio-0abc5d59.svg" alt="" width={29} height={28} />
      </div>
    </div>
  )
}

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

/** Le croquis du site de Swing Call, à la même place que la vraie page (repère 1280 × 800). */
const Sketch = () => (
  <svg className="lr-sk" viewBox="0 0 1280 800" aria-hidden="true">
    <g className="lr-sk-l">
      <rect x="95" y="28" width="32" height="32" rx="4" pathLength={1} />
      <path d="M140 44 H238" pathLength={1} />
      <rect x="326" y="22" width="518" height="44" rx="22" pathLength={1} />
      <path d="M348 44 H436 M478 44 H548 M566 44 H642 M660 44 H766 M786 44 H822" pathLength={1} />
      <path d="M930 44 H995" pathLength={1} />
      <rect x="1010" y="26" width="178" height="34" rx="17" pathLength={1} />
      <rect x="22" y="86" width="1236" height="692" rx="40" pathLength={1} />
      <rect x="507" y="157" width="266" height="28" rx="14" pathLength={1} />
      <path d="M270 240 H1010" className="lr-sk-t" pathLength={1} />
      <path d="M290 295 H990" className="lr-sk-t" pathLength={1} />
      <path d="M335 350 H945" className="lr-sk-t" pathLength={1} />
      <path d="M395 412 H885 M510 438 H770" pathLength={1} />
      <rect x="150" y="350" width="268" height="440" rx="44" pathLength={1} />
      <rect x="264" y="434" width="40" height="40" rx="10" pathLength={1} />
      <path
        d="M250 640 V668 M266 632 V676 M282 628 V680 M298 622 V686 M314 612 V690 M330 606 V694"
        pathLength={1}
      />
      <rect x="470" y="478" width="790" height="300" rx="16" pathLength={1} />
      <path d="M702 478 V778 M490 612 H690 M500 653 H620 M500 694 H620 M500 735 H620" pathLength={1} />
      <rect x="537" y="480" width="206" height="46" rx="12" pathLength={1} />
      <rect x="732" y="622" width="155" height="112" rx="12" pathLength={1} />
      <rect x="903" y="622" width="155" height="112" rx="12" pathLength={1} />
      <rect x="1075" y="622" width="155" height="112" rx="12" pathLength={1} />
    </g>
    {/* les annotations du designer */}
    <g className="lr-sk-n">
      <path d="M1040 225 C1090 200 1120 205 1150 175" pathLength={1} />
      <text x="1250" y="150" textAnchor="end">
        un titre qui dit tout
      </text>
      <path d="M560 520 C500 560 450 560 430 600" pathLength={1} />
      <text x="300" y="625">
        la démo, en un clic
      </text>
      <path d="M150 300 C120 250 140 210 180 190" pathLength={1} />
      <text x="70" y="180">
        l’agent IA, en vrai
      </text>
    </g>
  </svg>
)

/** 3. Du croquis au code : le croquis se dessine, prend ses couleurs, puis devient le vrai site. */
function Croquis() {
  return (
    <section className="lr-ch lr-croquis" data-ch="2">
      <div className="lr-st">
        <div className="lr-cq-head">
          <span className="lr-k">Du croquis au code</span>
          <h2 className="lr-h2">
            Ce qu’on dessine,
            <span className="serif">on le construit.</span>
          </h2>
        </div>
        <div className="lr-cq-steps">
          {[
            ['Croquis', 'La structure, au crayon.'],
            ['Maquette', 'Les couleurs et le ton.'],
            ['Code', 'Chaque pixel prend sa place.'],
            ['En ligne', 'Le site travaille pour vous.'],
          ].map(([t, d], i) => (
            <div className={i === 0 ? 'lr-cq-s on' : 'lr-cq-s'} key={t}>
              <em>{pad(i + 1)}</em>
              <b>{t}</b>
              <span>{d}</span>
            </div>
          ))}
        </div>
        <div className="lr-win">
          <div className="lr-win-bar">
            <span className="lr-win-d">
              <i />
              <i />
              <i />
            </span>
            <span className="lr-url">
              <span className="lr-url-s">croquis · page d’accueil</span>
            </span>
          </div>
          <div className="lr-win-scr">
            <span className="lr-grid" />
            <span className="lr-mock" />
            <canvas className="lr-px" data-src="/images/a4c19bfe3dd683.jpg" />
            <Sketch />
          </div>
        </div>
        <p className="lr-cq-foot">
          Swing Call · un site produit pour une start-up qui équipe les golfs d’un agent IA
        </p>
      </div>
    </section>
  )
}

/** 4. Les réalisations défilent de côté ; le fond prend la couleur de chaque projet. */
function Projets() {
  return (
    <section className="lr-ch lr-projets" data-ch="3" style={css({ '--n': WORK.length })}>
      <div className="lr-st">
        <div className="lr-pj-k">
          <span className="lr-k">Réalisations récentes</span>
          <span className="lr-pj-c">
            <b>01</b> / {pad(WORK.length)}
          </span>
        </div>
        <div className="lr-track">
          {WORK.map(({ p, bg, fg, acc }, i) => (
            <article className="lr-pj" data-bg={bg} data-fg={fg} style={css({ '--acc2': acc })} key={p.to}>
              <div className="lr-pj-t">
                <em>{pad(i + 1)}</em>
                <h3>{p.name}</h3>
                <span className="lr-pj-tag">{p.tag}</span>
                <p>{p.desc}</p>
                <Link to={p.to} className="lr-link">
                  Voir le projet <Arrow />
                </Link>
              </div>
              <Link to={p.to} className="lr-pj-dev" aria-label={`Voir le projet ${p.name}`}>
                <span className="lr-pj-bar">
                  <i />
                  <i />
                  <i />
                </span>
                <canvas className="lr-px" data-src={p.real} />
              </Link>
            </article>
          ))}
        </div>
        <div className="lr-pj-names" aria-hidden="true">
          {WORK.map(({ p }) => (
            <span key={p.to}>{p.name}</span>
          ))}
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

/** 6. Le lever du jour : Orio marche sur la colline, une étape à chaque drapeau. */
function Etapes({ mobile }: { mobile: boolean }) {
  // une colline douce d'un bord à l'autre (repère 1440 × 400, ou 390 × 300 sur mobile)
  const d = mobile
    ? 'M-10 250 C 60 200, 120 230, 190 190 S 320 120, 400 150'
    : 'M-20 330 C 180 250, 330 300, 520 240 S 860 120, 1060 170 S 1340 140, 1460 90'
  return (
    <section className="lr-ch lr-etapes" data-ch="5">
      <div className="lr-st">
        <span className="lr-sunrise" aria-hidden="true" />
        <div className="lr-et-head">
          <span className="lr-k">Cinq étapes · zéro zone grise</span>
          <h2 className="lr-h2">
            De la première idée
            <span className="serif">au lever du jour.</span>
          </h2>
        </div>
        <div className="lr-et-cards">
          {STEPS.map(([t, txt], i) => (
            <div className={i === 0 ? 'lr-et-c on' : 'lr-et-c'} key={t}>
              <em>Étape {pad(i + 1)}</em>
              <b>{t}</b>
              <p>{txt}</p>
            </div>
          ))}
        </div>
        <svg
          className="lr-hill"
          viewBox={mobile ? '0 0 390 300' : '0 0 1440 400'}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path className="lr-hill-f" d={`${d} L ${mobile ? 400 : 1460} 420 L -20 420 Z`} />
          <path className="lr-hill-p" d={d} />
          <path className="lr-hill-walk" d={d} />
        </svg>
        <div className="lr-flags" aria-hidden="true">
          {STEPS.map(([t]) => (
            <span className="lr-flag" key={t}>
              <i />
            </span>
          ))}
        </div>
        <img className="pxsvg lr-orio" src="/px/orio-0abc5d59.svg" alt="" width={29} height={28} />
      </div>
    </section>
  )
}

/** 7. L'avis : la phrase s'allume au fil du défilement. */
function Avis() {
  const r = REVIEWS.find((x) => x.quote)!
  return (
    <section className="lr-ch lr-avis" data-ch="6">
      <div className="lr-avis-in">
        <div className="lr-score">
          <b>5,0</b>
          <span className="lr-stars">★★★★★</span>
          <span>Note Google</span>
        </div>
        <blockquote className="lr-q">« {r.quote} »</blockquote>
        <div className="lr-by">
          <span className="lr-by-l">
            <img src={r.logo} alt="" />
          </span>
          <div>
            <b>{r.author}</b>
            <span>{r.name}</span>
          </div>
          <Link to={r.to} className="lr-link">
            Voir le projet <Arrow />
          </Link>
        </div>
      </div>
    </section>
  )
}

/** 8. La nuit revient : à vous. */
function Fin({ mobile }: { mobile: boolean }) {
  return (
    <section className="lr-ch lr-fin" data-ch="7">
      <img
        className="lr-fin-img"
        src={mobile ? '/images/4bcb961555f4a1.png' : '/images/e6d0322ad0257f.png'}
        alt=""
        loading="lazy"
      />
      <div className="lr-fin-in">
        <span className="lr-k">22:40 · la nuit revient</span>
        <h2 className="lr-fin-h">
          Et votre site,
          <span className="serif">il raconte quoi ?</span>
        </h2>
        <p>
          On regarde votre site ensemble, gratuitement : analyse et maquette envoyées par e-mail sous quelques
          jours.
        </p>
        <div className="lr-fin-b">
          <a className="lr-btn" data-go="cta">
            Démarrer un projet
          </a>
          <Link to="/realisations" className="lr-btn lr-btn-g">
            Voir les réalisations
          </Link>
        </div>
        <Link to="/" className="lr-back">
          Revenir à l’accueil classique
        </Link>
      </div>
    </section>
  )
}

export function Recit({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className={mobile ? 'lr lr-m' : 'lr'} data-chapters={JSON.stringify(CHAPTERS)}>
      <Hud />
      <Ciel />
      <Studio />
      <Croquis />
      <Projets />
      <Metiers />
      <Etapes mobile={mobile} />
      <Avis />
      <Fin mobile={mobile} />
    </div>
  )
}
