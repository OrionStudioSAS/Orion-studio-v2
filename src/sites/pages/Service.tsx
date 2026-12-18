import { Avis, Fin, Toutes } from '../../v2/shell'
import { Allume, Ouverture, Pile, Questions } from '../../v2/blocks'
import { CUR } from '../../site'
import { sat } from '..'
import { Autres, Cartes, Frame, chap, projets } from './common'

/** Une expertise d'un studio : la scène, l'idée qui s'allume, ce qu'on construit, les projets, les questions. */
function Service({ id, mobile }: { id: string; mobile: boolean }) {
  const s = sat()
  const v = s.services.find((x) => x.id === id)!
  const T = s.tone
  const autres = s.services.filter((x) => x.id !== id)
  const avis = s.avis.length > 0
  const CH = [
    chap('ov', v.t, T.night),
    chap('al', `${v.t} ?`, T.light),
    chap('in', v.inside.k, T.sig),
    chap('tt', 'Réalisations', T.light2),
    ...(avis ? [chap('avis', 'Ils en parlent', T.avis)] : []),
    chap('faq', 'Questions', T.faq),
    chap('more', 'Nos autres métiers', T.light),
    chap('autres', 'Nos autres studios', T.autres),
    chap('fin', 'À vous', T.fin),
  ]
  const at = (k: string) => CH.findIndex((c) => c.id === k)
  return (
    <Frame CH={CH} mobile={mobile}>
      <Ouverture
        ch={0}
        crumb={[{ t: CUR.name, to: '/' }, { t: v.t }]}
        a={v.a}
        b={v.b}
        lead={v.lead}
        img={v.img}
        alt={v.alt}
        capt={v.capt}
        sub={v.sub}
      />
      <Allume ch={at('al')} k={`${v.t}, c’est quoi ?`} pts={v.pts}>
        {v.what}
      </Allume>
      <Pile ch={at('in')} k={v.inside.k} title={v.inside.title} serif={v.inside.serif} intro={v.inside.intro} items={v.inside.items} />
      <Toutes ch={at('tt')} fan={projets()} k="Réalisations" p={s.home.projP} />
      {avis && <Avis ch={at('avis')} only={s.avis} />}
      <Questions ch={at('faq')} items={v.faq} />
      <Cartes
        ch={at('more')}
        k={`${CUR.name} · nos autres métiers`}
        a="Et aussi"
        b="chez nous."
        items={[
          ...autres.map((x) => ({ t: x.t, d: x.d, to: `/expertises/${x.id}`, k: 'Métier' })),
          ...s.audiences
            .filter((a) => a.svcs.includes(id))
            .map((a) => ({ t: a.t, d: a.d, to: `/pour-qui/${a.id}`, k: 'Pour qui ?' })),
        ]}
      />
      <Autres ch={at('autres')} />
      <Fin ch={at('fin')} mobile={mobile} title={v.cta.t} serif={v.cta.serif} />
    </Frame>
  )
}

export const page = (id: string, mobile: boolean) =>
  function SatService() {
    return <Service id={id} mobile={mobile} />
  }
