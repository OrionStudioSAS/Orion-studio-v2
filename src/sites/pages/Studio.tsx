import { CUR, SITE_ID } from '../../site'
import { Etapes, Fin } from '../../v2/shell'
import { Allume, Ouverture } from '../../v2/blocks'
import { Coulisses, Equipage, Equipe } from '../../v2/Studio'
import { sat } from '..'
import { Autres, Frame, chap } from './common'

const QUOI = { '3d': 'configurateurs', automation: 'automatisations', software: 'applications', studio: 'sites' }

/** Le studio, vu depuis un studio : la même équipe, le même bureau, et ce qui change pour ce métier. */
function Studio({ mobile }: { mobile: boolean }) {
  const s = sat()
  const T = s.tone
  const CH = [
    chap('ov', 'Le bureau', T.night),
    chap('studio', 'L’équipe', ['#ff4d1a', '#0e0e0c']),
    chap('why', 'Pourquoi nous', T.light),
    chap('mur', 'Les coulisses', T.light2),
    chap('etapes', 'La méthode', T.steps),
    chap('autres', 'Nos autres studios', T.autres),
    chap('fin', 'Passez nous voir', T.fin),
  ]
  return (
    <Frame CH={CH} mobile={mobile}>
      <Ouverture
        ch={0}
        crumb={[{ t: CUR.name, to: '/' }, { t: 'Le studio' }]}
        a={s.studio.a}
        b={s.studio.b}
        lead={s.studio.lead}
        img="/images/bc42c16dc85167.png"
        alt="Le studio Orion en pixel art : bureaux, écrans, étagères, fenêtre sur Paris"
        capt="Le studio, en pixel."
        sub="Paris 8e, la tour Eiffel à la fenêtre."
        scene={{ ratio: 2688 / 1360, pan: 0.22, children: <Equipage mobile={mobile} /> }}
      />
      <Equipe ch={1} quoi={QUOI[SITE_ID]} />
      <Allume ch={2} k="Pourquoi nous" pts={s.studio.why}>
        {s.studio.lead}
      </Allume>
      <Coulisses ch={3} mobile={mobile} />
      <Etapes ch={4} mobile={mobile} steps={s.steps} k={s.stepsK} title={s.stepsTitle} serif={s.stepsSerif} />
      <Autres ch={5} />
      <Fin
        ch={6}
        mobile={mobile}
        k="Passez nous voir · Doggy garde la porte"
        title={s.studio.fin.t}
        serif={s.studio.fin.serif}
        p={s.studio.fin.p}
      />
    </Frame>
  )
}

export const page = (mobile: boolean) =>
  function SatStudio() {
    return <Studio mobile={mobile} />
  }
