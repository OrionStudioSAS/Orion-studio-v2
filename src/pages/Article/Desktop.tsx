import type { ComponentType } from 'react'
import { Link } from 'react-router-dom'
import { Nav } from '../../components/shared/Nav'
import { MmVeilLive } from '../../components/shared/MmVeilLive'
import { Footer } from '../../components/shared/Footer'
import { articleBySlug, readTime } from '../../components/articles'
import type { Article } from '../../components/articles/types'
import { Author, Blocks, Checklist, Plus, Related } from './Blocks'

function ArticleDesktop({ a }: { a: Article }) {
  const n = a.sections.length
  return (
    <section className="artboard g-page a-page">
      <Nav />
      <MmVeilLive />
      <header className="a-head">
        <div className="crumb">
          <Link to="/ressources">
            Ressources / {a.cat} / <b>{a.short}</b>
          </Link>
        </div>
        <div className="a-meta">
          <span>{a.cat}</span>
          <span>{readTime(a)} min de lecture</span>
          <span>Publié le {a.date}</span>
          {a.updated && <span>Mis à jour le {a.updated}</span>}
        </div>
        <h1 className="a-h1">{a.title}</h1>
        <p className="a-dek">{a.dek}</p>
        <div className="a-by">
          <span className="av">{a.author[0]}</span>
          <div>
            <b>{a.author}</b>Cofondateur d’Orion Studio
          </div>
          <div className="a-share">
            <span className="a-copy" role="button" tabIndex={0}>
              Copier le lien
            </span>
            <span>LinkedIn</span>
            <span>E-mail</span>
          </div>
        </div>
      </header>
      <div className="a-hero a-hero-px">
        <img src={a.img} alt={a.imgAlt} />
      </div>
      <div className="a-body">
        <aside className="a-toc">
          <div className="a-k">Sommaire</div>
          {a.sections.map((s, i) => (
            <a className={i === 0 ? 'on' : ''} data-s={i} role="button" tabIndex={0} key={s.t}>
              <i>{String(i + 1).padStart(2, '0')}</i>
              {s.t}
            </a>
          ))}
          <a data-s={n} role="button" tabIndex={0}>
            <i>{String(n + 1).padStart(2, '0')}</i>La checklist
          </a>
          <div className="a-prog">
            <i />
          </div>
          <span className="a-progt">0 % lu</span>
        </aside>
        <article className="a-txt">
          <div className="tldr">
            <div className="a-k">L’essentiel en 30 secondes</div>
            <ul>
              {a.tldr.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          {a.sections.map((s, i) => [
            <h2 data-s={i} key={'h' + i}>
              {s.t}
            </h2>,
            <Blocks blocks={s.b} key={'b' + i} />,
          ])}
          <h2 data-s={n}>La checklist</h2>
          <Checklist a={a} />
          <div className="a-faq">
            <h2>Questions fréquentes</h2>
            <div className="acc">
              {a.faq.map((f, i) => (
                <div className="q" key={f.q}>
                  <div className="q-h">
                    <span>{f.q}</span>
                    <Plus open={i === 0} />
                  </div>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
          <Author a={a} />
        </article>
        <aside className="a-side">
          <div className="a-sbox">
            <div className="a-k">{a.side.k}</div>
            <b>{a.side.t}</b>
            <p>{a.side.d}</p>
            <a className="btn btn-acc btn-s">{a.side.btn}</a>
          </div>
          <div className="a-sbox a-sbox-l">
            <div className="a-k">Dans cet article</div>
            {a.inside.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
        </aside>
      </div>
      <section className="sec" style={{ padding: '0' }}>
        <div className="shead" style={{ paddingLeft: '72px', paddingRight: '72px', paddingTop: '96px' }}>
          <h2 className="h2">À lire ensuite</h2>
          <Link to="/ressources" className="lnk">
            Tous les articles
          </Link>
        </div>
        <div className="r-grid" style={{ paddingBottom: '112px' }}>
          <Related a={a} mobile={false} />
        </div>
      </section>
      <div className="g-cta">
        <Footer>
          <div className="cta">
            <h2>
              {a.cta.t}
              <span className="serif">{a.cta.serif}</span>
            </h2>
            <div className="cta-r">
              <div className="cta-btns">
                <Link to="/ressources" className="btn btn-line">
                  Lire nos autres articles
                </Link>
                <a className="btn btn-acc">
                  {a.cta.btn} <span className="kbd">↵</span>
                </a>
              </div>
              <span className="mail">
                ou écrivez à <b>hello@orion-studio.io</b>
              </span>
            </div>
          </div>
        </Footer>
      </div>
    </section>
  )
}

// une page par article, créée une seule fois (le routeur a besoin d'un composant stable)
const made = new Map<string, ComponentType>()
export function page(slug: string): ComponentType {
  let C = made.get(slug)
  if (!C) {
    const a = articleBySlug(slug)
    if (!a) throw new Error(`Article inconnu : ${slug}`)
    C = () => <ArticleDesktop a={a} />
    made.set(slug, C)
  }
  return C
}
