import type React from 'react'
import { Link } from 'react-router-dom'
import type { PROJECTS } from '../../components/services/servicesData'
import { REVIEWS } from '../../components/shared/reviewsData'
import { EXPERTISES, MENU, PROFILS, REALISATIONS, STUDIO, VILLES } from './siteMap'
import type { L } from './siteMap'

/**
 * Les pièces communes des pages du labo : la barre du haut et le fil, le menu, les réalisations,
 * la colline des étapes, l'avis, la nuit qui revient et le pied de page.
 * Chaque page donne ses chapitres (nom, heure, couleurs) ; le script peint le fond au défilement.
 */

export type Chapter = { id: string; name: string; time: string; bg: string; fg: string }
export type Project = (typeof PROJECTS)[keyof typeof PROJECTS]

export const css = (o: Record<string, string | number>) => o as React.CSSProperties
export const pad = (n: number) => String(n).padStart(2, '0')
export const Arrow = () => <i aria-hidden="true">→</i>

/** Les cinq étapes, telles qu'on les présente partout sur le site. */
export const STEPS = [
  [
    'Cadrer',
    'Atelier, objectifs, arborescence et devis ferme. On sait ce qu’on construit avant de dessiner.',
  ],
  ['Designer', 'Direction artistique, maquettes Figma et prototype cliquable, validés écran par écran.'],
  ['Développer', 'Intégration, CMS ou Shopify, automatisations. Une préprod ouverte pour tester en continu.'],
  ['Lancer', 'Mise en ligne, redirections, SEO technique et prise en main par votre équipe.'],
  ['Faire grandir', 'Mesure, tests et évolutions au fil de l’eau, quand vous en avez besoin.'],
] as const

/** En haut de l'écran pendant toute la lecture : le logo, le chapitre, et Orio sur le fil. */
export function Hud({ chapters }: { chapters: readonly Chapter[] }) {
  return (
    <div className="lr-hud" aria-hidden="false">
      <div className="lr-bar">
        <Link to="/" className="lr-logo">
          <img className="pxsvg" src="/px/omark-214dbacb.svg" alt="" width={18} height={18} />
          Orion Studio
        </Link>
        <div className="lr-chap" aria-live="polite">
          <span className="lr-chap-t">{chapters[0].name}</span>
        </div>
        <a className="lr-cta" data-go="cta">
          Démarrer un projet
        </a>
        <button className="lr-mbtn" type="button" aria-expanded="false" aria-controls="lr-menu">
          <span className="lr-mbtn-l" aria-hidden="true">
            <i />
            <i />
          </span>
          <span className="lr-mbtn-t">
            <b>Menu</b>
            <b aria-hidden="true">Fermer</b>
          </span>
        </button>
      </div>
      <div className="lr-rail" aria-hidden="true" style={css({ '--nt': chapters.length - 1 })}>
        <span className="lr-rail-l">
          <span className="lr-rail-f" />
        </span>
        {chapters.map((c, i) => (
          <span className="lr-tick" style={css({ '--i': i })} key={c.id} />
        ))}
        <img className="pxsvg lr-rail-o" src="/px/orio-0abc5d59.svg" alt="" width={29} height={28} />
      </div>
    </div>
  )
}

/** 4. Les réalisations défilent de côté ; le fond prend la couleur de chaque projet. */
export type Work = { p: Project; bg: string; fg: string; acc: string }
export function Projets({
  ch,
  work,
  fan,
  k = 'Réalisations récentes',
}: {
  ch: number
  work: Work[]
  fan: Project[]
  k?: string
}) {
  return (
    <section className="lr-ch lr-projets" data-ch={ch} style={css({ '--n': work.length })}>
      <div className="lr-st">
        <div className="lr-pj-k">
          <span className="lr-k">{k}</span>
        </div>
        <div className="lr-track">
          {work.map(({ p, bg, fg, acc }) => (
            <article className="lr-pj" data-bg={bg} data-fg={fg} style={css({ '--acc2': acc })} key={p.to}>
              <div className="lr-pj-t">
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
          <article className="lr-pj lr-pj-all" data-bg="#ff4d1a" data-fg="#0e0e0c">
            <div className="lr-pj-t">
              <em>Et {REALISATIONS.length - work.length} autres projets</em>
              <h3>
                Voir toutes nos
                <span className="serif"> réalisations</span>
              </h3>
              <p>Golf, e-commerce, start-up, associations, artisans…</p>
              <Link to="/realisations" className="lr-btn lr-btn-ink">
                Toutes les réalisations <Arrow />
              </Link>
            </div>
            <Link to="/realisations" className="lr-pj-fan" aria-label="Voir toutes nos réalisations">
              {fan.map((p, i) => (
                <span className="lr-fan-c" style={css({ '--i': i })} key={p.to}>
                  <img src={p.real} alt="" loading="lazy" />
                  <b>{p.name}</b>
                </span>
              ))}
            </Link>
          </article>
        </div>
        <div className="lr-pj-names" aria-hidden="true">
          {work.map(({ p }) => (
            <span key={p.to}>{p.name}</span>
          ))}
          <span>Toutes nos réalisations</span>
        </div>
      </div>
    </section>
  )
}

/** Toutes les réalisations, en une seule scène : les captures arrivent en éventail quand on arrive dessus. */
export function Toutes({ ch, fan, k = 'Nos réalisations' }: { ch: number; fan: Project[]; k?: string }) {
  return (
    <section className="lr-ch lr-tt" data-ch={ch} style={css({ '--n': fan.length })}>
      <div className="lr-tt-in">
        <div className="lr-tt-t">
          <span className="lr-k">{k}</span>
          <h2 className="lr-h2">
            Voir tous
            <span className="serif">nos projets.</span>
          </h2>
          <p>{REALISATIONS.length} projets en ligne : golf, e-commerce, start-up, associations, artisans…</p>
          <Link to="/realisations" className="lr-btn lr-btn-ink">
            Toutes les réalisations <Arrow />
          </Link>
        </div>
        <Link to="/realisations" className="lr-tt-fan" aria-label="Voir toutes nos réalisations">
          {fan.map((p, i) => (
            <span className="lr-tt-c" style={css({ '--i': i - (fan.length - 1) / 2 })} key={p.to}>
              <img src={p.real} alt="" loading="lazy" />
              <b>{p.name}</b>
            </span>
          ))}
        </Link>
      </div>
    </section>
  )
}

/** 6. Le lever du jour : Orio marche sur la colline, une étape à chaque drapeau. */
export function Etapes({
  ch,
  mobile,
  steps,
  k = 'Cinq étapes · zéro zone grise',
  title = 'De la première idée',
  serif = 'au lever du jour.',
  sky = 'dawn',
}: {
  ch: number
  mobile: boolean
  steps: readonly (readonly [string, string])[]
  k?: string
  title?: string
  serif?: string
  /** dawn : le jour se lève ; dusk : le soleil se couche */
  sky?: 'dawn' | 'dusk'
}) {
  // une colline douce d'un bord à l'autre (repère 1440 × 400, ou 390 × 300 sur mobile)
  const d = mobile
    ? 'M-10 250 C 60 200, 120 230, 190 190 S 320 120, 400 150'
    : 'M-20 330 C 180 250, 330 300, 520 240 S 860 120, 1060 170 S 1340 140, 1460 90'
  return (
    <section className="lr-ch lr-etapes" data-ch={ch} data-sky={sky}>
      <div className="lr-st">
        <span className="lr-sunrise" aria-hidden="true" />
        <div className="lr-et-head">
          <span className="lr-k">{k}</span>
          <h2 className="lr-h2">
            {title}
            <span className="serif">{serif}</span>
          </h2>
        </div>
        <div className="lr-et-cards">
          {steps.map(([t, txt], i) => (
            <div className={i === 0 ? 'lr-et-c on' : 'lr-et-c'} key={t}>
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
          {steps.map(([t]) => (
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
export function Avis({ ch }: { ch: number }) {
  const r = REVIEWS.find((x) => x.quote)!
  return (
    <section className="lr-ch lr-avis" data-ch={ch}>
      <div className="lr-avis-in">
        <div className="lr-avis-txt">
          <div className="lr-score">
            <b>5,0</b>
            <span className="lr-score-s">★★★★★</span>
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
        {/* la vidéo de l'avis, comme sur l'accueil : elle se lance au clic (ou annonce qu'elle arrive) */}
        <div className="lr-avis-v avs-row">
          <button
            type="button"
            className="avs-c"
            data-src={r.video}
            data-name={r.name}
            data-logo={r.logo}
            aria-label={`Témoignage vidéo de ${r.name}`}
          >
            <img className="avs-poster" src={r.poster} alt="" />
            <span className="avs-veil" />
            <span className="avs-bars">
              <i />
            </span>
            <span className="avs-top">
              <span className="avs-av">
                <img src={r.logo} alt="" />
              </span>
              <span className="avs-who">
                <b>{r.author}</b>
                <em>{r.short}</em>
              </span>
            </span>
            <span className="avs-play">
              <svg viewBox="0 0 7 8" width="14" height="16" shapeRendering="crispEdges" aria-hidden="true">
                <path fill="currentColor" d="M0 0h2v1h2v1h2v1h1v2H6v1H4v1H2v1H0z" />
              </svg>
            </span>
            <span className="avs-bot">{!r.video && <span className="avs-soon">Vidéo à venir</span>}</span>
          </button>
        </div>
      </div>
    </section>
  )
}

/** 8. La nuit revient : à vous. */
export function Fin({
  ch,
  mobile,
  k = '22:40 · la nuit revient',
  title = 'Et votre site,',
  serif = 'il raconte quoi ?',
  p = 'On regarde votre site ensemble, gratuitement : analyse et maquette envoyées par e-mail sous quelques jours.',
}: {
  ch: number
  mobile: boolean
  k?: string
  title?: string
  serif?: string
  p?: string
}) {
  return (
    <section className="lr-ch lr-fin" data-ch={ch}>
      <img
        className="lr-fin-img"
        src={mobile ? '/images/4bcb961555f4a1.png' : '/images/e6d0322ad0257f.png'}
        alt=""
        loading="lazy"
      />
      <div className="lr-fin-in">
        <span className="lr-k">{k}</span>
        <h2 className="lr-fin-h">
          {title}
          <span className="serif">{serif}</span>
        </h2>
        <p>{p}</p>
        <div className="lr-fin-b">
          <a className="lr-btn" data-go="cta">
            Démarrer un projet
          </a>
          <Link to="/realisations" className="lr-btn lr-btn-g">
            Voir les réalisations
          </Link>
        </div>
      </div>
    </section>
  )
}

/** Le menu : un ciel qui s'ouvre depuis le bouton, les grandes entrées à gauche, le détail à droite. */
export function Menu() {
  return (
    <div className="lr-menu" id="lr-menu" role="dialog" aria-modal="true" aria-label="Menu" hidden>
      <div className="lr-mn-bg">
        <canvas className="lr-mn-stars" />
        <span className="lr-mn-glow" />
      </div>
      <div className="lr-mn-in">
        <nav className="lr-mn-main" aria-label="Pages principales">
          {MENU.map((m, i) => (
            <Link to={m.to} className={i === 0 ? 'lr-mn-a on' : 'lr-mn-a'} data-i={i} key={m.t}>
              <span className="lr-mn-w">{m.t}</span>
              <span className="lr-mn-star" aria-hidden="true" />
            </Link>
          ))}
        </nav>
        <div className="lr-mn-side">
          {MENU.map((m, i) => (
            <div className={i === 0 ? 'lr-mn-sub on' : 'lr-mn-sub'} data-i={i} key={m.t}>
              <span className="lr-k">{m.k}</span>
              <div className="lr-mn-groups">
                {m.groups.map((g, k) => (
                  <div className={g.m === 0 ? 'lr-mn-g lr-mn-x' : 'lr-mn-g'} key={k}>
                    {g.k && <span className="lr-mn-gk">{g.k}</span>}
                    <div className="lr-mn-gl">
                      {g.links.map((l, j) => (
                        <Link to={l.to} className={g.m && j >= g.m ? 'lr-mn-x' : undefined} key={l.to}>
                          {l.t}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <Link to={m.to} className="lr-link">
                Tout voir <Arrow />
              </Link>
            </div>
          ))}
        </div>
        <div className="lr-mn-foot">
          <img className="pxsvg lr-mn-orio" src="/px/orio-0abc5d59.svg" alt="" width={29} height={28} />
          <a href="mailto:hello@orion-studio.io" className="lr-mn-mail">
            hello@orion-studio.io
          </a>
          <span>60 rue François Ier, Paris 8e · partout en France en visio</span>
          <a className="lr-btn" data-go="cta">
            Démarrer un projet
          </a>
        </div>
      </div>
    </div>
  )
}

// le studio, sans les réalisations ni les ressources
const FT_STUDIO = STUDIO.filter((l) => l.to !== '/realisations' && l.to !== '/ressources')

const Col = ({ k, links }: { k: string; links: L[] }) => (
  <div className="lr-ft-c">
    <span className="lr-ft-k">{k}</span>
    {links.map((l) => (
      <Link to={l.to} key={l.to + l.t}>
        {l.t}
      </Link>
    ))}
  </div>
)

/** Le pied de page : nos coordonnées, les pages principales, et le ciel d'Orio pour finir. */
export function Pied({ mobile }: { mobile: boolean }) {
  return (
    <footer className="lr-ft">
      <div className="lr-ft-top">
        <div className="lr-ft-hi">
          <span className="lr-k">Une question, un projet ?</span>
          <a href="mailto:hello@orion-studio.io" className="lr-ft-mail">
            hello@orion-studio.io
          </a>
          <p>
            Studio de design et de développement web basé à Paris. Sites sur-mesure, e-commerce, applications
            et visibilité, partout en France en visio.
          </p>
        </div>
        <div className="lr-ft-cards">
          <a
            className="lr-ft-card"
            href="https://www.google.com/maps/search/?api=1&query=60%20rue%20Fran%C3%A7ois%20Ier%2075008%20Paris"
            target="_blank"
            rel="noopener noreferrer"
          >
            <b>Paris</b>
            <span>60 rue François Ier, 75008</span>
            <i>
              Itinéraire <Arrow />
            </i>
          </a>
          <a className="lr-ft-card" data-go="cta">
            <b>Un appel ?</b>
            <span>30 minutes avec Julien ou Théo</span>
            <i>
              Réserver un créneau <Arrow />
            </i>
          </a>
          <a className="lr-ft-card" data-go="cta">
            <b>Un projet ?</b>
            <span>Analyse et maquette offertes</span>
            <i>
              Démarrer un projet <Arrow />
            </i>
          </a>
        </div>
      </div>
      <nav className="lr-ft-grid" aria-label="Plan du site">
        <Col k="Expertises" links={EXPERTISES} />
        <Col k="Pour qui ?" links={PROFILS} />
        <Col k="Près de chez vous" links={VILLES} />
        <Col k="Le studio" links={FT_STUDIO} />
      </nav>
      {/* le ciel du site, avec Orio et Bételgeuse : la nuit se referme */}
      <div className="lr-ft-sky">
        {mobile ? (
          <div className="hm-layer">
            <img src="/images/bf5a322d7f4ded.png" alt="Le ciel et la constellation d’Orion, en pixels" />
            <img
              className="pxsvg bigword"
              src="/px/bigword-a5329b0d.svg"
              alt=""
              width={416}
              height={40}
              style={{ left: '-13px', top: '132px', opacity: '0.16' }}
            />
            <i className="betel" style={{ left: '193px', top: '88px' }} />
            <span className="orio" style={{ left: '91px', top: '34px' }} title="Orio et Bételgeuse">
              <span className="orio-in">
                <img className="pxsvg" src="/px/art-c8610941.svg" alt="" width={88} height={92} />
              </span>
            </span>
          </div>
        ) : (
          <div className="hm-layer">
            <img src="/images/926133384353c5.png" alt="Le ciel et la constellation d’Orion, en pixels" />
            <img
              className="pxsvg bigword"
              src="/px/bigword-b79decb3.svg"
              alt=""
              width={1530}
              height={147}
              style={{ left: '-45px', top: '158px', opacity: '0.16' }}
            />
            <i className="betel" style={{ left: '746px', top: '78px' }} />
            <span className="orio" style={{ left: '588px', top: '62px' }} title="Orio et Bételgeuse">
              <span className="orio-in">
                <img className="pxsvg" src="/px/art-7159fa31.svg" alt="" width={132} height={138} />
              </span>
            </span>
          </div>
        )}
        <div className="lr-ft-legal">
          <span>© 2026 Orion Studio SAS — RCS 938 775 368</span>
          <div>
            <Link to="/mentions-legales">Mentions légales</Link>
            <Link to="/confidentialite">Confidentialité</Link>
            <Link to="/">L’accueil classique</Link>
            <button type="button" className="lr-top">
              Remonter au ciel <i aria-hidden="true">↑</i>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
