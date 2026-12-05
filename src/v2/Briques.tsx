import type React from 'react'
import { css } from './shell'
import { Browser } from './blocks'

/** Un écran d'exemple : chaque brique livrée est montrée par un petit morceau d'interface. */
export type Cell = { t: string; d: string } & (
  | { kind: 'list'; h: string; rows: [string, string][] | string[][] }
  | { kind: 'form'; h: string; fields: [string, string][] | string[][]; cta: string }
  | { kind: 'slots'; h: string; slots: [string, string][] | string[][]; cta: string }
  | { kind: 'gbp'; n: string; m: string }
  | { kind: 'serp'; q: string; u: string; title: string; desc: string }
  | { kind: 'ad'; u: string; title: string; desc: string; links: string[] }
  | { kind: 'flow'; rows: string[][] }
  | { kind: 'chat'; rows: string[][] }
  | { kind: 'site'; url: string }
  | { kind: 'shot'; src: string; url: string }
  | { kind: 'thumbs'; imgs: string[] }
  | { kind: 'shop'; k: string; name: string; price: string; cta: string }
  | { kind: 'cart'; rows: string[][]; cta: string }
  | { kind: 'bars'; h: string; bars: number[] }
)

/** Le petit écran d'une brique. */
export function Ui({ c }: { c: Cell }): React.ReactNode {
  switch (c.kind) {
    case 'site':
      return (
        <Browser url={c.url} className="lr-ui-site">
          <b>
            Votre métier,
            <span className="serif"> dit simplement.</span>
          </b>
          <span className="lr-ui-row">
            <i />
            <i />
            <i />
          </span>
          <span className="lr-ui-btn">Prendre contact</span>
        </Browser>
      )
    case 'shot':
      return (
        <Browser url={c.url} className="lr-ui-shot">
          <img src={c.src} alt="" loading="lazy" />
        </Browser>
      )
    case 'form':
      return (
        <div className="lr-ui lr-ui-form">
          <b>{c.h}</b>
          {c.fields.map(([k, v]) => (
            <span key={k}>
              <em>{k}</em>
              {v}
            </span>
          ))}
          <span className="lr-ui-btn">{c.cta}</span>
        </div>
      )
    case 'slots':
      return (
        <div className="lr-ui lr-ui-slots">
          <b>{c.h}</b>
          <span className="lr-ui-sl">
            {c.slots.map(([h, s]) => (
              <i className={s || undefined} key={h}>
                {h}
              </i>
            ))}
          </span>
          <span className="lr-ui-btn">{c.cta}</span>
        </div>
      )
    case 'list':
      return (
        <div className="lr-ui lr-ui-list">
          <b>{c.h}</b>
          {c.rows.map(([a, v]) => (
            <span key={a}>
              {a}
              <em>{v}</em>
            </span>
          ))}
        </div>
      )
    case 'gbp':
      return (
        <div className="lr-ui lr-ui-gmb">
          <span className="lr-ui-map" />
          <b>{c.n}</b>
          <em>{c.m}</em>
          <span className="lr-ui-st">★★★★★</span>
          <span className="lr-ui-acts">
            <i>Itinéraire</i>
            <i>Appeler</i>
            <i>Site web</i>
          </span>
        </div>
      )
    case 'serp':
      return (
        <div className="lr-ui lr-ui-serp">
          <span className="lr-ui-q">{c.q}</span>
          <span className="lr-ui-res">
            <em>{c.u}</em>
            <b>{c.title}</b>
            <span>{c.desc}</span>
          </span>
          <span className="lr-ui-res lr-ui-dim">
            <i />
            <i />
          </span>
        </div>
      )
    case 'ad':
      return (
        <div className="lr-ui lr-ui-serp">
          <span className="lr-ui-ad">Sponsorisé</span>
          <span className="lr-ui-res">
            <em>{c.u}</em>
            <b>{c.title}</b>
            <span>{c.desc}</span>
          </span>
          <span className="lr-ui-acts">
            {c.links.map((l) => (
              <i key={l}>{l}</i>
            ))}
          </span>
        </div>
      )
    case 'flow':
      return (
        <div className="lr-ui lr-ui-flow">
          {c.rows.map(([a, b]) => (
            <span key={a}>
              <b>{a}</b>
              <em>{b}</em>
            </span>
          ))}
        </div>
      )
    case 'chat':
      return (
        <div className="lr-ui lr-ui-chat">
          {c.rows.map(([me, who, m]) => (
            <span className={me || undefined} key={m}>
              <em>{who}</em>
              {m}
            </span>
          ))}
        </div>
      )
    case 'thumbs':
      return (
        <div className="lr-ui lr-ui-th">
          {c.imgs.map((s) => (
            <img src={s} alt="" loading="lazy" key={s} />
          ))}
        </div>
      )
    case 'shop':
      return (
        <div className="lr-ui lr-ui-shop">
          <span className="lr-ui-jar" />
          <span>
            <em>{c.k}</em>
            <b>{c.name}</b>
            <strong>{c.price}</strong>
            <span className="lr-ui-btn">{c.cta}</span>
          </span>
        </div>
      )
    case 'cart':
      return (
        <div className="lr-ui lr-ui-list lr-ui-cart">
          <b>Votre panier</b>
          {c.rows.map(([a, s, v]) => (
            <span key={a}>
              <span>
                {a}
                <small>{s}</small>
              </span>
              <em>{v}</em>
            </span>
          ))}
          <span className="lr-ui-btn">{c.cta}</span>
        </div>
      )
    case 'bars': {
      const max = Math.max(...c.bars)
      return (
        <div className="lr-ui lr-ui-bars">
          <b>{c.h}</b>
          <span>
            {c.bars.map((h, i) => (
              <i style={css({ '--h': h / max })} key={i} />
            ))}
          </span>
        </div>
      )
    }
  }
}

/** Les briques qu'on livre : elles défilent de côté pendant que le titre reste à l'écran. */
export function Briques({
  ch,
  cells,
  k = 'Ce qu’on livre, concrètement',
  title = 'Les briques',
  serif = 'dont vous avez besoin.',
  p = 'Chaque projet assemble les briques dont vous avez besoin, pas une de plus. Les écrans ci-dessous sont des exemples.',
}: {
  ch: number
  cells: Cell[]
  k?: string
  title?: string
  serif?: string
  p?: string
}) {
  return (
    <section className="lr-ch lr-hz" data-ch={ch} style={css({ '--n': cells.length })}>
      <div className="lr-st">
        <div className="lr-hz-t">
          <span className="lr-k">{k}</span>
          <h2 className="lr-h2">
            {title}
            <span className="serif">{serif}</span>
          </h2>
          <p>{p}</p>
        </div>
        <div className="lr-hz-track">
          {cells.map((c) => (
            <article className="lr-hz-c" key={c.t}>
              <div className="lr-hz-ui">
                <Ui c={c} />
              </div>
              <b>{c.t}</b>
              <p>{c.d}</p>
            </article>
          ))}
        </div>
        <div className="lr-hz-bar" aria-hidden="true">
          <i />
        </div>
      </div>
    </section>
  )
}
