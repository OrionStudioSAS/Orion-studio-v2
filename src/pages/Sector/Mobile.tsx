import type { ComponentType } from 'react'
import { Link } from 'react-router-dom'
import { MobileNav } from '../../components/shared/MobileNav'
import { MoCommentOnTravaille2 } from '../../components/shared/MoCommentOnTravaille2'
import { MobileFooter } from '../../components/shared/MobileFooter'
import { ALL_SECTORS, sectorBySlug } from '../../components/sectors/sectors'
import type { Sector } from '../../components/sectors/types'
import { CellUi, OthersRing, Plus } from './Parts'
import { MoAuditChat } from '../../components/shared/AuditChat'

function SectorMobile({ s }: { s: Sector }) {
  return (
    <section className="artboard mo sx-page">
      <MobileNav />
      <section className="mo-hero">
        <div className="crumb">
          <Link to="/pour-qui">
            Pour qui ? / <b>{s.name}</b>
          </Link>
        </div>
        <h1 className="mo-h1">
          {s.title}
          <span className="serif">{s.serif}</span>
        </h1>
        <p className="mo-lead">{s.lead}</p>
        <div className="mo-btns">
          <a className="btn btn-ink mo-btn">Analyser mon site</a>
          <Link to="/realisations" className="btn btn-ghost mo-btn">
            Voir nos réalisations
          </Link>
        </div>
      </section>

      <div className="mo-media mg-media sx-media-px">
        <div className="hm-layer">
          <img className="mo-media-bg" src={s.img} alt={s.imgAlt} />
        </div>
        <MoAuditChat />
        <div className="mo-capt">{s.capt}</div>
      </div>

      <section className="mo-sec">
        <div className="mo-shead">
          <h2 className="mo-h2">
            Ce que votre site<span className="serif">doit faire pour vous.</span>
          </h2>
        </div>
        <div className="sxm-ocs">
          {s.ocs.map((o) => (
            <div className="sxm-oc" key={o.t}>
              <h3>{o.t}</h3>
              <p>{o.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mo-sec">
        <div className="mo-shead">
          <h2 className="mo-h2">
            Ce qu’on livre<span className="serif">concrètement.</span>
          </h2>
          <p className="mo-lead">
            Chaque projet assemble les briques dont vous avez besoin, pas une de plus. Les écrans ci-dessous
            sont des exemples.
          </p>
        </div>
        <div className="sxm-cards">
          {s.cells.map((c) => (
            <article className="sxm-card" key={c.t}>
              <div className="sxm-ui">
                <CellUi c={c} />
              </div>
              <h3>{c.t}</h3>
              <p>{c.d}</p>
            </article>
          ))}
        </div>
      </section>

      <MoCommentOnTravaille2 />

      <section className="mo-sec">
        <div className="mo-shead">
          <h2 className="mo-h2">
            Les autres<span className="serif">secteurs.</span>
          </h2>
        </div>
        <OthersRing list={ALL_SECTORS.filter((x) => x.key !== s.key)} mobile />
        <Link to="/pour-qui" className="lnk sx-alllnk sxm-alllnk">
          Voir tous les secteurs
        </Link>
      </section>

      <section className="mo-sec">
        <div className="mo-shead">
          <h2 className="mo-h2">
            Vos questions,<span className="serif">nos réponses.</span>
          </h2>
        </div>
        <div className="mo-faq">
          {s.faq.map((f) => (
            <div className="mo-q" key={f.q}>
              <div className="mo-q-h">
                <span>{f.q}</span>
                <Plus />
              </div>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <MobileFooter
        cta={{
          t: s.cta.t,
          serif: s.cta.serif,
          btn: 'Analyser mon site',
          link: { to: '/realisations', label: 'Voir nos réalisations' },
        }}
      />
    </section>
  )
}

const made = new Map<string, ComponentType>()
export function page(slug: string): ComponentType {
  let C = made.get(slug)
  if (!C) {
    const s = sectorBySlug(slug)
    if (!s) throw new Error(`Secteur inconnu : ${slug}`)
    C = () => <SectorMobile s={s} />
    made.set(slug, C)
  }
  return C
}
