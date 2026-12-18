import type { ServiceId } from '../components/services/servicesData'
import { PROJECTS, SERVICES } from '../components/services/servicesData'
import type { Chapter, Project } from './shell'
import { Fin, Hud, Menu, Pied, Toutes } from './shell'
import { Allume, Ouverture, Questions } from './blocks'
import { EXPERTISES_HERO } from './data/expertises'

/**
 * Les pages expertises, en version courte : la scène s'ouvre, l'idée s'allume mot à mot,
 * les réalisations arrivent en éventail, puis les questions et la fin.
 */

// l'éventail : les projets cités par la page d'abord, puis les autres jusqu'à cinq
const AUTRES: (keyof typeof PROJECTS)[] = ['housses', 'chateau', 'dathy', 'moulin', 'entrepreneurs', 'bocaux']

// où mène chaque marche du fil d'Ariane
const CRUMB_TO: Record<string, string> = {
  Services: '/expertises/site-internet',
  'Orion Web': '/expertises/site-internet',
  'Orion Growth': '/expertises/referencement',
}

function Page({ id, mobile }: { id: ServiceId; mobile: boolean }) {
  const h = EXPERTISES_HERO[id]
  const S = SERVICES[id]
  const parts = h.crumb.split(' / ')
  const name = h.nom || parts[parts.length - 1]
  const keys = [...S.refs.map((r) => r.p), ...AUTRES.filter((k) => !S.refs.some((r) => r.p === k))]
  const fan: Project[] = keys.slice(0, 5).map((k) => PROJECTS[k])
  const CH: Chapter[] = [
    { id: 'ov', name, time: '', bg: '#08102a', fg: '#f4f4f1' },
    { id: 'al', name: `${name} ?`, time: '', bg: '#f1ede4', fg: '#0e0e0c' },
    { id: 'tt', name: 'Réalisations', time: '', bg: '#08102a', fg: '#f4f4f1' },
    { id: 'faq', name: 'Questions', time: '', bg: '#f1ede4', fg: '#0e0e0c' },
    { id: 'fin', name: 'À vous', time: '', bg: '#08102a', fg: '#f4f4f1' },
  ]
  const crumb = parts.map((t, i) => (i === parts.length - 1 ? { t } : { t, to: CRUMB_TO[t] }))
  return (
    <div className={mobile ? 'lr lr-m lr-pg' : 'lr lr-pg'} data-chapters={JSON.stringify(CH)}>
      <Hud chapters={CH} />
      <Menu />
      <Ouverture
        ch={0}
        crumb={crumb}
        a={h.a}
        b={h.b}
        lead={h.lead}
        img={h.img}
        alt={h.alt}
        capt={h.capt}
        sub={h.sub}
      />
      <Allume
        ch={1}
        k={`${name}, c’est quoi ?`}
        pts={S.what.points.map((p) => ({ t: p.t, d: p.d, to: p.links?.[0]?.to, l: p.links?.[0]?.label }))}
      >
        {S.what.lead}
      </Allume>
      <Toutes ch={2} fan={fan} />
      <Questions ch={3} items={S.faq} />
      {h.cta ? (
        <Fin ch={4} mobile={mobile} title={h.cta.t} serif={h.cta.serif} />
      ) : (
        <Fin ch={4} mobile={mobile} />
      )}
      <Pied mobile={mobile} />
    </div>
  )
}

export const expertise = (id: ServiceId, mobile: boolean) =>
  function ExpertisePage() {
    return <Page id={id} mobile={mobile} />
  }
