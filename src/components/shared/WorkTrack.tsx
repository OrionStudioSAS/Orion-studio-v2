import { Link } from 'react-router-dom'
import { PROJECTS } from '../services/servicesData'

export type WorkItem = {
  name: string
  tag: string
  desc: string
  to: string
  pixel: string
  real: string
  phone?: string
}

/** Accueil : les projets qu'on montre sur ordinateur et sur téléphone. */
const WORK: readonly WorkItem[] = [PROJECTS.swing, PROJECTS.housses, PROJECTS.entrepreneurs, PROJECTS.ocha]

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Les noms des projets défilent en géant derrière un ordinateur et un téléphone.
 * Quand un nom passe au centre, les deux écrans passent à ce projet.
 */
export function WorkTrack({
  mobile = false,
  items = WORK,
  title = 'Réalisations',
  serif = 'récentes.',
}: {
  mobile?: boolean
  items?: readonly WorkItem[]
  title?: string
  serif?: string
  lead?: string
}) {
  return (
    <section className={mobile ? 'hw hw-m' : 'hw'} id={mobile ? 'm-work' : 'd-work'}>
      <div className="hw-st">
        <div className="hw-head">
          {mobile ? (
            <h2 className="mo-h2">
              {title}
              <span className="serif">{serif}</span>
            </h2>
          ) : (
            <h2 className="h2">
              {title} <span className="serif">{serif}</span>
            </h2>
          )}
        </div>
        <div className="hw-line" aria-hidden="true">
          {items.map((w, i) => (
            <span key={w.to} className={i === 0 ? 'hw-w on' : 'hw-w'}>
              {w.name}
              <i>✦</i>
            </span>
          ))}
        </div>
        <Link to={items[0].to} className="hw-dev" data-cur="Voir le projet" aria-label="Voir le projet">
          <div className="dv">
            <div className="dv-lap">
              <div className="dv-scr">
                {items.map((w) => (
                  <img key={w.to} src={w.real} alt={`Aperçu : ${w.name}`} loading="lazy" draggable={false} />
                ))}
              </div>
              <i className="dv-base" />
            </div>
            <div className={items[0].phone ? 'dv-ph' : 'dv-ph off'}>
              <div className="dv-pscr">
                {items.map((w) => (
                  <img key={w.to} src={w.phone || w.real} alt="" loading="lazy" draggable={false} />
                ))}
              </div>
            </div>
          </div>
        </Link>
        <div className="hw-cap">
          {items.map((w, i) => (
            <Link
              key={w.to}
              to={w.to}
              className={i === 0 ? 'hw-c on' : 'hw-c'}
              data-phone={w.phone ? 1 : 0}
              tabIndex={i === 0 ? 0 : -1}
            >
              <span>{pad(i + 1)}</span>
              <b>{w.name}</b>
              <em>{w.tag}</em>
              <strong>
                Voir le projet <i aria-hidden="true">→</i>
              </strong>
            </Link>
          ))}
        </div>
        {/* la dernière « slide » : un cercle noir recouvre tout, et mène à toutes les réalisations */}
        <Link to="/realisations" className="hw-end" data-cur="Tout voir">
          <span className="hw-end-k">Golf, e-commerce, start-up, associations, artisans…</span>
          <b>
            Voir toutes nos <em>réalisations</em>
          </b>
          <span className="hw-end-go" aria-hidden="true">
            <i className="hw-end-mag">→</i>
          </span>
        </Link>
      </div>
    </section>
  )
}
