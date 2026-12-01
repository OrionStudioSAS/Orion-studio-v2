import type { ComponentType } from 'react'
import { Link } from 'react-router-dom'
import { MobileNav } from '../../components/shared/MobileNav'
import { MobileFooter } from '../../components/shared/MobileFooter'
import { articleBySlug, readTime } from '../../components/articles'
import type { Article } from '../../components/articles/types'
import { Author, Blocks, Checklist, Plus, Related } from './Blocks'

function ArticleMobile({ a }: { a: Article }) {
  const n = a.sections.length
  return (
    <section className="artboard mo a-page">
      <MobileNav />
      <header className="mo-hero ma-head">
        <div className="crumb">
          <Link to="/ressources">
            Ressources / <b>{a.cat}</b>
          </Link>
        </div>
        <div className="a-meta ma-meta">
          <span>{a.cat}</span>
          <span>{readTime(a)} min de lecture</span>
          <span>{a.date}</span>
        </div>
        <h1 className="mo-h1 ma-h1">{a.title}</h1>
        <p className="mo-lead">{a.dek}</p>
        <div className="a-by">
          <span className="av">{a.author[0]}</span>
          <div>
            <b>{a.author}</b>Cofondateur d’Orion Studio
          </div>
        </div>
      </header>
      <div className="ma-hero a-hero-px">
        <img src={a.img} alt={a.imgAlt} />
      </div>
      <div className="ma-toc">
        <div className="ma-toc-h" role="button" tabIndex={0} aria-expanded="false">
          <span>Sommaire</span>
          <span className="a-progt">0 % lu</span>
          <Plus />
        </div>
        <div className="ma-toc-l">
          <div>
            {a.sections.map((s, i) => (
              <a data-s={i} role="button" tabIndex={0} key={s.t}>
                {s.t}
              </a>
            ))}
            <a data-s={n} role="button" tabIndex={0}>
              La checklist
            </a>
          </div>
        </div>
        <div className="a-prog">
          <i />
        </div>
      </div>
      <article className="a-txt ma-txt">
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
          <div className="mo-faq">
            {a.faq.map((f, i) => (
              <div className="mo-q" key={f.q}>
                <div className="mo-q-h">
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
      <div className="ma-box">
        <div className="a-sbox">
          <div className="a-k">{a.side.k}</div>
          <b>{a.side.t}</b>
          <p>{a.side.d}</p>
          <a className="btn btn-acc mo-btn">{a.side.btn}</a>
        </div>
        <div className="a-share ma-share">
          <span className="a-copy" role="button" tabIndex={0}>
            Copier le lien
          </span>
          <span>LinkedIn</span>
          <span>E-mail</span>
        </div>
      </div>
      <section className="mo-sec">
        <div className="mo-shead mo-shead-row">
          <h2 className="mo-h2">À lire ensuite</h2>
          <Link to="/ressources" className="lnk">
            Tous les articles
          </Link>
        </div>
        <div className="mr-list ma-rel">
          <Related a={a} mobile />
        </div>
      </section>
      <MobileFooter cta={a.cta} />
    </section>
  )
}

const made = new Map<string, ComponentType>()
export function page(slug: string): ComponentType {
  let C = made.get(slug)
  if (!C) {
    const a = articleBySlug(slug)
    if (!a) throw new Error(`Article inconnu : ${slug}`)
    C = () => <ArticleMobile a={a} />
    made.set(slug, C)
  }
  return C
}
