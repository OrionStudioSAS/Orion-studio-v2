import { useState } from 'react'
import { Link } from 'react-router-dom'
import { articleBySlug, articlePath, cardBySlug, readTime } from '../components/articles'
import type { Article, Block } from '../components/articles/types'
import type { Chapter } from './shell'
import { Arrow, Fin, Hud, Menu, Pied } from './shell'
import { Questions } from './blocks'
import { IA } from './data/articleIA'

/**
 * Les articles : un en-tête de nuit avec la scène en pixels, puis une lecture calme
 * (sommaire qui suit la lecture, encadrés, checklist à cocher), les questions et la fin.
 */

export type LBlock = Block | { fig: string; c: string }
export type Lecture = Omit<Article, 'sections'> & { sections: { t: string; b: LBlock[] }[] }

function Bloc({ b }: { b: LBlock }) {
  if (typeof b === 'string') return <p>{b}</p>
  if ('h3' in b) return <h3>{b.h3.replace(/^\d+\.\s*/, '')}</h3>
  if ('quote' in b) return <blockquote>{b.quote}</blockquote>
  if ('ul' in b)
    return (
      <ul>
        {b.ul.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    )
  if ('ol' in b)
    return (
      <ol>
        {b.ol.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ol>
    )
  if ('table' in b)
    return (
      <div className="lr-art-tab">
        <table>
          <thead>
            <tr>
              {b.table.head.map((h, i) => (
                <th key={i}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.table.rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) => (
                  <td key={j}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  if ('code' in b)
    return (
      <pre className="lr-art-code">
        {b.code.map((l, i) => (
          <code key={i}>{l || ' '}</code>
        ))}
      </pre>
    )
  if ('fig' in b)
    return (
      <figure className="lr-art-fig">
        <img src={b.fig} alt="" loading="lazy" />
        <figcaption>{b.c}</figcaption>
      </figure>
    )
  return (
    <aside className="lr-art-tip">
      <b>{b.k ?? 'Bon à savoir'}</b>
      {b.tip}
    </aside>
  )
}

/** La checklist : chaque point se coche, le compte suit. */
function Check({ items }: { items: string[] }) {
  const [on, setOn] = useState<boolean[]>(() => items.map(() => false))
  const n = on.filter(Boolean).length
  return (
    <div className="lr-art-ck">
      <ul>
        {items.map((x, i) => (
          <li
            role="checkbox"
            aria-checked={on[i]}
            tabIndex={0}
            className={on[i] ? 'on' : undefined}
            key={x}
            onClick={() => setOn((o) => o.map((v, j) => (j === i ? !v : v)))}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault()
                setOn((o) => o.map((v, j) => (j === i ? !v : v)))
              }
            }}
          >
            <i aria-hidden="true" />
            {x}
          </li>
        ))}
      </ul>
      <p>
        <b>{n}</b> sur {items.length} points cochés
      </p>
    </div>
  )
}

function Page({ a, read, mobile }: { a: Lecture; read: number; mobile: boolean }) {
  const CH: Chapter[] = [
    { id: 'ah', name: a.short, time: '', bg: '#08102a', fg: '#f4f4f1' },
    { id: 'art', name: 'Lecture', time: '', bg: '#f7f5f0', fg: '#0e0e0c' },
    { id: 'faq', name: 'Questions', time: '', bg: '#f1ede4', fg: '#0e0e0c' },
    { id: 'rel', name: 'À lire ensuite', time: '', bg: '#fbf3e6', fg: '#0e0e0c' },
    { id: 'fin', name: 'À vous', time: '', bg: '#08102a', fg: '#f4f4f1' },
  ]
  const related = a.related.map(cardBySlug).filter((c) => c !== undefined)
  return (
    <div className={mobile ? 'lr lr-m lr-pg' : 'lr lr-pg'} data-chapters={JSON.stringify(CH)}>
      <Hud chapters={CH} />
      <Menu />
      <header className="lr-ch lr-ah" data-ch={0}>
        <div className="lr-ah-in">
          <nav className="lr-crumb" aria-label="Fil d’Ariane">
            <span>
              <Link to="/ressources">Ressources</Link>
            </span>
            <span>
              <i aria-hidden="true">/</i>
              <b>{a.cat}</b>
            </span>
          </nav>
          <h1 className="lr-ah-h">{a.title}</h1>
          <p className="lr-ah-dek">{a.dek}</p>
          <p className="lr-ah-meta">
            <span>{a.author}, cofondateur d’Orion Studio</span>
            <span>{read} min de lecture</span>
            <span>Publié le {a.date}</span>
            {a.updated && <span>Mis à jour le {a.updated}</span>}
          </p>
        </div>
        <div className="lr-ah-img">
          <img src={a.img} alt={a.imgAlt} />
        </div>
      </header>
      <section className="lr-ch lr-art" data-ch={1}>
        <aside className="lr-art-toc">
          <span className="lr-k">Sommaire</span>
          {a.sections.map((s, i) => (
            <a href={`#s${i}`} className={i === 0 ? 'on' : undefined} key={s.t}>
              {s.t}
            </a>
          ))}
          <a href={`#s${a.sections.length}`}>La checklist</a>
        </aside>
        <article className="lr-art-txt">
          <div className="lr-art-tldr">
            <span className="lr-k">L’essentiel en 30 secondes</span>
            <ul>
              {a.tldr.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          {a.sections.map((s, i) => (
            <div className="lr-art-s" key={s.t}>
              <h2 id={`s${i}`}>{s.t}</h2>
              {s.b.map((b, j) => (
                <Bloc b={b} key={j} />
              ))}
            </div>
          ))}
          <div className="lr-art-s">
            <h2 id={`s${a.sections.length}`}>La checklist</h2>
            <Check items={a.check} />
          </div>
        </article>
        <aside className="lr-art-side">
          <div className="lr-art-box">
            <span className="lr-k">{a.side.k}</span>
            <b>{a.side.t}</b>
            <p>{a.side.d}</p>
            <a className="lr-btn" data-go="cta">
              {a.side.btn}
            </a>
          </div>
          <div className="lr-art-in">
            <span className="lr-k">Dans cet article</span>
            {a.inside.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
        </aside>
      </section>
      <Questions ch={2} items={a.faq} />
      <section className="lr-ch lr-rel" data-ch={3}>
        <div className="lr-rel-t">
          <div>
            <span className="lr-k">Ressources</span>
            <h2 className="lr-h2">
              À lire
              <span className="serif">ensuite.</span>
            </h2>
          </div>
          <Link to="/ressources" className="lr-link">
            Tous les articles <Arrow />
          </Link>
        </div>
        <div className="lr-cards lr-rv">
          {related.map((c) => (
            <Link to={articlePath(c.slug)} className="lr-card" key={c.slug}>
              <img src={c.img} alt="" loading="lazy" />
              <span className="lr-card-k">
                {c.cat} · {c.read} min
              </span>
              <b>{c.title}</b>
            </Link>
          ))}
        </div>
      </section>
      <Fin ch={4} mobile={mobile} title={a.cta.t} serif={a.cta.serif} />
      <Pied mobile={mobile} />
    </div>
  )
}

export const article = (slug: string, mobile: boolean) =>
  function ArticlePage() {
    if (slug === IA.slug) return <Page a={IA} read={11} mobile={mobile} />
    const a = articleBySlug(slug)!
    return <Page a={a} read={readTime(a)} mobile={mobile} />
  }
