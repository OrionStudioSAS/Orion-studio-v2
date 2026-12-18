import { Avis, Etapes, Fin, Toutes } from '../../v2/shell'
import { Allume, Pile, Questions } from '../../v2/blocks'
import { sat } from '..'
import { Autres, Cartes, Frame, articles, chap, projets } from './common'
import { Ouverture, Signature } from './Signatures'

/**
 * L'accueil d'un studio, raconté au défilement comme celui d'Orion Studio : l'ouverture propre au studio,
 * qui on est, ce qu'on fait, le chapitre signature, les réalisations, pour qui, la méthode, les avis,
 * les ressources, les questions, les autres studios, et la nuit qui revient.
 */
function Home({ mobile }: { mobile: boolean }) {
  const s = sat()
  const h = s.home
  const T = s.tone
  const avis = s.avis.length > 0
  const CH = [
    chap('hero', h.heroCh, T.hero),
    chap('qui', 'Qui on est', T.qui),
    chap('svc', 'Ce qu’on fait', T.svc),
    chap('sig', h.sigCh, T.sig),
    chap('proj', 'Réalisations', T.proj),
    chap('pq', 'Pour qui ?', T.pq),
    chap('steps', 'La méthode', T.steps),
    ...(avis ? [chap('avis', 'Ils en parlent', T.avis)] : []),
    chap('blog', 'Ressources', T.blog),
    chap('faq', 'Questions', T.faq),
    chap('autres', 'Nos autres studios', T.autres),
    chap('fin', 'À vous', T.fin),
  ]
  const at = (id: string) => CH.findIndex((c) => c.id === id)
  return (
    <Frame CH={CH} mobile={mobile} home>
      <Ouverture />
      <Allume ch={at('qui')} k={h.quiK} pts={h.quiPts}>
        {h.qui}
      </Allume>
      <Pile
        ch={at('svc')}
        k={h.svcK}
        title={h.svcTitle}
        serif={h.svcSerif}
        intro={h.svcIntro}
        items={s.services.map((v) => ({ t: v.t, d: v.d, to: `/expertises/${v.id}`, l: 'Voir le métier' }))}
      />
      <Signature ch={at('sig')} />
      <Toutes ch={at('proj')} fan={projets()} k="Réalisations" p={h.projP} />
      <Cartes
        ch={at('pq')}
        k="Pour qui ?"
        a={h.pqTitle}
        b={h.pqSerif}
        items={s.audiences.map((a) => ({ t: a.t, d: a.d, to: `/pour-qui/${a.id}` }))}
        more={{ t: 'Pour qui ?', to: '/pour-qui' }}
      />
      <Etapes
        ch={at('steps')}
        mobile={mobile}
        steps={s.steps}
        k={s.stepsK}
        title={s.stepsTitle}
        serif={s.stepsSerif}
      />
      {avis && <Avis ch={at('avis')} only={s.avis} />}
      <Cartes
        ch={at('blog')}
        k="Ressources"
        a={s.blog.a}
        b={s.blog.b}
        items={articles(s.articles)}
        more={{ t: 'Tous les articles', to: '/ressources' }}
      />
      <Questions ch={at('faq')} items={h.faq} />
      <Autres ch={at('autres')} />
      <Fin ch={at('fin')} mobile={mobile} k={h.fin.k} title={h.fin.t} serif={h.fin.serif} p={h.fin.p} />
    </Frame>
  )
}

export const page = (mobile: boolean) =>
  function SatHome() {
    return <Home mobile={mobile} />
  }
