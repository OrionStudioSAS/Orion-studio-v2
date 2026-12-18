import { PROJECTS } from '../components/services/servicesData'
import { SAT_OR_NULL } from '../sites'
import type { Chapter, Project } from './shell'
import { Fin, Hud, Menu, Pied, Toutes } from './shell'
import { Allume, Cas, Galerie, Ouverture } from './blocks'
import { REALS } from './data/realisations'

/**
 * Les pages réalisations : la scène du projet en pixels s'ouvre, le brief s'allume,
 * les écrans passent de pixels à nets, puis les galeries, les autres projets et la fin.
 */

// les galeries restent claires : deux fonds proches, sans passage gris entre deux couleurs opposées
const FONDS = ['#fbf3e6', '#f7f5f0']

function Page({ view, mobile }: { view: string; mobile: boolean }) {
  const r = REALS[view]
  const p = PROJECTS[r.key as keyof typeof PROJECTS] as Project
  const [first, ...rest] = r.secs
  // sur le site d'un studio, les autres projets sont ceux de ce studio
  const keys = SAT_OR_NULL ? SAT_OR_NULL.projets : (Object.keys(PROJECTS) as (keyof typeof PROJECTS)[])
  const fan = keys
    .filter((k) => k !== r.key && (SAT_OR_NULL || k !== 'admin'))
    .slice(0, 5)
    .map((k) => PROJECTS[k] as Project)
  const shot = r.shot || p.real
  const CH: Chapter[] = [
    { id: 'ov', name: r.name, time: '', bg: '#08102a', fg: '#f4f4f1' },
    { id: 'al', name: 'Le brief', time: '', bg: '#f1ede4', fg: '#0e0e0c' },
    { id: 'cas', name: 'Le projet', time: '', bg: '#f2c230', fg: '#0e0e0c' },
    ...rest.map((s, i) => ({
      id: `g${i}`,
      name: `${s.a} ${s.b}`,
      time: '',
      bg: FONDS[i % 2],
      fg: '#0e0e0c',
    })),
    { id: 'tt', name: 'Les autres projets', time: '', bg: '#f1ede4', fg: '#0e0e0c' },
    { id: 'fin', name: 'À vous', time: '', bg: '#08102a', fg: '#f4f4f1' },
  ]
  const n = 3 + rest.length
  return (
    <div className={mobile ? 'lr lr-m lr-pg' : 'lr lr-pg'} data-chapters={JSON.stringify(CH)}>
      <Hud chapters={CH} />
      <Menu />
      <Ouverture
        ch={0}
        crumb={[{ t: 'Réalisations', to: '/realisations' }, { t: r.name }]}
        a={r.name}
        b={r.serif}
        lead={r.lead}
        img={r.pixel}
        alt={r.capt}
        capt={r.capt.replace(/\.?$/, '.')}
      />
      <Allume ch={1} k="Le brief, en deux phrases" pts={r.facts.map(([t, d]) => ({ t, d }))}>
        {r.brief}
      </Allume>
      <Cas
        ch={2}
        k="Ce qu’on a fait"
        name={first.a}
        quote={first.b}
        tag={p.tag}
        desc={first.lead}
        url={r.url}
        to=""
        href={r.href}
        shots={[
          { src: shot, c: p.desc },
          ...first.tiles.filter((t) => t.src).map((t) => ({ src: t.src, c: t.d ? `${t.t} : ${t.d}` : t.t })),
        ]}
        does={r.does}
      />
      {rest.map((s, i) => (
        <Galerie
          ch={3 + i}
          key={s.a}
          a={s.a}
          b={s.b}
          lead={s.lead}
          url={s.url}
          tiles={s.tiles}
          phones={s.phones}
        />
      ))}
      <Toutes ch={n} fan={fan} k="Les autres projets" />
      <Fin ch={n + 1} mobile={mobile} title={r.cta.t} serif={r.cta.serif} />
      <Pied mobile={mobile} />
    </div>
  )
}

export const realisation = (view: string, mobile: boolean) =>
  function RealisationPage() {
    return <Page view={view} mobile={mobile} />
  }
