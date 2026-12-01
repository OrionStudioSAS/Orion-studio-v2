import type { ComponentType } from 'react'
import { Link } from 'react-router-dom'
import { Nav } from '../../components/shared/Nav'
import { MmVeilLive } from '../../components/shared/MmVeilLive'
import { CommentOnTravaille } from '../../components/shared/CommentOnTravaille'
import { IlsNousOntFait } from '../../components/shared/IlsNousOntFait'
import { LesExpertisesMobilisees2 } from '../../components/shared/LesExpertisesMobilisees2'
import { Footer } from '../../components/shared/Footer'
import { ALL_SECTORS, sectorBySlug } from '../../components/sectors/sectors'
import type { Sector } from '../../components/sectors/types'
import { CellUi, OthersRing, Plus } from './Parts'
import { AuditChat } from '../../components/shared/AuditChat'

const pad72 = { paddingLeft: '72px', paddingRight: '72px' }

function SectorDesktop({ s }: { s: Sector }) {
  return (
    <section className="artboard g-page s-page sx-page">
      <Nav />
      <MmVeilLive />
      <section className="hero">
        <div className="crumb">
          <Link to="/pour-qui">
            Pour qui ? / <b>{s.name}</b>
          </Link>
        </div>
        <h1 className="s-h1">
          <span className="s-a">{s.title}</span>
          <span className="serif">{s.serif}</span>
        </h1>
        <div className="hero-row">
          <p className="lead">{s.lead}</p>
          <div className="hero-cta">
            <div className="hero-btns">
              <a className="btn btn-ink">Analyser mon site</a>
              <Link to="/realisations" className="btn btn-ghost">
                Voir nos réalisations
              </Link>
            </div>
            <div className="proof">
              <svg
                className="pxstar"
                width="13.5"
                height="12"
                viewBox="0 0 13.5 12"
                fill="none"
                shapeRendering="crispEdges"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="6" y="0" width="1.5" height="1.5" fill="#FF4D1A" />
                <rect x="4.5" y="1.5" width="4.5" height="1.5" fill="#FF4D1A" />
                <rect x="4.5" y="3" width="4.5" height="1.5" fill="#FF4D1A" />
                <rect x="0" y="4.5" width="13.5" height="1.5" fill="#FF4D1A" />
                <rect x="1.5" y="6" width="10.5" height="1.5" fill="#FF4D1A" />
                <rect x="3" y="7.5" width="7.5" height="1.5" fill="#FF4D1A" />
                <rect x="1.5" y="9" width="4.5" height="1.5" fill="#FF4D1A" />
                <rect x="7.5" y="9" width="4.5" height="1.5" fill="#FF4D1A" />
                <rect x="1.5" y="10.5" width="3" height="1.5" fill="#FF4D1A" />
                <rect x="9" y="10.5" width="3" height="1.5" fill="#FF4D1A" />
              </svg>
              <span>5/5 sur Google · Paris · France</span>
            </div>
          </div>
        </div>
      </section>

      <div className="hero-media sx-media sx-media-px">
        <div className="hm-layer">
          <img src={s.img} alt={s.imgAlt} />
        </div>
        <AuditChat />
        <div className="capt">{s.capt}</div>
      </div>

      <section className="sec" style={{ padding: '0', borderTop: 'none' }}>
        <div className="shead" style={pad72}>
          <h2 className="h2">
            Ce que votre site
            <br />
            <span className="serif">doit faire pour vous.</span>
          </h2>
        </div>
        <div className="ocs">
          {s.ocs.map((o) => (
            <div className="oc" key={o.t}>
              <h3>{o.t}</h3>
              <p>{o.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sec" style={{ padding: '0' }}>
        <div className="shead" style={pad72}>
          <h2 className="h2">
            Ce qu’on livre
            <br />
            <span className="serif">concrètement.</span>
          </h2>
          <p className="lead">
            Chaque projet assemble les briques dont vous avez besoin, pas une de plus. Les écrans ci-dessous
            sont des exemples.
          </p>
        </div>
        <div className="gcells">
          {s.cells.map((c) => (
            <article className="gc" key={c.t}>
              <div className="gc-ui">
                <div className="gcu">
                  <CellUi c={c} />
                </div>
              </div>
              <div className="gc-b">
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CommentOnTravaille />
      <IlsNousOntFait />
      <LesExpertisesMobilisees2 />

      <section className="sec" style={{ padding: '0' }}>
        <div className="shead" style={{ ...pad72, paddingTop: '96px' }}>
          <h2 className="h2">
            Les autres
            <br />
            <span className="serif">secteurs.</span>
          </h2>
          <p className="lead">Chaque métier a ses outils. Choisissez le vôtre.</p>
          <Link to="/pour-qui" className="lnk sx-alllnk">
            Voir tous les secteurs
          </Link>
        </div>
        <div className="sx-oth">
          <OthersRing list={ALL_SECTORS.filter((x) => x.key !== s.key)} mobile={false} />
        </div>
      </section>

      <section className="sec" style={{ padding: '0' }}>
        <div className="faq">
          <div className="faq-l">
            <h2 className="h2">
              Questions
              <br />
              <span className="serif">fréquentes.</span>
            </h2>
            <p className="lead">Les réponses aux questions qu’on nous pose le plus souvent sur ce sujet.</p>
            <Link to="/faq" className="lnk">
              Toute la FAQ
            </Link>
          </div>
          <div className="acc">
            {s.faq.map((f) => (
              <div className="q" key={f.q}>
                <div className="q-h">
                  <span>{f.q}</span>
                  <Plus open />
                </div>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="g-cta">
        <Footer>
          <div className="cta">
            <h2>
              {s.cta.t}
              <span className="serif">{s.cta.serif}</span>
            </h2>
            <div className="cta-r">
              <div className="cta-btns">
                <Link to="/realisations" className="btn btn-line">
                  Voir nos réalisations
                </Link>
                <a className="btn btn-acc">
                  Analyser mon site <span className="kbd">↵</span>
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

// une page par secteur, créée une seule fois (le routeur a besoin d'un composant stable)
const made = new Map<string, ComponentType>()
export function page(slug: string): ComponentType {
  let C = made.get(slug)
  if (!C) {
    const s = sectorBySlug(slug)
    if (!s) throw new Error(`Secteur inconnu : ${slug}`)
    C = () => <SectorDesktop s={s} />
    made.set(slug, C)
  }
  return C
}
