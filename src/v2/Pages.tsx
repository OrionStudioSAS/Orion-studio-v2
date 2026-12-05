import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CARDS, articlePath } from '../components/articles'
import { SECTORS } from '../components/sectors/sectors'
import { PROJECTS } from '../components/services/servicesData'
import type { Chapter, Project } from './shell'
import { Arrow, Avis, Fin, Hud, Menu, Pied } from './shell'
import { Allume, Galerie, Ouverture, Questions } from './blocks'
import { PROFILS } from './data/profils'
import { FAQ_PAGE, LEGAL } from './data/misc'

/**
 * Les pages index (réalisations, pour qui, ressources, FAQ), Orion Admin, les pages légales
 * et la page introuvable, dans la DA v2.
 */

const NUIT = '#08102a'
const chap = (id: string, name: string, bg: string, fg = '#0e0e0c'): Chapter => ({
  id,
  name,
  time: '',
  bg,
  fg,
})

/** L'en-tête d'une page index : un titre sur deux lignes, et une phrase. */
function Tete({
  ch,
  k,
  a,
  b,
  lead,
  children,
}: {
  ch: number
  k: string
  a: string
  b: string
  lead?: string
  children?: React.ReactNode
}) {
  return (
    <header className="lr-ch lr-hd" data-ch={ch}>
      <span className="lr-k">{k}</span>
      <h1 className="lr-hd-h">
        <span className="lr-l">{a}</span>
        <span className="lr-l serif">{b}</span>
      </h1>
      {lead && <p className="lr-hd-lead">{lead}</p>}
      {children}
    </header>
  )
}

/** Des onglets de filtre : le compte de chaque onglet est affiché à côté. */
function Onglets<K extends string>({
  tabs,
  on,
  set,
}: {
  tabs: { k: K; t: string; n: number }[]
  on: K
  set: (k: K) => void
}) {
  return (
    <nav className="lr-tabs" aria-label="Filtrer">
      {tabs.map((x) => (
        <button
          type="button"
          className={x.k === on ? 'on' : undefined}
          aria-pressed={x.k === on}
          onClick={() => set(x.k)}
          key={x.k}
        >
          {x.t}
          <i>{x.n}</i>
        </button>
      ))}
    </nav>
  )
}

const Shell = ({ CH, mobile, children }: { CH: Chapter[]; mobile: boolean; children: React.ReactNode }) => (
  <div className={mobile ? 'lr lr-m lr-pg' : 'lr lr-pg'} data-chapters={JSON.stringify(CH)}>
    <Hud chapters={CH} />
    <Menu />
    {children}
    <Pied mobile={mobile} />
  </div>
)

/* ---------- Réalisations ---------- */

type RzK = 'all' | 'site' | 'shop' | 'app' | 'da'
const RZ: { k: keyof typeof PROJECTS; cats: RzK[] }[] = [
  { k: 'chateau', cats: ['site', 'app', 'da'] },
  { k: 'standing', cats: ['app'] },
  { k: 'moulin', cats: ['site', 'shop', 'app'] },
  { k: 'dathy', cats: ['site', 'da'] },
  { k: 'ocha', cats: ['shop'] },
  { k: 'swing', cats: ['site', 'app'] },
  { k: 'entrepreneurs', cats: ['site', 'app'] },
  { k: 'housses', cats: ['site'] },
  { k: 'bocaux', cats: ['shop'] },
  { k: 'admin', cats: ['app'] },
  { k: 'osmose', cats: ['shop', 'da'] },
]
const RZ_TABS: { k: RzK; t: string }[] = [
  { k: 'all', t: 'Tous' },
  { k: 'site', t: 'Sites internet' },
  { k: 'shop', t: 'E-commerce' },
  { k: 'app', t: 'Applications & outils' },
  { k: 'da', t: 'Direction artistique & UX' },
]

function RealisationsPage({ mobile }: { mobile: boolean }) {
  const [on, set] = useState<RzK>('all')
  const CH = [
    chap('hd', 'Réalisations', NUIT, '#f4f4f1'),
    chap('rz', 'Les projets', '#f1ede4'),
    chap('avis', 'Ils en parlent', '#fbf3e6'),
    chap('fin', 'À vous', NUIT, '#f4f4f1'),
  ]
  const list = RZ.filter((r) => on === 'all' || r.cats.includes(on))
  return (
    <Shell CH={CH} mobile={mobile}>
      <Tete
        ch={0}
        k="Réalisations"
        a="Réalisations conçues"
        b="et codées par le studio."
        lead="Sites sur-mesure, boutiques et outils métiers, conçus et développés de bout en bout par le studio."
      />
      <section className="lr-ch lr-idx" data-ch={1}>
        <Onglets
          tabs={RZ_TABS.map((x) => ({
            ...x,
            n: RZ.filter((r) => x.k === 'all' || r.cats.includes(x.k)).length,
          }))}
          on={on}
          set={set}
        />
        <div className="lr-cards lr-cards-2" key={on}>
          {list.map(({ k }) => {
            const p = PROJECTS[k] as Project
            return (
              <Link to={p.to} className="lr-card lr-card-p" key={k}>
                <span className="lr-card-m">
                  <img src={p.pixel} alt="" loading="lazy" />
                  <img className="lr-card-s" src={p.real} alt="" loading="lazy" />
                </span>
                <span className="lr-card-k">{p.tag}</span>
                <b>{p.name}</b>
                <p>{p.desc}</p>
              </Link>
            )
          })}
        </div>
      </section>
      <Avis ch={2} />
      <Fin ch={3} mobile={mobile} title="Un projet en tête ?" serif="Construisons-le." />
    </Shell>
  )
}

/* ---------- Pour qui ? ---------- */

const ORDRE = [
  'golf',
  'boulangeries',
  'restaurants',
  'associations',
  'artisans',
  'hotels-gites',
  'coiffeurs',
  'immobilier',
]
const PROFILS_K = ['tpe-pme', 'independants', 'marques-e-commerce', 'start-up']

type Fiche = { to: string; name: string; b: string; img: string; q: string }
const fiche = (k: string): Fiche => {
  const s = SECTORS.find((x) => x.slug === k)
  if (s) return { to: `/pour-qui/${k}`, name: s.name, b: s.serif, img: s.img, q: s.q }
  const p = PROFILS[k]
  const name = p.crumb.split(' / ').pop() || ''
  return { to: `/pour-qui/${k === 'golf' ? 'golfs' : k}`, name, b: p.b, img: p.img, q: name }
}

function Grille({ items }: { items: Fiche[] }) {
  return (
    <div className="lr-cards">
      {items.map((f) => (
        <Link to={f.to} className="lr-card" key={f.to}>
          <img src={f.img} alt="" loading="lazy" />
          <b>{f.name}</b>
          <p>{f.b}</p>
        </Link>
      ))}
    </div>
  )
}

function PourQuiPage({ mobile }: { mobile: boolean }) {
  const [q, setQ] = useState('')
  const CH = [
    chap('hd', 'Pour qui ?', NUIT, '#f4f4f1'),
    chap('sx', 'Les secteurs', '#f1ede4'),
    chap('fin', 'À vous', NUIT, '#f4f4f1'),
  ]
  const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  const all = [...ORDRE, ...SECTORS.map((s) => s.slug)].map(fiche)
  const n = norm(q.trim())
  const secteurs = n ? all.filter((f) => norm(`${f.name} ${f.b} ${f.q}`).includes(n)) : all
  return (
    <Shell CH={CH} mobile={mobile}>
      <Tete
        ch={0}
        k="Pour qui ?"
        a="Tous les secteurs,"
        b="un site pensé pour votre métier."
        lead="Chaque métier a ses outils : la réservation de départs pour un golf, la commande de gâteaux pour une boulangerie, la demande de devis pour un artisan."
      >
        <label className="lr-hd-q">
          <span className="lr-k">Votre métier</span>
          <input
            type="search"
            value={q}
            placeholder="Boulangerie, avocat, golf…"
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
      </Tete>
      <section className="lr-ch lr-idx" data-ch={1}>
        <span className="lr-k">Par secteur</span>
        {secteurs.length ? (
          <Grille items={secteurs} />
        ) : (
          <p className="lr-idx-empty">
            Pas encore de page pour ce métier : on s’adapte.{' '}
            <a className="lr-link" data-go="cta">
              Parlons-en <Arrow />
            </a>
          </p>
        )}
        <span className="lr-k lr-idx-k2">Par profil</span>
        <Grille items={PROFILS_K.map(fiche)} />
      </section>
      <Fin ch={2} mobile={mobile} title="Votre métier n’est pas dans la liste ?" serif="On s’adapte." />
    </Shell>
  )
}

/* ---------- Ressources ---------- */

type RK = 'all' | (typeof CARDS)[number]['k']
const R_TABS: { k: RK; t: string }[] = [
  { k: 'all', t: 'Tous' },
  { k: 'guides', t: 'Guides' },
  { k: 'seo', t: 'SEO & GEO' },
  { k: 'shop', t: 'E-commerce' },
  { k: 'auto', t: 'Automatisations' },
  { k: 'methode', t: 'Méthode' },
  { k: 'golf', t: 'Golf' },
]

function RessourcesPage({ mobile }: { mobile: boolean }) {
  const [on, set] = useState<RK>('all')
  const CH = [
    chap('hd', 'Ressources', NUIT, '#f4f4f1'),
    chap('r', 'Les articles', '#f1ede4'),
    chap('fin', 'À vous', NUIT, '#f4f4f1'),
  ]
  const list = CARDS.filter((c) => on === 'all' || c.k === on)
  return (
    <Shell CH={CH} mobile={mobile}>
      <Tete
        ch={0}
        k="Ressources"
        a="Ressources pour faire"
        b="grandir votre site."
        lead="Guides, méthodes et retours d’expérience sur le web, l’e-commerce, le SEO et la visibilité dans les IA. Écrits par l’équipe qui fait les sites."
      />
      <section className="lr-ch lr-idx" data-ch={1}>
        <Onglets
          tabs={R_TABS.map((x) => ({ ...x, n: CARDS.filter((c) => x.k === 'all' || c.k === x.k).length }))}
          on={on}
          set={set}
        />
        <div className="lr-cards" key={on}>
          {list.map((c) => (
            <Link to={articlePath(c.slug)} className="lr-card" key={c.slug}>
              <img src={c.img} alt="" loading="lazy" />
              <span className="lr-card-k">
                {c.cat} · {c.read} min · {c.date}
              </span>
              <b>{c.title}</b>
            </Link>
          ))}
        </div>
      </section>
      <Fin
        ch={2}
        mobile={mobile}
        title="Une question sur votre site ?"
        serif="On y répond en trente minutes."
      />
    </Shell>
  )
}

/* ---------- FAQ ---------- */

function FaqPage({ mobile }: { mobile: boolean }) {
  const CH = [
    chap('hd', 'Questions fréquentes', NUIT, '#f4f4f1'),
    ...FAQ_PAGE.cats.map((c, i) => chap(`c${i}`, c.t, i % 2 ? '#fbf3e6' : '#f1ede4')),
    chap('fin', 'À vous', NUIT, '#f4f4f1'),
  ]
  const n = FAQ_PAGE.cats.reduce((s, c) => s + c.items.length, 0)
  return (
    <Shell CH={CH} mobile={mobile}>
      <Tete
        ch={0}
        k="Questions fréquentes"
        a={FAQ_PAGE.a}
        b={FAQ_PAGE.b}
        lead={`${n} réponses, classées par sujet. Et si la vôtre n’y est pas, on vous répond directement.`}
      >
        <nav className="lr-hd-nav">
          {FAQ_PAGE.cats.map((c, i) => (
            <a href={`#fq${i}`} key={c.t}>
              {c.t}
            </a>
          ))}
        </nav>
      </Tete>
      {FAQ_PAGE.cats.map((c, i) => (
        <section className="lr-ch lr-faq" data-ch={i + 1} id={`fq${i}`} key={c.t}>
          <div className="lr-faq-in">
            <div className="lr-faq-t">
              <span className="lr-k">{c.items.length} questions</span>
              <h2 className="lr-h2">{c.t}</h2>
            </div>
            <div className="lr-faq-l">
              {c.items.map((x) => (
                <div className="lr-fq" key={x.q}>
                  <button type="button" className="lr-fq-q" aria-expanded="false">
                    <span>{x.q}</span>
                    <i aria-hidden="true" />
                  </button>
                  <div className="lr-fq-a" hidden>
                    <p>{x.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
      <Fin
        ch={FAQ_PAGE.cats.length + 1}
        mobile={mobile}
        title="Pas trouvé votre réponse ?"
        serif="Posez-la-nous."
      />
    </Shell>
  )
}

/* ---------- Orion Admin ---------- */

function OrionAdminPage({ mobile }: { mobile: boolean }) {
  const CH = [
    chap('ov', 'Orion Admin', NUIT, '#f4f4f1'),
    chap('al', 'C’est quoi ?', '#f1ede4'),
    chap('g', 'Dans l’interface', '#0f1d3a', '#f4f4f1'),
    chap('faq', 'Questions', '#f1ede4'),
    chap('fin', 'À vous', NUIT, '#f4f4f1'),
  ]
  return (
    <Shell CH={CH} mobile={mobile}>
      <Ouverture
        ch={0}
        crumb={[{ t: 'Réalisations', to: '/realisations' }, { t: 'Orion Admin' }]}
        a="Orion Admin"
        b="L’interface pour piloter votre site."
        lead="Vos chiffres, vos textes, vos images, vos traductions : tout au même endroit, sur une interface faite sur mesure pour votre site. Une option à ajouter à votre projet."
        img="/images/4b8094654fed91.png"
        alt="Orion Admin, la nuit, en pixel art"
        capt="Orion Admin, la nuit."
      />
      <Allume
        ch={1}
        k="C’est quoi, Orion Admin ?"
        pts={[
          {
            t: 'À quoi ça sert',
            d: 'À voir ce qui se passe sur votre site et à le faire vivre vous-même, sans attendre personne.',
          },
          {
            t: 'Pour qui',
            d: 'Pour chaque entreprise qui veut garder la main sur son site : on y met ce qui lui sert, rien d’autre.',
          },
          {
            t: 'Un exemple',
            d: 'Au Château l’Arc, l’accueil met à jour l’état du parcours, les tarifs et les résultats, sans nous appeler.',
            to: '/realisations/chateau-larc',
            l: 'Voir le projet',
          },
        ]}
      >
        C’est l’interface d’administration de votre site, construite sur mesure par le studio, en option. Vous
        y voyez ce qui se passe sur votre site, et vous le modifiez vous-même.
      </Allume>
      <Galerie
        ch={2}
        k="Dans l’interface"
        a="Vos chiffres sans jargon,"
        b="votre site modifiable au clic."
        lead="Combien de personnes viennent, d’où elles arrivent, sur quels boutons elles cliquent. Et chaque texte, chaque image, se change en un clic."
        url="Orion Admin — Château l’Arc"
        tiles={[
          {
            src: '/images/94f1f7140db692.jpg',
            t: 'Le tableau de bord',
            d: 'Les visites du mois, leur origine et les clics, d’un coup d’œil.',
          },
          {
            src: '/images/640db08a1fe9fc.jpg',
            t: 'État du parcours et bandeau',
            d: 'Ouverture, voiturettes, practice, restaurant : l’accueil met à jour, le site suit.',
          },
          {
            src: '/images/dd157dcd71774f.jpg',
            t: 'Pop-up marketing',
            d: 'Stages, événements et offres du moment, avec les affichages et les clics.',
          },
          {
            src: '/images/5b81411ff7e76f.jpg',
            t: 'Compétitions et résultats',
            d: 'Résultats importés, classement vérifié, publication en un clic.',
          },
        ]}
      />
      <Questions
        ch={3}
        items={[
          {
            q: 'Faut-il savoir coder ?',
            a: 'Non. Vous cliquez sur ce que vous voulez changer, vous le modifiez, vous publiez. On vous montre comment faire à la mise en ligne.',
          },
          {
            q: 'Est-ce le même outil pour tout le monde ?',
            a: 'Non. Orion Admin est construit sur mesure pour chaque site qui le choisit. Un golf, une boulangerie et un cabinet n’ont pas besoin des mêmes écrans.',
          },
          {
            q: 'Que peut-on y faire exactement ?',
            a: 'Cela dépend de votre activité. On part de ce que vous faites chaque semaine, et on construit les écrans qui vous font gagner du temps.',
          },
          {
            q: 'Est-ce inclus avec mon site ?',
            a: 'Non, c’est une option. On vous le propose quand votre site en a besoin. Sans Orion Admin, vous pouvez toujours modifier votre site vous-même.',
          },
          {
            q: 'Combien ça coûte ?',
            a: 'Cela dépend de ce que vous voulez y mettre. C’est chiffré dans le devis de votre site, après un premier échange gratuit et sans engagement.',
          },
        ]}
      />
      <Fin ch={4} mobile={mobile} title="Garder la main" serif="sur votre site ?" />
    </Shell>
  )
}

/* ---------- pages légales ---------- */

function LegalPage({ id, mobile }: { id: 'mentions' | 'confidentialite'; mobile: boolean }) {
  const L = LEGAL[id]
  const CH = [chap('hd', L.title, NUIT, '#f4f4f1'), chap('lg', L.title, '#f7f5f0')]
  return (
    <Shell CH={CH} mobile={mobile}>
      <Tete ch={0} k={L.upd} a={L.title} b="" lead={L.lead} />
      <section className="lr-ch lr-lg" data-ch={1}>
        {L.secs.map((s) => (
          <div className="lr-art-s" key={s.t}>
            <h2>{s.t}</h2>
            {s.b.map((b, i) =>
              typeof b === 'string' ? (
                <p key={i}>{b}</p>
              ) : 'h3' in b ? (
                <h3 key={i}>{b.h3}</h3>
              ) : (
                <ul key={i}>
                  {b.ul.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              ),
            )}
          </div>
        ))}
      </section>
    </Shell>
  )
}

/* ---------- page introuvable ---------- */

function IntrouvablePage({ mobile }: { mobile: boolean }) {
  const CH = [chap('nf', 'Page introuvable', NUIT, '#f4f4f1')]
  return (
    <Shell CH={CH} mobile={mobile}>
      <section className="lr-ch lr-fin lr-404" data-ch={0}>
        <img
          className="lr-fin-img"
          src={mobile ? '/images/4bcb961555f4a1.png' : '/images/e6d0322ad0257f.png'}
          alt=""
        />
        <div className="lr-fin-in">
          <span className="lr-k">Erreur 404 · page introuvable</span>
          <h1 className="lr-fin-h">
            Cette page s’est perdue
            <span className="serif">dans les étoiles.</span>
          </h1>
          <p>Le lien est peut-être cassé, ou la page a changé d’orbite.</p>
          <div className="lr-fin-b">
            <Link to="/" className="lr-btn">
              Retour à l’accueil
            </Link>
            <Link to="/realisations" className="lr-btn lr-btn-g">
              Voir nos réalisations
            </Link>
          </div>
          <nav className="lr-404-l">
            <Link to="/orion-admin">Orion Admin</Link>
            <Link to="/le-studio">Le studio</Link>
            <Link to="/ressources">Ressources</Link>
            <Link to="/faq">Questions fréquentes</Link>
          </nav>
        </div>
      </section>
    </Shell>
  )
}

const PAGES = {
  realisations: RealisationsPage,
  secteurs: PourQuiPage,
  ressources: RessourcesPage,
  faq: FaqPage,
  'orion-admin': OrionAdminPage,
  'mentions-legales': (p: { mobile: boolean }) => <LegalPage id="mentions" {...p} />,
  confidentialite: (p: { mobile: boolean }) => <LegalPage id="confidentialite" {...p} />,
  '404': IntrouvablePage,
}

export const page = (view: keyof typeof PAGES, mobile: boolean) => {
  const P = PAGES[view]
  return function V2Page() {
    return <P mobile={mobile} />
  }
}
