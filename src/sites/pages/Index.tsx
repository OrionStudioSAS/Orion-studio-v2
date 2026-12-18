import { Link } from '../../v2/Link'
import { PROJECTS } from '../../components/services/servicesData'
import { CUR } from '../../site'
import { Avis, Fin } from '../../v2/shell'
import type { Project } from '../../v2/shell'
import { Tete } from '../../v2/Pages'
import { sat } from '..'
import { Autres, Cartes, Frame, articles, chap } from './common'

/** Les pages index d'un studio : réalisations, pour qui, ressources. */

function Realisations({ mobile }: { mobile: boolean }) {
  const s = sat()
  const T = s.tone
  const avis = s.avis.length > 0
  const CH = [
    chap('hd', 'Réalisations', T.night),
    chap('rz', 'Les projets', T.light),
    ...(avis ? [chap('avis', 'Ils en parlent', T.avis)] : []),
    chap('autres', 'Nos autres studios', T.autres),
    chap('fin', 'À vous', T.fin),
  ]
  const at = (k: string) => CH.findIndex((c) => c.id === k)
  return (
    <Frame CH={CH} mobile={mobile}>
      <Tete ch={0} k={`${CUR.name} · réalisations`} a={s.realisations.a} b={s.realisations.b} lead={s.realisations.lead} />
      <section className="lr-ch lr-idx" data-ch={at('rz')}>
        <div className="lr-cards lr-cards-2">
          {s.projets.map((k) => {
            const p = PROJECTS[k] as Project
            return (
              <Link to={p.to} className="lr-card lr-card-p" key={k}>
                <span className="lr-card-m">
                  <img className="lr-card-s" src={p.real} alt="" loading="lazy" />
                </span>
                <span className="lr-card-k">{p.tag}</span>
                <b>{p.name}</b>
                <p>{p.desc}</p>
              </Link>
            )
          })}
        </div>
        <p className="sat-idx-n">
          Toutes les réalisations d’Orion Studio, sites et boutiques compris, sont sur{' '}
          <a href="https://orion-studio.io/realisations">orion-studio.io</a>.
        </p>
      </section>
      {avis && <Avis ch={at('avis')} only={s.avis} />}
      <Autres ch={at('autres')} />
      <Fin ch={at('fin')} mobile={mobile} title={s.home.fin.t} serif={s.home.fin.serif} p={s.home.fin.p} />
    </Frame>
  )
}

function PourQui({ mobile }: { mobile: boolean }) {
  const s = sat()
  const T = s.tone
  const CH = [
    chap('hd', 'Pour qui ?', T.night),
    chap('pq', 'Les profils', T.light),
    chap('autres', 'Nos autres studios', T.autres),
    chap('fin', 'À vous', T.fin),
  ]
  return (
    <Frame CH={CH} mobile={mobile}>
      <Tete ch={0} k={`${CUR.name} · pour qui ?`} a={s.pourQui.a} b={s.pourQui.b} lead={s.pourQui.lead} />
      <Cartes
        ch={1}
        k="Par profil"
        a="Trouvez"
        b="ce qui vous ressemble."
        items={s.audiences.map((a) => ({ t: a.t, d: a.d, to: `/pour-qui/${a.id}` }))}
      />
      <Autres ch={2} />
      <Fin ch={3} mobile={mobile} title={s.home.fin.t} serif={s.home.fin.serif} p={s.home.fin.p} />
    </Frame>
  )
}

function Ressources({ mobile }: { mobile: boolean }) {
  const s = sat()
  const T = s.tone
  const CH = [
    chap('hd', 'Ressources', T.night),
    chap('r', 'Les articles', T.light),
    chap('autres', 'Nos autres studios', T.autres),
    chap('fin', 'À vous', T.fin),
  ]
  return (
    <Frame CH={CH} mobile={mobile}>
      <Tete ch={0} k={`${CUR.name} · ressources`} a={s.blog.a} b={s.blog.b} lead={s.blog.lead} />
      <section className="lr-ch lr-idx" data-ch={1}>
        <div className="lr-cards">
          {articles(s.articles).map((c) => (
            <Link to={c.to} className="lr-card" key={c.to}>
              <img src={c.img} alt="" loading="lazy" />
              <span className="lr-card-k">{c.k}</span>
              <b>{c.t}</b>
            </Link>
          ))}
        </div>
        <p className="sat-idx-n">
          Sites, e-commerce, référencement : les autres guides d’Orion Studio sont sur{' '}
          <a href="https://orion-studio.io/ressources">orion-studio.io</a>.
        </p>
      </section>
      <Autres ch={2} />
      <Fin ch={3} mobile={mobile} title={s.home.fin.t} serif={s.home.fin.serif} p={s.home.fin.p} />
    </Frame>
  )
}

const wrap = (P: (p: { mobile: boolean }) => React.JSX.Element) => (mobile: boolean) =>
  function SatIndex() {
    return <P mobile={mobile} />
  }
export const realisations = wrap(Realisations)
export const pourQui = wrap(PourQui)
export const ressources = wrap(Ressources)
