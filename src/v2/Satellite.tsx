import type { Chapter } from './shell'
import { Fin, Hud, Menu, Pied } from './shell'
import { Allume, Ouverture, Questions } from './blocks'
import { STUDIOS } from './siteMap'
import type { StudioId } from './data/studios'
import { STUDIO_PAGES } from './data/studios'

/**
 * La page courte d'un studio voisin (Orion 3D, Orion Automation, Orion Software) :
 * la scène s'ouvre, le métier s'allume, les questions, puis un lien discret vers le site du studio.
 */
function Page({ id, mobile }: { id: StudioId; mobile: boolean }) {
  const s = STUDIO_PAGES[id]
  const autres = STUDIOS.filter((x) => x.id !== id)
  const CH: Chapter[] = [
    { id: 'ov', name: s.nom, time: '', bg: '#08102a', fg: '#f4f4f1' },
    { id: 'al', name: `${s.nom} ?`, time: '', bg: '#f1ede4', fg: '#0e0e0c' },
    { id: 'faq', name: 'Questions', time: '', bg: '#fbf3e6', fg: '#0e0e0c' },
    { id: 'out', name: s.site, time: '', bg: '#0f1d3a', fg: '#f4f4f1' },
    { id: 'fin', name: 'À vous', time: '', bg: '#08102a', fg: '#f4f4f1' },
  ]
  return (
    <div className={mobile ? 'lr lr-m lr-pg' : 'lr lr-pg'} data-chapters={JSON.stringify(CH)}>
      <Hud chapters={CH} />
      <Menu />
      <Ouverture
        ch={0}
        crumb={[{ t: 'Services', to: '/expertises/site-internet' }, { t: s.nom }]}
        a={s.a}
        b={s.b}
        lead={s.lead}
        img={s.img}
        alt={s.alt}
        capt={s.capt}
        sub={s.sub}
        site={`https://${s.site}/`}
      />
      <Allume ch={1} k={`${s.nom}, c’est quoi ?`} pts={s.pts}>
        {s.what}
      </Allume>
      <Questions ch={2} items={s.faq} />
      <section className="lr-ch lr-out" data-ch={3}>
        <div className="lr-out-in">
          <span className="lr-k">{s.nom}</span>
          <p className="lr-out-t">{s.out}</p>
          <a className="lr-out-a" href={`https://${s.site}`} target="_blank" rel="noopener">
            En savoir plus sur {s.site} <i aria-hidden="true">↗</i>
          </a>
          <p className="lr-out-o">
            Nos autres studios :{' '}
            {autres.map((x, i) => (
              <span key={x.id}>
                {i > 0 && ' · '}
                <a href={`https://${x.site}`} target="_blank" rel="noopener">
                  {x.t}
                </a>
              </span>
            ))}
          </p>
        </div>
      </section>
      <Fin ch={4} mobile={mobile} title={s.cta.t} serif={s.cta.serif} />
      <Pied mobile={mobile} />
    </div>
  )
}

export const studio = (id: StudioId, mobile: boolean) =>
  function StudioPage() {
    return <Page id={id} mobile={mobile} />
  }
