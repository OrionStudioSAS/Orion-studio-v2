import { PROJECTS } from '../components/services/servicesData'
import type { Chapter } from './shell'
import { Avis, Fin, Hud, Menu, Pied, css } from './shell'
import { Browser, Cas, Ouverture, Pile, Questions } from './blocks'

/**
 * Labo · la page TPE & PME racontée comme une journée de travail : l'atelier ouvre,
 * on voit ce que le site doit apporter, puis les briques qu'on livre défilent de côté.
 */

const CHAPTERS: Chapter[] = [
  { id: 'ov', name: 'L’atelier ouvre', time: '08:00', bg: '#08102a', fg: '#f4f4f1' },
  { id: 'pile', name: 'Ce qu’il doit apporter', time: '09:00', bg: '#f1ede4', fg: '#0e0e0c' },
  { id: 'hz', name: 'Ce qu’on livre', time: '10:30', bg: '#0f1d3a', fg: '#f4f4f1' },
  { id: 'cas', name: 'Housses Taxi', time: '14:00', bg: '#f2c230', fg: '#0e0e0c' },
  { id: 'avis', name: 'Ils en parlent', time: '17:00', bg: '#fbf3e6', fg: '#0e0e0c' },
  { id: 'faq', name: 'Questions', time: '19:30', bg: '#f1ede4', fg: '#0e0e0c' },
  { id: 'fin', name: 'À vous', time: '22:40', bg: '#08102a', fg: '#f4f4f1' },
]

const FAQ = [
  {
    q: 'Combien coûte un site pour une TPE ou une PME ?',
    a: 'Le prix dépend du nombre de pages et des fonctionnalités (devis en ligne, prise de rendez-vous, espace client). On vous remet un devis ferme après un premier échange, sans engagement.',
  },
  {
    q: 'Pourrai-je modifier mon site moi-même ?',
    a: 'Oui. On vous livre un back-office adapté et on vous forme à son utilisation. Textes, images, pages et actualités se modifient sans connaissances techniques.',
  },
  {
    q: 'Le SEO est-il inclus dans la création de site ?',
    a: 'Oui. Un SEO complet (technique, contenus, suivi des positions) et un GEO complet (réponses claires, données structurées, suivi dans les IA) sont inclus dans le devis de chacun de nos clients.',
  },
  {
    q: 'Combien de temps pour être en ligne ?',
    a: 'Un site vitrine prend en moyenne 4 à 8 semaines, selon sa complexité et le rythme des échanges. Des fonctionnalités sur mesure demandent davantage : le planning est fixé dans le devis.',
  },
  {
    q: 'Proposez-vous un suivi après la mise en ligne ?',
    a: 'On reste disponibles pour les corrections et les questions. Vous pouvez ensuite choisir un suivi régulier (évolutions, SEO, maintenance) ou nous solliciter ponctuellement.',
  },
]

/** Les six briques : chacune avec un petit écran d'exemple. */
function Briques({ ch }: { ch: number }) {
  const B = [
    {
      t: 'Site vitrine sur mesure',
      d: 'Vos services, vos réalisations et vos avis, présentés clairement.',
      ui: (
        <Browser url="votre-entreprise.fr" className="lr-ui-site">
          <b>
            Votre métier,
            <span className="serif"> dit simplement.</span>
          </b>
          <span className="lr-ui-row">
            <i />
            <i />
            <i />
          </span>
          <span className="lr-ui-btn">Demander un devis</span>
        </Browser>
      ),
    },
    {
      t: 'Formulaire de devis',
      d: 'Les bonnes questions posées dès la première demande.',
      ui: (
        <div className="lr-ui lr-ui-form">
          <b>Demande de devis</b>
          {[
            ['Type de travaux', 'Fenêtres'],
            ['Ville', 'Nantes'],
            ['Délai souhaité', 'Printemps'],
            ['Budget', 'À préciser'],
          ].map(([k, v]) => (
            <span key={k}>
              <em>{k}</em>
              {v}
            </span>
          ))}
          <span className="lr-ui-btn">Envoyer ma demande</span>
        </div>
      ),
    },
    {
      t: 'Fiche Google & avis',
      d: 'Votre fiche optimisée et vos avis mis en avant sur le site.',
      ui: (
        <div className="lr-ui lr-ui-gmb">
          <span className="lr-ui-map" />
          <b>Votre entreprise</b>
          <em>Artisan · Nantes · Ouvert jusqu’à 18 h</em>
          <span className="lr-ui-st">★★★★★</span>
          <span className="lr-ui-acts">
            <i>Itinéraire</i>
            <i>Appeler</i>
            <i>Site web</i>
          </span>
        </div>
      ),
    },
    {
      t: 'SEO local',
      d: 'Être trouvé sur « votre métier + votre ville ».',
      ui: (
        <div className="lr-ui lr-ui-serp">
          <span className="lr-ui-q">plombier nantes</span>
          <span className="lr-ui-res">
            <em>votre-entreprise.fr</em>
            <b>Plombier à Nantes — Dépannage et installation</b>
            <span>Intervention rapide, devis gratuit, avis clients vérifiés.</span>
          </span>
          <span className="lr-ui-res lr-ui-dim">
            <i />
            <i />
          </span>
        </div>
      ),
    },
    {
      t: 'Automatisations simples',
      d: 'Chaque demande dans votre boîte mail et votre agenda, sans ressaisie.',
      ui: (
        <div className="lr-ui lr-ui-flow">
          {[
            ['Formulaire de devis', 'Nouvelle demande'],
            ['E-mail + agenda', 'Rappel créé'],
            ['Relance J+3', 'Automatique'],
          ].map(([a, b]) => (
            <span key={a}>
              <b>{a}</b>
              <em>{b}</em>
            </span>
          ))}
        </div>
      ),
    },
    {
      t: 'Suivi après lancement',
      d: 'Un interlocuteur qui répond, et des évolutions quand vous en avez besoin.',
      ui: (
        <div className="lr-ui lr-ui-chat">
          <span className="me">
            <em>Vous</em>Pouvez-vous ajouter notre nouveau chantier ?
          </span>
          <span>
            <em>Théo</em>C’est en ligne, avec les photos.
          </span>
        </div>
      ),
    },
  ]
  return (
    <section className="lr-ch lr-hz" data-ch={ch} style={css({ '--n': B.length })}>
      <div className="lr-st">
        <div className="lr-hz-t">
          <span className="lr-k">Ce qu’on livre, concrètement</span>
          <h2 className="lr-h2">
            Les briques
            <span className="serif">dont vous avez besoin.</span>
          </h2>
          <p>
            Chaque projet assemble les briques dont vous avez besoin, pas une de plus. Les écrans ci-dessous
            sont des exemples.
          </p>
        </div>
        <div className="lr-hz-track">
          {B.map((b) => (
            <article className="lr-hz-c" key={b.t}>
              <div className="lr-hz-ui">{b.ui}</div>
              <b>{b.t}</b>
              <p>{b.d}</p>
            </article>
          ))}
        </div>
        <div className="lr-hz-bar" aria-hidden="true">
          <i />
        </div>
      </div>
    </section>
  )
}

export function TpePme({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className={mobile ? 'lr lr-m lr-pg' : 'lr lr-pg'} data-chapters={JSON.stringify(CHAPTERS)}>
      <Hud chapters={CHAPTERS} />
      <Menu />
      <Ouverture
        ch={0}
        crumb={[{ t: 'Pour qui ?', to: '/pour-qui' }, { t: 'TPE & PME' }]}
        a="Site internet pour TPE et PME"
        b="qui fait venir des demandes."
        lead="Artisans, cabinets, commerces, entreprises de services : un site professionnel, rapide et bien référencé, que vous mettez à jour vous-même, sans y passer vos soirées."
        img="/images/39a74e2967868d.png"
        alt="Un atelier ouvert sur une rue de village, au matin, en pixel art"
        capt="L’atelier ouvre ses portes, 8 h."
        sub="Les demandes, elles, arrivent à toute heure."
      />
      <Pile
        ch={1}
        k="Ce que votre site doit vous apporter"
        title="Trois choses,"
        serif="avant tout le reste."
        items={[
          {
            t: 'Plus de demandes qualifiées',
            d: 'Un formulaire de devis qui pose les bonnes questions avant même le premier appel.',
          },
          {
            t: 'Une image professionnelle',
            d: 'Un site qui inspire confiance face à vos concurrents, sur ordinateur comme sur téléphone.',
          },
          {
            t: 'Du temps gagné',
            d: 'Des demandes triées, des relances automatiques et un site que vous modifiez seul.',
          },
        ]}
      />
      <Briques ch={2} />
      <Cas
        ch={3}
        name="Housses Taxi."
        quote="Montrer le savoir-faire de l’atelier, et faire venir les rendez-vous."
        tag="Fabricant · Site vitrine · Val-d’Oise"
        desc="Un atelier de Pierrelaye, dans le Val-d’Oise, qui fabrique des housses de sièges sur mesure pour les taxis, les VTC, les utilitaires et les vans, posées sur place par ses installateurs."
        url="houssestaxi.com"
        to={PROJECTS.housses.to}
        href="https://www.houssestaxi.com/"
        shots={[
          { src: '/images/17eafb1d2deb75.jpg', c: 'Les housses présentées par véhicule' },
          {
            src: '/images/1a94289d7d9cd0.jpg',
            c: 'Comment ça marche : rendez-vous, pose dans les locaux, départ avec un véhicule comme neuf.',
          },
          {
            src: '/images/0750102270d8d9.jpg',
            c: 'Les questions des chauffeurs, regroupées dans une FAQ claire.',
          },
        ]}
        does={[
          'Présentation des housses par véhicule : taxi, VTC, utilitaire, van',
          'Le parcours client en trois étapes, du rendez-vous à la pose',
          'Prise de rendez-vous et coordonnées de l’atelier sur chaque page',
          'Pages « Notre histoire », « Nos marchés » et FAQ',
          'Version mobile soignée, pour les chauffeurs',
        ]}
        results="Les chiffres seront publiés avec l’accord du client."
      />
      <Avis ch={4} />
      <Questions ch={5} items={FAQ} />
      <Fin
        ch={6}
        mobile={mobile}
        k="Votre site devrait vous apporter des clients."
        title="Vérifions"
        serif="s’il le fait."
      />
      <Pied mobile={mobile} />
    </div>
  )
}

export const page = (mobile: boolean) =>
  function Page() {
    return <TpePme mobile={mobile} />
  }
