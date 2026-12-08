import { SECTORS } from '../components/sectors/sectors'
import type { Chapter } from './shell'
import { Avis, Fin, Hud, Menu, Pied } from './shell'
import { Cas, Ouverture, Pile, Questions } from './blocks'
import { Briques } from './Briques'
import type { Profil as P } from './data/profils'
import { PROFILS } from './data/profils'

/**
 * Les pages « Pour qui ? » (secteurs et profils) : la scène s'ouvre, trois choses à retenir
 * s'empilent, les briques défilent de côté, puis le cas client, les avis, les questions.
 */

// les secteurs construits à partir des données partagées
for (const s of SECTORS) {
  PROFILS[s.slug] ??= {
    crumb: `Pour qui ? / ${s.name}`,
    a: s.title,
    b: s.serif,
    lead: s.lead,
    img: s.img,
    alt: s.imgAlt,
    capt: s.capt,
    ocs: s.ocs,
    cells: s.cells,
    cas: null,
    faq: s.faq,
    cta: s.cta,
  }
}

const NUIT = '#08102a'

function chapters(p: P): Chapter[] {
  const c: Chapter[] = [
    { id: 'ov', name: p.crumb.split(' / ').pop() || '', time: '', bg: NUIT, fg: '#f4f4f1' },
    { id: 'pile', name: 'Ce qu’il doit apporter', time: '', bg: '#f1ede4', fg: '#0e0e0c' },
    { id: 'hz', name: 'Ce qu’on livre', time: '', bg: '#0f1d3a', fg: '#f4f4f1' },
  ]
  if (p.cas)
    c.push({ id: 'cas', name: p.cas.name.replace(/\.$/, ''), time: '', bg: '#f2c230', fg: '#0e0e0c' })
  c.push(
    { id: 'avis', name: 'Ils en parlent', time: '', bg: '#fbf3e6', fg: '#0e0e0c' },
    { id: 'faq', name: 'Questions', time: '', bg: '#f1ede4', fg: '#0e0e0c' },
    { id: 'fin', name: 'À vous', time: '', bg: NUIT, fg: '#f4f4f1' },
  )
  return c
}

function Page({ view, mobile }: { view: string; mobile: boolean }) {
  const p = PROFILS[view]
  const CH = chapters(p)
  const name = p.crumb.split(' / ').pop() || ''
  let n = 3
  return (
    <div className={mobile ? 'lr lr-m lr-pg' : 'lr lr-pg'} data-chapters={JSON.stringify(CH)}>
      <Hud chapters={CH} />
      <Menu />
      <Ouverture
        ch={0}
        crumb={[{ t: 'Pour qui ?', to: '/pour-qui' }, { t: name }]}
        a={p.a}
        b={p.b}
        lead={p.lead}
        img={p.img}
        alt={p.alt}
        capt={p.capt.replace(/\.?$/, '.')}
        sub={p.sub}
      />
      <Pile
        ch={1}
        k="Ce que votre site doit vous apporter"
        title="Trois choses,"
        serif="avant tout le reste."
        items={p.ocs}
      />
      <Briques ch={2} cells={p.cells} />
      {p.cas && <Cas ch={n++} {...p.cas} />}
      <Avis ch={n++} />
      <Questions ch={n++} items={p.faq} />
      <Fin ch={n} mobile={mobile} title={p.cta.t} serif={p.cta.serif} />
      <Pied mobile={mobile} />
    </div>
  )
}

export const profil = (view: string, mobile: boolean) =>
  function ProfilPage() {
    return <Page view={view} mobile={mobile} />
  }
