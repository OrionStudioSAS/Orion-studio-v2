import { CUR } from '../../site'
import { Fin, Toutes } from '../../v2/shell'
import { Allume, Pile } from '../../v2/blocks'
import { Tete } from '../../v2/Pages'
import { sat } from '..'
import { Autres, Cartes, Frame, chap, projets } from './common'

/** Une page « pour qui » : ce que ce profil cherche, ce qu'on fait pour lui, et les autres profils. */
function Audience({ id, mobile }: { id: string; mobile: boolean }) {
  const s = sat()
  const a = s.audiences.find((x) => x.id === id)!
  const T = s.tone
  const svcs = s.services.filter((v) => a.svcs.includes(v.id))
  const others = s.audiences.filter((x) => x.id !== id)
  const CH = [
    chap('hd', a.t, T.night),
    chap('al', 'Ce que vous cherchez', T.qui),
    chap('svc', 'Ce qu’on fait pour vous', T.svc),
    chap('tt', 'Réalisations', T.light2),
    chap('pq', 'Les autres profils', T.light),
    chap('autres', 'Nos autres studios', T.autres),
    chap('fin', 'À vous', T.fin),
  ]
  return (
    <Frame CH={CH} mobile={mobile}>
      <Tete ch={0} k={`${CUR.name} · pour qui ?`} a={a.a} b={a.b} lead={a.lead}>
        <div className="lr-ov-b">
          <a className="lr-btn" data-go="cta">
            Démarrer un projet
          </a>
        </div>
      </Tete>
      <Allume ch={1} k="Ce que vous cherchez" pts={a.needs}>
        {a.d}
      </Allume>
      <Pile
        ch={2}
        k="Ce qu’on fait pour vous"
        title="Nos métiers"
        serif="à votre service."
        items={svcs.map((v) => ({ t: v.t, d: v.d, to: `/expertises/${v.id}`, l: 'Voir le métier' }))}
      />
      <Toutes ch={3} fan={projets()} k="Réalisations" p={s.home.projP} />
      <Cartes
        ch={4}
        k="Pour qui ?"
        a="Les autres"
        b="profils."
        items={others.map((x) => ({ t: x.t, d: x.d, to: `/pour-qui/${x.id}` }))}
      />
      <Autres ch={5} />
      <Fin ch={6} mobile={mobile} title={a.cta.t} serif={a.cta.serif} />
    </Frame>
  )
}

export const page = (id: string, mobile: boolean) =>
  function SatAudience() {
    return <Audience id={id} mobile={mobile} />
  }
