import { OrioSteps } from './OrioSteps'

const LEAD =
  'Vous savez toujours où en est votre projet. Un site vitrine prend en moyenne 4 à 8 semaines, selon sa complexité et le rythme des échanges.'

/** « Cinq étapes. Zéro zone grise. » : Orio avance sur la barre au rythme du défilement. */
export function StepsSection({ mobile = false }: { mobile?: boolean }) {
  if (mobile)
    return (
      <section className="mo-sec s2-msec">
        <OrioSteps
          mobile
          head={
            <div className="mo-shead">
              <h2 className="mo-h2">
                Cinq étapes.<span className="serif">Zéro zone grise.</span>
              </h2>
              <p className="mo-lead">{LEAD}</p>
            </div>
          }
        />
      </section>
    )
  return (
    <section className="sec" style={{ padding: '0' }}>
      <div className="shead" style={{ paddingLeft: '72px', paddingRight: '72px' }}>
        <h2 className="h2">
          Cinq étapes.
          <br />
          <span className="serif">Zéro zone grise.</span>
        </h2>
        <p className="lead">{LEAD}</p>
      </div>
      <OrioSteps />
    </section>
  )
}
