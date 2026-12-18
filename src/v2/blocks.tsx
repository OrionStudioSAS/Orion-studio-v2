import type React from 'react'
import { Link } from './Link'
import { IS_STUDIO } from '../site'
import { Arrow, css } from './shell'

/**
 * Les blocs des pages du labo (expertise, studio, profil) : chacun se raconte au défilement,
 * comme l'accueil du labo. Le script les reconnaît à leur classe (voir motion/laboPages.js).
 */

export type Crumb = { t: string; to?: string }
export type Pt = { t: string; d: string; to?: string; l?: string }

const Star = () => (
  <svg width="13.5" height="12" viewBox="0 0 9 8" shapeRendering="crispEdges" aria-hidden="true">
    <path fill="currentColor" d="M4 0h1v1h1v2h3v1H8v1H7v1h1v2H6V7H3v1H1V6h1V5H1V4H0V3h3V1h1z" />
  </svg>
)

/** L'ouverture : un titre, et la scène en pixels dans une fenêtre qui s'agrandit jusqu'à remplir l'écran. */
export function Ouverture({
  ch,
  crumb,
  a,
  b,
  lead,
  img,
  alt,
  capt,
  sub,
  scene,
  site,
}: {
  ch: number
  crumb: Crumb[]
  a: string
  b: string
  lead: string
  img: string
  alt: string
  capt: string
  sub?: string
  /** une scène posée sur l'image : ratio de l'image, décalage de la fenêtre de départ (en part d'écran) et contenu */
  scene?: { ratio: number; pan?: number; children: React.ReactNode }
  /** le métier vit sur le site d'un studio : un seul bouton, vers ce site */
  site?: string
}) {
  return (
    <section className="lr-ch lr-ov" data-ch={ch}>
      <div className="lr-st">
        <div className="lr-ov-media" data-pan={scene?.pan}>
          <div
            className={scene ? 'lr-ov-sc fit' : 'lr-ov-sc'}
            style={scene ? css({ '--r': scene.ratio }) : undefined}
          >
            <img src={img} alt={alt} />
            {scene?.children}
          </div>
          <span className="lr-ov-veil" />
        </div>
        <div className="lr-ov-in">
          <nav className="lr-crumb" aria-label="Fil d’Ariane">
            {crumb.map((c, i) => (
              <span key={c.t}>
                {i > 0 && <i aria-hidden="true">/</i>}
                {c.to ? <Link to={c.to}>{c.t}</Link> : <b>{c.t}</b>}
              </span>
            ))}
          </nav>
          <h1 className="lr-ov-h">
            <span className="lr-l">{a}</span>
            <span className="lr-l serif">{b}</span>
          </h1>
          <p className="lr-ov-lead">{lead}</p>
          {site ? (
            <div className="lr-ov-b lr-ov-site">
              <a className="lr-btn" href={site} target="_blank" rel="noopener">
                Voir le site <i aria-hidden="true">↗</i>
              </a>
            </div>
          ) : (
            <div className="lr-ov-b">
              <a className="lr-btn" data-go="cta">
                Démarrer un projet
              </a>
              <Link to="/realisations" className="lr-btn lr-btn-g">
                Voir nos réalisations
              </Link>
            </div>
          )}
          <span className="lr-proof">
            <Star /> 5/5 sur Google · Paris · France
          </span>
        </div>
        <p className="lr-ov-capt">
          {capt}
          {sub && <span className="serif">{sub}</span>}
        </p>
        <div className="lr-scroll">
          <span>Faites défiler</span>
          <i />
        </div>
      </div>
    </section>
  )
}

/** Une phrase qui s'allume mot à mot, et ses trois idées en dessous. */
export function Allume({
  ch,
  k,
  children,
  pts,
}: {
  ch: number
  k: string
  children: React.ReactNode
  pts?: Pt[]
}) {
  return (
    <section className="lr-ch lr-al" data-ch={ch}>
      <div className="lr-al-in">
        <span className="lr-k">{k}</span>
        <p className="lr-al-t">{children}</p>
        {pts && (
          <div className="lr-al-pts">
            {pts.map((x) => (
              <div className="lr-al-p" key={x.t}>
                <b>{x.t}</b>
                <p>{x.d}</p>
                {x.to && (
                  <Link to={x.to} className="lr-link">
                    {x.l} <Arrow />
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

/** Des cartes qui s'empilent une à une pendant que le titre reste à l'écran. */
export function Pile({
  ch,
  k,
  title,
  serif,
  intro,
  items,
}: {
  ch: number
  k: string
  title: string
  serif: string
  intro?: string
  items: Pt[]
}) {
  return (
    <section className="lr-ch lr-pile" data-ch={ch} style={css({ '--n': items.length })}>
      <div className="lr-st">
        <div className="lr-pile-t">
          <span className="lr-k">{k}</span>
          <h2 className="lr-h2">
            {title}
            <span className="serif">{serif}</span>
          </h2>
          {intro && <p className="lr-pile-i">{intro}</p>}
        </div>
        <div className="lr-pile-cards">
          {items.map((x, i) => (
            <article className="lr-pc" style={css({ '--i': i })} key={x.t}>
              <b>{x.t}</b>
              <p>{x.d}</p>
              {x.to && (
                <Link to={x.to} className="lr-link">
                  {x.l} <Arrow />
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Les questions : la colonne de gauche reste, les réponses s'ouvrent en douceur. */
export function Questions({
  ch,
  items,
  all = IS_STUDIO,
}: {
  ch: number
  items: { q: string; a: string }[]
  /** le lien vers la page de toutes les questions (Orion Studio seulement) */
  all?: boolean
}) {
  return (
    <section className="lr-ch lr-faq" data-ch={ch}>
      <div className="lr-faq-in">
        <div className="lr-faq-t">
          <span className="lr-k">Questions fréquentes</span>
          <h2 className="lr-h2">
            Les questions
            <span className="serif">qu’on nous pose.</span>
          </h2>
          {all && (
            <Link to="/faq" className="lr-link">
              Toute la FAQ <Arrow />
            </Link>
          )}
        </div>
        <div className="lr-faq-l">
          {items.map((x) => (
            <div className="lr-fq" key={x.q}>
              <button type="button" className="lr-fq-q" aria-expanded="false">
                <span>{x.q}</span>
                <i aria-hidden="true" />
              </button>
              <div className="lr-fq-a" hidden>
                <p>{x.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Un navigateur, pour présenter une page ou un écran. */
export function Browser({
  url,
  className = '',
  children,
}: {
  url: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={`lr-bw ${className}`}>
      <span className="lr-bw-bar">
        <i />
        <i />
        <i />
        <span>{url}</span>
      </span>
      <div className="lr-bw-in">{children}</div>
    </div>
  )
}

/** Un cas client : les écrans passent de pixels à nets, et ce que fait le site s'allume ligne à ligne. */
export function Cas({
  ch,
  name,
  tag,
  desc,
  quote,
  url,
  to,
  href,
  shots,
  does,
  results,
  k,
}: {
  ch: number
  k?: string
  name: string
  tag: string
  desc: string
  quote: string
  url: string
  to: string
  href: string
  shots: { src: string; c: string }[]
  does: string[]
  results?: string
}) {
  return (
    <section className="lr-ch lr-cas" data-ch={ch} style={css({ '--n': shots.length })}>
      <div className="lr-st">
        <div className="lr-cas-t">
          <span className="lr-k">{k ?? `Cas client · ${tag}`}</span>
          <h2 className="lr-h2">
            {name}
            <span className="serif">{quote}</span>
          </h2>
          <p className="lr-cas-d">{desc}</p>
          <ul className="lr-cas-l">
            {does.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          {results && (
            <p className="lr-cas-r">
              <b>Résultats</b> {results}
            </p>
          )}
          <div className="lr-cas-b">
            {to && (
              <Link to={to} className="lr-link">
                Voir le projet <Arrow />
              </Link>
            )}
            {href && (
              <a href={href} className="lr-link" target="_blank" rel="noopener noreferrer">
                Voir le site <Arrow />
              </a>
            )}
          </div>
        </div>
        <div className="lr-cas-v">
          <Browser url={url} className="lr-cas-bw">
            {shots.map((s, i) => (
              <canvas className="lr-px lr-cas-s" data-src={s.src} style={css({ '--i': i })} key={s.src} />
            ))}
          </Browser>
          <div className="lr-cas-c">
            {shots.map((s, i) => (
              <span className={i === 0 ? 'on' : undefined} key={s.src}>
                {s.c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Une galerie : des écrans (ou des téléphones, ou une vidéo) qui arrivent quand on arrive dessus. */
export function Galerie({
  ch,
  k,
  a,
  b,
  lead,
  url,
  tiles,
  phones,
}: {
  ch: number
  k?: string
  a: string
  b: string
  lead?: string
  url: string
  tiles: { src: string; t: string; d: string; video?: string }[]
  phones?: boolean
}) {
  const n = tiles.length
  const cols = phones ? Math.min(n, 3) : n === 4 || n > 5 ? 2 : Math.min(n, 3)
  return (
    <section className={phones ? 'lr-ch lr-gal lr-gal-ph' : 'lr-ch lr-gal'} data-ch={ch}>
      <div className="lr-gal-in">
        <div className="lr-gal-t">
          {k && <span className="lr-k">{k}</span>}
          <h2 className="lr-h2">
            {a}
            <span className="serif">{b}</span>
          </h2>
          {lead && <p>{lead}</p>}
        </div>
        <div className="lr-gal-g lr-rv" style={css({ '--c': cols })}>
          {tiles.map((x, i) => (
            <figure key={(x.src || x.video || '') + i}>
              {x.video ? (
                <video className="lr-gal-v" src={x.video} autoPlay muted loop playsInline />
              ) : phones ? (
                <img className="lr-gal-p" src={x.src} alt="" loading="lazy" />
              ) : (
                <Browser url={url} className="lr-gal-bw">
                  <img src={x.src} alt={x.t} loading="lazy" />
                </Browser>
              )}
              {x.t && (
                <figcaption>
                  <b>{x.t}</b>
                  {x.d && <span>{x.d}</span>}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
