import { Link } from 'react-router-dom'
import { VILLES } from './siteMap'
import type { Chapter } from './shell'
import { Arrow, Avis, Etapes, Fin, Hud, Menu, Pied, STEPS, css } from './shell'
import { Ouverture } from './blocks'

/**
 * Labo · le studio raconté comme une nuit au bureau : la fenêtre sur Paris, l'équipe qui sort des pixels,
 * les coulisses en polaroids, le jour qui se lève sur les étapes, et Paris relié aux villes voisines.
 */

const CHAPTERS: Chapter[] = [
  { id: 'ov', name: 'Le bureau', time: '22:40', bg: '#0b1230', fg: '#f4f4f1' },
  { id: 'studio', name: 'L’équipe', time: '23:15', bg: '#ff4d1a', fg: '#0e0e0c' },
  { id: 'mur', name: 'Les coulisses', time: '01:30', bg: '#f1ede4', fg: '#0e0e0c' },
  { id: 'etapes', name: 'Cinq étapes', time: '05:00', bg: '#070a18', fg: '#f4f4f1' },
  { id: 'avis', name: 'Ils en parlent', time: '10:00', bg: '#fbf3e6', fg: '#0e0e0c' },
  { id: 'villes', name: 'Paris · partout', time: '18:30', bg: '#0f1d3a', fg: '#f4f4f1' },
  { id: 'fin', name: 'Passez nous voir', time: '22:40', bg: '#08102a', fg: '#f4f4f1' },
]

// Julien, Théo et Doggy sur la scène de l'ouverture (mêmes dessins et mêmes allées et venues que la page Le studio)
const CREW: [string, string, string, string, string][] = [
  ['cm-j', 'pp-julien', 'Julien', '/px/art-2fb1f1ca.svg', 'Salut, moi c’est Julien.'],
  ['cm-t', 'pp-theo', 'Théo', '/px/art-cd9804be.svg', 'Salut, moi c’est Théo.'],
]
const PP: Record<string, [string, string]> = {
  'pp-julien': ['/px/pp-blink-839f6700.svg', '/px/pp-walk-058adaa0.svg'],
  'pp-theo': ['/px/pp-blink-f3d664dc.svg', '/px/pp-walk-d0b828f3.svg'],
}
function Equipage({ mobile }: { mobile: boolean }) {
  // l'équipe fait ses allées et venues sans sortir de la fenêtre de départ
  const pos = mobile
    ? { rest: [44, 50, 56], desk: [42, 58], dog: [45, 55] }
    : { rest: [43, 52, 61], desk: [40, 64], dog: [44, 60] }
  return (
    <div className="crew lr-crew" data-pos={JSON.stringify(pos)}>
      {CREW.map(([cm, pp, n, src, hi]) => (
        <figure className={`cm ${cm}`} key={n}>
          <span className={`dg pp ${pp}`} role="button" tabIndex={0} aria-label={n} data-cur={n}>
            <span className="dg-bub">{hi}</span>
            <span className="dg-in">
              <img className="pxsvg dg-f" src={src} alt="" width={180} height={324} />
              <img className="pxsvg dg-f pp-blink" src={PP[pp][0]} alt="" width={180} height={324} />
              <img className="pxsvg dg-f pp-walk" src={PP[pp][1]} alt="" width={180} height={324} />
            </span>
          </span>
          <figcaption>{n}</figcaption>
        </figure>
      ))}
      <figure className="cm cm-dog">
        <span className="cm-th cm-th-d">Ouaf !</span>
        <span
          className="dg"
          role="button"
          tabIndex={0}
          aria-label="Doggy, le chien du studio"
          data-cur="Ouaf"
        >
          <span className="dg-bub" aria-live="polite">
            Ouaf ! Bienvenue au studio.
          </span>
          <span className="dg-in">
            <img
              className="pxsvg dg-f dg-base"
              src="/px/dg-base-a9f5ac2c.svg"
              alt=""
              width={182}
              height={175}
            />
            <img
              className="pxsvg dg-f dg-blink"
              src="/px/dg-blink-e531291a.svg"
              alt=""
              width={182}
              height={175}
            />
            <img
              className="pxsvg dg-f dg-mouth"
              src="/px/dg-mouth-247de8d2.svg"
              alt=""
              width={182}
              height={175}
            />
          </span>
        </span>
        <figcaption>Doggy</figcaption>
      </figure>
    </div>
  )
}

/** L'équipe : le texte s'allume, les trois polaroids sortent des pixels. */
function Equipe({ ch }: { ch: number }) {
  return (
    <section className="lr-ch lr-studio" data-ch={ch}>
      <div className="lr-studio-in">
        <span className="lr-k">Le studio · Paris · France</span>
        <p className="lr-mani">
          On passe nos journées à <em>dessiner</em>
          <img className="lr-ip lr-ip-s pxsvg" src="/px/art-13e55d0a.svg" alt="" /> et à <em>coder</em> vos
          sites, sans relais. Et il y a <img className="lr-ip" src="/images/4f470e228f8d42.png" alt="" />{' '}
          Doggy, qui relit tout.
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
      </div>
    </section>
  )
}

// les coulisses : chaque photo tombe sur le mur à sa place
// d / m : gauche, haut, inclinaison et largeur, sur ordinateur (1440 × 900) et sur mobile (390 × 664)
const MUR: { src: string; px?: string; c: string; d: number[]; m: number[] }[] = [
  { src: '/images/a608f4afa30e86.png', c: 'Julien & Théo', d: [600, 140, -5, 300], m: [14, 250, -5, 170] },
  {
    px: '/images/team-doggy-sq-px.png',
    src: '/images/team-doggy-sq.jpg',
    c: 'Doggy, à l’accueil',
    d: [930, 110, 5, 270],
    m: [204, 236, 6, 160],
  },
  {
    px: '/images/team-julien-sq-px.png',
    src: '/images/team-julien-sq.jpg',
    c: 'Julien',
    d: [1170, 300, -3, 240],
    m: [10, 436, -4, 140],
  },
  {
    px: '/images/team-theo-sq-px.png',
    src: '/images/team-theo-sq.jpg',
    c: 'Théo',
    d: [150, 470, 4, 260],
    m: [128, 452, 3, 140],
  },
  {
    src: '/images/7e252fc0055d46.png',
    c: 'Le rouge, presque orange',
    d: [480, 480, 3, 240],
    m: [246, 420, -3, 130],
  },
  {
    src: '/images/2e238aa4803b68.png',
    c: 'Le bureau du jour',
    d: [820, 460, -5, 270],
    m: [224, 500, 5, 140],
  },
]
function Coulisses({ ch, mobile }: { ch: number; mobile: boolean }) {
  return (
    <section className="lr-ch lr-mur" data-ch={ch} style={css({ '--n': MUR.length })}>
      <div className="lr-st">
        <div className="lr-mur-t">
          <span className="lr-k">Les coulisses</span>
          <h2 className="lr-h2">
            Les coulisses
            <span className="serif">en polaroids.</span>
          </h2>
          <p>Un studio photo, un fauteuil en cuir, Julien, Théo et un chien qui ne quitte pas le plateau.</p>
        </div>
        {MUR.map((m) => {
          const [x, y, r, w] = mobile ? m.m : m.d
          return (
            <figure
              className="lr-mp"
              style={css({ left: x + 'px', top: y + 'px', width: w + 'px', '--r': r + 'deg' })}
              key={m.c}
            >
              <span className="lr-mp-ph">
                {m.px && <img className="lr-mp-px" src={m.px} alt="" />}
                <img className={m.px ? 'lr-mp-o' : undefined} src={m.src} alt="" loading="lazy" />
              </span>
              <figcaption>{m.c}</figcaption>
            </figure>
          )
        })}
      </div>
    </section>
  )
}

// Paris et les villes voisines, placées à peu près comme sur la carte (repère 1000 × 600)
const PARIS = [520, 300]
const AUTOUR: Record<string, [number, number]> = {
  Versailles: [360, 360],
  'Boulogne-Billancourt': [430, 250],
  Cergy: [330, 140],
  Massy: [470, 470],
  Meaux: [800, 230],
}

/** Paris, et les lignes qui partent vers les villes : basés à Paris, on travaille partout. */
function Villes({ ch }: { ch: number }) {
  return (
    <section className="lr-ch lr-villes" data-ch={ch}>
      <div className="lr-st">
        <div className="lr-vl-t">
          <span className="lr-k">Paris 8e · partout en France</span>
          <h2 className="lr-h2">
            Basés à Paris,
            <span className="serif">on travaille partout.</span>
          </h2>
          <div className="lr-vl-cards">
            <a
              className="lr-ft-card"
              href="https://www.google.com/maps/search/?api=1&query=60%20rue%20Fran%C3%A7ois%20Ier%2075008%20Paris"
              target="_blank"
              rel="noopener noreferrer"
            >
              <b>Paris 8e</b>
              <span>60 rue François Ier, 75008</span>
              <i>
                Itinéraire <Arrow />
              </i>
            </a>
            <a className="lr-ft-card" data-go="cta">
              <b>Partout ailleurs</b>
              <span>En France et à l’international, en visio ou sur place</span>
              <i>
                Réserver un appel <Arrow />
              </i>
            </a>
          </div>
        </div>
        <svg className="lr-vl-map" viewBox="0 0 1000 600" aria-hidden="true">
          {VILLES.map((v) => {
            const [x, y] = AUTOUR[v.t]
            return <line key={v.t} x1={PARIS[0]} y1={PARIS[1]} x2={x} y2={y} pathLength={1} />
          })}
          <circle className="lr-vl-ring" cx={PARIS[0]} cy={PARIS[1]} r="40" />
          <circle className="lr-vl-paris" cx={PARIS[0]} cy={PARIS[1]} r="10" />
          <text className="lr-vl-pn" x={PARIS[0] + 20} y={PARIS[1] + 6}>
            Paris
          </text>
        </svg>
        <div className="lr-vl-pins">
          {VILLES.map((v) => {
            const [x, y] = AUTOUR[v.t]
            return (
              <Link
                to={v.to}
                className="lr-vl-pin"
                style={css({ left: x / 10 + '%', top: (y / 600) * 100 + '%' })}
                key={v.t}
              >
                <i />
                <span>{v.t}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function LeStudio({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className={mobile ? 'lr lr-m lr-pg' : 'lr lr-pg'} data-chapters={JSON.stringify(CHAPTERS)}>
      <Hud chapters={CHAPTERS} />
      <Menu />
      <Ouverture
        ch={0}
        crumb={[{ t: 'Accueil', to: '/' }, { t: 'Le studio' }]}
        a="Julien, Théo"
        b="et Doggy."
        lead="Un studio de design et de développement web basé à Paris. Une équipe à taille humaine qui dessine et code elle-même, pour des clients partout en France et à l’international. Et un chien qui veille sur l’accueil."
        img="/images/bc42c16dc85167.png"
        alt="Le studio Orion en pixel art : bureaux, écrans, étagères, fenêtre sur Paris"
        capt="Le studio, en pixel."
        sub="Paris 8e, la tour Eiffel à la fenêtre."
        scene={{ ratio: 2688 / 1360, pan: 0.22, children: <Equipage mobile={mobile} /> }}
      />
      <Equipe ch={1} />
      <Coulisses ch={2} mobile={mobile} />
      <Etapes
        ch={3}
        mobile={mobile}
        steps={STEPS}
        k="Un site vitrine prend en moyenne 4 à 8 semaines"
        title="Cinq étapes,"
        serif="Orio vous montre le chemin."
      />
      <Avis ch={4} />
      <Villes ch={5} />
      <Fin
        ch={6}
        mobile={mobile}
        k="Passez nous voir · Doggy garde la porte"
        title="Un appel"
        serif="de 30 minutes ?"
        p="Avec Julien ou Théo, en visio, au téléphone ou au studio."
      />
      <Pied mobile={mobile} />
    </div>
  )
}

export const page = (mobile: boolean) =>
  function Page() {
    return <LeStudio mobile={mobile} />
  }
