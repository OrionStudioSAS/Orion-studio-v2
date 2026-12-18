import { PROJECTS, SERVICES } from '../components/services/servicesData'
import type { Chapter } from './shell'
import { Fin, Hud, Menu, Pied, Toutes, css } from './shell'
import { Allume, Browser, Ouverture, Questions } from './blocks'

/**
 * Labo · le site vitrine, en version courte : l'atelier sort de sa fenêtre, on voit le site
 * se monter bloc par bloc, puis toutes nos réalisations arrivent en éventail.
 */

const S = SERVICES['site-vitrine']

const CHAPTERS: Chapter[] = [
  { id: 'ov', name: 'L’atelier ouvre', time: '08:00', bg: '#08102a', fg: '#f4f4f1' },
  { id: 'al', name: 'Un site vitrine ?', time: '09:30', bg: '#f1ede4', fg: '#0e0e0c' },
  { id: 'bd', name: 'Ce qu’il y a dedans', time: '11:00', bg: '#ff4d1a', fg: '#0e0e0c' },
  { id: 'tt', name: 'Réalisations', time: '21:00', bg: '#08102a', fg: '#f4f4f1' },
  { id: 'faq', name: 'Questions', time: '22:00', bg: '#f1ede4', fg: '#0e0e0c' },
  { id: 'fin', name: 'À vous', time: '22:40', bg: '#08102a', fg: '#f4f4f1' },
]

// l'éventail des réalisations
const FAN = [PROJECTS.housses, PROJECTS.chateau, PROJECTS.dathy, PROJECTS.moulin, PROJECTS.entrepreneurs]

// ce qu'on trouve dans un site vitrine : chaque bloc arrive dans la page pendant qu'on lit sa ligne
const BLOCS = [
  { t: 'Qui vous êtes', d: 'Votre métier en une phrase, et un bouton pour vous contacter, dès l’arrivée.' },
  { t: 'Vos services', d: 'Ce que vous proposez, présenté clairement.' },
  { t: 'Vos réalisations', d: 'Vos chantiers et vos projets en photos : ce qui rassure le plus.' },
  { t: 'Vos avis', d: 'Ce que vos clients disent de vous, mis en avant sur le site.' },
  { t: 'Le formulaire', d: 'Un formulaire qui pose les bonnes questions, avant même le premier appel.' },
  { t: 'Google et les IA', d: 'Votre site est référencé sur Google et par les IA comme ChatGPT.' },
]

/** Le site vitrine se monte sous vos yeux : un bloc par ligne lue. */
function Montage({ ch }: { ch: number }) {
  return (
    <section className="lr-ch lr-bd" data-ch={ch} style={css({ '--n': BLOCS.length })}>
      <div className="lr-st">
        <div className="lr-bd-t">
          <span className="lr-k">Ce qu’il y a dedans</span>
          <h2 className="lr-h2">
            Six blocs,
            <span className="serif">l’essentiel d’une vitrine.</span>
          </h2>
          <ol className="lr-bd-l">
            {BLOCS.map((b, i) => (
              <li className={i === 0 ? 'on' : undefined} key={b.t}>
                <div>
                  <b>{b.t}</b>
                  <p>{b.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <Browser url="votre-entreprise.fr" className="lr-bd-bw">
          <div className="lr-bd-page">
            <div className="lr-bd-b lr-bd-hero">
              <span className="lr-bd-nav">
                <b>Votre entreprise</b>
                <i />
                <i />
                <i />
              </span>
              <strong>
                Votre métier,
                <span className="serif"> dit simplement.</span>
              </strong>
              <span className="lr-bd-btn">Demander un devis</span>
            </div>
            <div className="lr-bd-b lr-bd-svc">
              {['Fenêtres', 'Portes', 'Escaliers'].map((s) => (
                <span key={s}>
                  <b>{s}</b>
                  <i />
                  <i />
                </span>
              ))}
            </div>
            <div className="lr-bd-b lr-bd-real">
              {['20% 60%', '55% 40%', '85% 70%'].map((o) => (
                <img src="/images/0c766d5f03172d.png" alt="" style={{ objectPosition: o }} key={o} />
              ))}
            </div>
            <div className="lr-bd-b lr-bd-avis">
              <span className="lr-bd-score">
                <b>★★★★★</b> Avis Google
              </span>
              {[0, 1].map((k) => (
                <span className="lr-bd-av" key={k}>
                  <b>★★★★★</b>
                  <i />
                  <i />
                </span>
              ))}
            </div>
            <div className="lr-bd-b lr-bd-form">
              <b>Demande de devis</b>
              {[
                ['Type de travaux', 'Fenêtres'],
                ['Ville', 'Nantes'],
                ['Délai souhaité', 'Printemps'],
              ].map(([k, v]) => (
                <span key={k}>
                  <em>{k}</em>
                  {v}
                </span>
              ))}
              <span className="lr-bd-btn">Envoyer ma demande</span>
            </div>
            <div className="lr-bd-b lr-bd-seo">
              <span className="lr-bd-q">menuisier nantes</span>
              <span className="lr-bd-r">
                <em>votre-entreprise.fr</em>
                <b>Menuisier à Nantes — Fenêtres, portes et escaliers</b>
                <i />
              </span>
              <span className="lr-bd-ia">✦ Référencé par les IA</span>
            </div>
          </div>
        </Browser>
      </div>
    </section>
  )
}

export function Vitrine({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className={mobile ? 'lr lr-m lr-pg' : 'lr lr-pg'} data-chapters={JSON.stringify(CHAPTERS)}>
      <Hud chapters={CHAPTERS} />
      <Menu />
      <Ouverture
        ch={0}
        crumb={[
          { t: 'Services', to: '/expertises/site-internet' },
          { t: 'Orion Web', to: '/expertises/site-internet' },
          { t: 'Site vitrine' },
        ]}
        a="Site vitrine"
        b="qui présente bien et fait venir des demandes."
        lead="Artisans, cabinets, commerces, indépendants : vos services, vos réalisations et vos avis présentés clairement, un formulaire qui pose les bonnes questions, et un site que vous mettez à jour vous-même."
        img="/images/0c766d5f03172d.png"
        alt="Un atelier de menuiserie ouvert sur une rue de village, au matin, en pixel art"
        capt="L’atelier ouvre ses portes, 8 h."
        sub="Votre site, lui, ne ferme jamais."
      />
      <Allume ch={1} k="Un site vitrine, c’est quoi ?" pts={S.what.points.map((p) => ({ t: p.t, d: p.d }))}>
        {S.what.lead}
      </Allume>
      <Montage ch={2} />
      <Toutes ch={3} fan={FAN} />
      <Questions ch={4} items={S.faq} />
      <Fin ch={5} mobile={mobile} title="Et votre vitrine," serif="elle dit quoi de vous ?" />
      <Pied mobile={mobile} />
    </div>
  )
}

export const page = (mobile: boolean) =>
  function Page() {
    return <Vitrine mobile={mobile} />
  }
