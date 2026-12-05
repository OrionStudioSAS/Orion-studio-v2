import { PROJECTS, SERVICES } from '../../components/services/servicesData'
import type { Chapter, Work } from '../LaboRecit/shell'
import { Etapes, Fin, Hud, Menu, Pied, Projets, css, pad } from '../LaboRecit/shell'
import { Allume, Browser, Ouverture, Pile, Questions } from './blocks'

/**
 * Labo · le site vitrine raconté comme une journée d'atelier : on ouvre les portes à 8 h,
 * on voit le site se monter bloc par bloc, le soleil se couche sur les étapes, et la nuit revient.
 */

const S = SERVICES['site-vitrine']
// les étapes du site vitrine, sans la « version de test » : on dit simplement où en est le projet
const STEPS = S.steps.map(([t, d]): [string, string] =>
  t === 'On le construit' ? [t, 'On le développe, et vous savez toujours où en est votre projet.'] : [t, d],
)

const CHAPTERS: Chapter[] = [
  { id: 'ov', name: 'L’atelier ouvre', time: '08:00', bg: '#1c130b', fg: '#f4ede2' },
  { id: 'al', name: 'Un site vitrine ?', time: '09:30', bg: '#f1ede4', fg: '#0e0e0c' },
  { id: 'bd', name: 'Ce qu’il y a dedans', time: '11:00', bg: '#ff4d1a', fg: '#0e0e0c' },
  { id: 'etapes', name: 'Quatre étapes', time: '17:30', bg: '#fbf3e6', fg: '#0e0e0c' },
  { id: 'pile', name: 'Et après ?', time: '20:10', bg: '#0f1d3a', fg: '#f4f4f1' },
  { id: 'projets', name: 'Réalisations', time: '21:00', bg: '#f2c230', fg: '#0e0e0c' },
  { id: 'faq', name: 'Questions', time: '22:00', bg: '#f1ede4', fg: '#0e0e0c' },
  { id: 'fin', name: 'À vous', time: '22:40', bg: '#08102a', fg: '#f4f4f1' },
]

const WORK: Work[] = [
  { p: PROJECTS.housses, bg: '#f2c230', fg: '#0e0e0c', acc: '#0e0e0c' },
  { p: PROJECTS.dathy, bg: '#1d2b24', fg: '#f1ede4', acc: '#d8c49a' },
]
const FAN = [PROJECTS.chateau, PROJECTS.moulin, PROJECTS.entrepreneurs, PROJECTS.swing]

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
                <em>{pad(i + 1)}</em>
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
        crumb={[{ t: 'Expertises', to: '/expertises/site-internet' }, { t: 'Site vitrine' }]}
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
      <Etapes
        ch={3}
        mobile={mobile}
        steps={STEPS}
        k="Quatre étapes · de 4 à 8 semaines"
        title="Du premier échange"
        serif="à la mise en ligne."
        sky="dusk"
      />
      <Pile
        ch={4}
        k="Et après ?"
        title="Votre site,"
        serif="toujours entre de bonnes mains."
        items={[
          ...S.after.map((p) => ({ t: p.t, d: p.d })),
          {
            t: 'SEO et GEO complets, inclus dans le devis',
            d: 'Technique, contenus et suivi des positions pour Google, réponses claires et données structurées pour les IA comme ChatGPT.',
            to: '/expertises/seo',
            l: 'Le SEO',
          },
          {
            t: 'Votre projet reste à vous',
            d: 'Le nom de domaine, les contenus et les accès sont à votre nom, et le projet est facile à reprendre si besoin.',
          },
        ]}
      />
      <Projets ch={5} work={WORK} fan={FAN} k="Des sites vitrines qu’on a faits" />
      <Questions ch={6} items={S.faq} />
      <Fin ch={7} mobile={mobile} title="Et votre vitrine," serif="elle dit quoi de vous ?" />
      <Pied mobile={mobile} />
    </div>
  )
}
