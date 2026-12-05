import { Link } from 'react-router-dom'
import { PROJECTS } from '../components/services/servicesData'
import type { Chapter } from './shell'
import { Arrow, Fin, Hud, Menu, Pied, Toutes } from './shell'
import { Allume, Ouverture, Pile, Questions } from './blocks'
import { Briques } from './Briques'
import { VILLES } from './siteMap'
import { VILLES_DATA } from './data/villes'

/**
 * Les pages locales : la ville s'ouvre en pixels, on dit ce qu'on y fait et pour qui,
 * les briques défilent, puis la carte des communes voisines et les réalisations.
 */

const FAN = [PROJECTS.dathy, PROJECTS.chateau, PROJECTS.housses, PROJECTS.moulin, PROJECTS.entrepreneurs]

/** Autour de la ville : la carte, les communes voisines et les autres pages locales. */
function Autour({ ch, slug }: { ch: number; slug: string }) {
  const v = VILLES_DATA[slug]
  return (
    <section className="lr-ch lr-au" data-ch={ch}>
      <div className="lr-au-in">
        <div className="lr-au-t">
          <span className="lr-k">Près de chez vous</span>
          <h2 className="lr-h2">
            {v.au.a}
            <span className="serif">{v.au.b}</span>
          </h2>
          <ul className="lr-au-l lr-rv">
            {v.au.towns.map(([t, d]) => (
              <li key={t}>
                <b>{t}</b>
                <span>{d}</span>
              </li>
            ))}
          </ul>
          <p>{v.au.note}</p>
          <div className="lr-au-o">
            {VILLES.filter((x) => !x.to.endsWith(`/${slug}`)).map((x) => (
              <Link to={x.to} className="lr-link" key={x.to}>
                {x.t} <Arrow />
              </Link>
            ))}
          </div>
        </div>
        <img className="lr-au-map" src={v.au.map} alt={v.au.mapalt} loading="lazy" />
      </div>
    </section>
  )
}

function Page({ slug, mobile }: { slug: string; mobile: boolean }) {
  const v = VILLES_DATA[slug]
  const CH: Chapter[] = [
    { id: 'ov', name: v.name, time: '', bg: '#08102a', fg: '#f4f4f1' },
    { id: 'al', name: 'Création et refonte', time: '', bg: '#f1ede4', fg: '#0e0e0c' },
    { id: 'pile', name: 'Pour qui', time: '', bg: '#fbf3e6', fg: '#0e0e0c' },
    { id: 'hz', name: 'Ce qu’on livre', time: '', bg: '#0f1d3a', fg: '#f4f4f1' },
    { id: 'ts', name: 'Le tissu local', time: '', bg: '#f1ede4', fg: '#0e0e0c' },
    { id: 'au', name: `Autour de ${v.name}`, time: '', bg: '#fbf3e6', fg: '#0e0e0c' },
    { id: 'tt', name: 'Réalisations', time: '', bg: '#f2c230', fg: '#0e0e0c' },
    { id: 'faq', name: 'Questions', time: '', bg: '#f1ede4', fg: '#0e0e0c' },
    { id: 'fin', name: 'À vous', time: '', bg: '#08102a', fg: '#f4f4f1' },
  ]
  return (
    <div className={mobile ? 'lr lr-m lr-pg' : 'lr lr-pg'} data-chapters={JSON.stringify(CH)}>
      <Hud chapters={CH} />
      <Menu />
      <Ouverture
        ch={0}
        crumb={[{ t: 'Près de chez vous' }, { t: v.name }]}
        a={v.a}
        b={v.b}
        lead={v.lead}
        img={v.img}
        alt={v.alt}
        capt={v.capt.replace(/\.?$/, '.')}
      />
      <Allume ch={1} k={`${v.cr.a} ${v.cr.b}`} pts={v.cr.pts}>
        {v.cr.lead}
      </Allume>
      <Pile ch={2} k="Pour qui" title={v.pq.a} serif={v.pq.b} intro={v.pq.lead} items={v.pq.items} />
      <Briques ch={3} cells={v.lv.cells} title={v.lv.a} serif={v.lv.b} p={v.lv.lead} />
      <Allume ch={4} k={`${v.ts.a} ${v.ts.b}`} pts={v.ts.pts}>
        {v.ts.lead}
      </Allume>
      <Autour ch={5} slug={slug} />
      <Toutes ch={6} fan={FAN} />
      <Questions ch={7} items={v.faq} />
      <Fin ch={8} mobile={mobile} title={v.cta.t} serif={v.cta.serif} />
      <Pied mobile={mobile} />
    </div>
  )
}

export const ville = (slug: string, mobile: boolean) =>
  function VillePage() {
    return <Page slug={slug} mobile={mobile} />
  }
