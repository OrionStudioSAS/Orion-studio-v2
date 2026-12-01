import { Link } from 'react-router-dom'
import type { Article, Block } from '../../components/articles/types'
import { articlePath, cardBySlug } from '../../components/articles'

/** Le texte d'un article : chaque bloc donne l'élément HTML correspondant. */
export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (typeof b === 'string') return <p key={i}>{b}</p>
        if ('h3' in b) return <h3 key={i}>{b.h3}</h3>
        if ('quote' in b) return <blockquote key={i}>{b.quote}</blockquote>
        if ('ul' in b)
          return (
            <ul className="a-ul" key={i}>
              {b.ul.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          )
        if ('ol' in b)
          return (
            <ol className="a-ol" key={i}>
              {b.ol.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
          )
        if ('table' in b)
          return (
            <div className="a-tabw" key={i}>
              <table className="a-tab">
                <thead>
                  <tr>
                    {b.table.head.map((h, j) => (
                      <th key={j}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.table.rows.map((r, j) => (
                    <tr key={j}>
                      {r.map((c, k) => (
                        <td key={k}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        if ('code' in b)
          return (
            <div className="code a-code" key={i}>
              {b.code.map((l, j) => (
                <div key={j}>{l.startsWith('#') ? <span className="c-k">{l}</span> : l}</div>
              ))}
            </div>
          )
        return (
          <aside className="a-tip" key={i}>
            {b.k && <div className="a-k">{b.k}</div>}
            <p>{b.tip}</p>
          </aside>
        )
      })}
    </>
  )
}

export const Plus = ({ open = false }: { open?: boolean }) => (
  <svg
    className="plus"
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d={open ? 'M0 6H12' : 'M6 0V12M0 6H12'} stroke="currentColor" strokeWidth="1.2" />
  </svg>
)

export const Checklist = ({ a }: { a: Article }) => (
  <>
    <ul className="a-check">
      {a.check.map((c) => (
        <li role="checkbox" aria-checked="false" tabIndex={0} key={c}>
          <i />
          {c}
        </li>
      ))}
    </ul>
    <div className="a-ckc">
      <b>0</b> sur {a.check.length} points cochés
    </div>
  </>
)

export const BIO = {
  Julien:
    'Cofondateur d’Orion Studio. Conçoit des sites et des applications web depuis Paris, et suit de près le référencement et l’arrivée des moteurs génératifs.',
  Théo: 'Cofondateur d’Orion Studio. Conçoit et développe des sites, des boutiques et des outils sur-mesure depuis Paris.',
}

export const Author = ({ a }: { a: Article }) => (
  <div className="a-author">
    <span className="av av-lg">{a.author[0]}</span>
    <div>
      <b>{a.author}</b>
      <span>{BIO[a.author]}</span>
      <Link to="/ressources" className="lnk">
        Tous les articles
      </Link>
    </div>
  </div>
)

/** Les articles liés, sous forme de cartes (ordinateur) ou de lignes (mobile). */
export const Related = ({ a, mobile }: { a: Article; mobile: boolean }) => (
  <>
    {a.related.map((s) => {
      const c = cardBySlug(s)
      if (!c) return null
      return mobile ? (
        <Link to={articlePath(c.slug)} className="mr-row" data-k={c.k} key={s}>
          <span className="r-im">
            <img src={c.img} alt="" />
          </span>
          <div>
            <div className="k">
              <span>{c.cat}</span>
              <span>{c.read} min</span>
            </div>
            <h3>{c.title}</h3>
            <span className="r-date">{c.date}</span>
          </div>
        </Link>
      ) : (
        <Link to={articlePath(c.slug)} className="r-card" data-k={c.k} key={s}>
          <span className="r-im">
            <img src={c.img} alt="" />
          </span>
          <div className="k">
            <span>{c.cat}</span>
            <span>{c.read} min de lecture</span>
          </div>
          <h3>{c.title}</h3>
          <span className="r-date">{c.date}</span>
        </Link>
      )
    })}
  </>
)
