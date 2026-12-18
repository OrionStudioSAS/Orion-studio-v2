import { SITE_ID } from '../../site'
import { Link } from '../../v2/Link'
import { css } from '../../v2/shell'
import { sat } from '..'
import { Titre } from './common'

/**
 * Ce qui distingue chaque studio, au-delà de la DA commune : l'ouverture de l'accueil et un chapitre
 * qu'on fait avancer en défilant. Orion 3D montre de la vraie 3D, Orion Automation suit une demande
 * d'un outil à l'autre, Orion Software écrit le code et monte l'application à côté.
 * Les gestes sont dans motion/satellites.js (et motion/sat3d.ts pour la 3D).
 */

function Texte() {
  const h = sat().home
  return (
    <div className="sat-hero-in">
      <span className="lr-k">{h.k}</span>
      <h1 className="sat-h1">
        <span className="lr-l">{h.a}</span>
        <span className="lr-l serif">{h.b}</span>
      </h1>
      <p className="sat-lead">{h.lead}</p>
      <div className="lr-ov-b">
        <a className="lr-btn" data-go="cta">
          {SITE_ID === 'automation' ? 'Demander l’audit offert' : 'Démarrer un projet'}
        </a>
        <Link to="/realisations" className="lr-btn lr-btn-g">
          Voir nos réalisations
        </Link>
      </div>
    </div>
  )
}

const Scroll = () => (
  <div className="lr-scroll">
    <span>Faites défiler</span>
    <i />
  </div>
)

/* ---------- Orion 3D ---------- */

function Hero3D() {
  return (
    <section className="lr-ch sat-hero sat3d-hero" data-ch={0}>
      <div className="lr-st">
        <canvas className="sat3d-c" aria-hidden="true" />
        <Texte />
        <p className="sat3d-capt" aria-hidden="true">
          Le logo d’Orion Studio, pixel par pixel, en volume.
        </p>
        <Scroll />
      </div>
    </section>
  )
}

const CHOIX: { k: string; o: { t: string; c?: string }[] }[] = [
  {
    k: 'Couleur',
    o: [
      { t: 'Orange', c: '#ff4d1a' },
      { t: 'Crème', c: '#f1ede4' },
      { t: 'Nuit', c: '#2b3a67' },
    ],
  },
  { k: 'Places', o: [{ t: 'Une' }, { t: 'Deux' }, { t: 'Trois' }] },
  { k: 'Matière', o: [{ t: 'Tissu' }, { t: 'Cuir' }] },
]

function Config3D({ ch }: { ch: number }) {
  return (
    <section className="lr-ch sat-sig sat3d-cfg" data-ch={ch}>
      <div className="lr-st">
        <canvas className="sat3d-c" aria-hidden="true" />
        <div className="sat-sig-t">
          <Titre
            k="Essayez · un exemple"
            a="Faites défiler,"
            b="le fauteuil se configure."
            p="Ce que vos clients feraient sur votre site : la couleur, puis la taille, puis la matière. Chaque choix s’affiche aussitôt en 3D."
          />
          <div className="sat3d-opts">
            {CHOIX.map((g, gi) => (
              <div className="sat3d-g" data-g={gi} key={g.k}>
                <span className="lr-k">{g.k}</span>
                <div className="sat3d-o">
                  {g.o.map((o, i) => (
                    <span className={i === 0 ? 'sat3d-chip on' : 'sat3d-chip'} key={o.t}>
                      {o.c && <i style={css({ background: o.c })} />}
                      {o.t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <Link to="/expertises/configurateur-3d" className="lr-link">
            Les configurateurs 3D <i aria-hidden="true">→</i>
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ---------- Orion Automation ---------- */

// le flux de l'ouverture : des outils reliés, et les demandes qui passent toutes seules (repère 560 × 520)
const NOEUDS: [string, number, number][] = [
  ['Formulaire', 70, 70],
  ['Fichier clients', 330, 120],
  ['Équipe prévenue', 130, 270],
  ['Devis', 400, 320],
  ['Facture', 180, 450],
]
const TRACE = 'M110 95 C 220 95, 250 140, 330 140 S 200 250, 170 290 S 330 345, 400 345 S 260 470, 220 470'

function HeroAuto() {
  return (
    <section className="lr-ch sat-hero satau-hero" data-ch={0}>
      <div className="lr-st">
        <Texte />
        <svg className="satau-svg" viewBox="0 0 560 520" aria-hidden="true">
          <path className="satau-trace" d={TRACE} />
          {[0, 1, 2, 3].map((i) => (
            <rect className="satau-pk" width="14" height="10" x="-7" y="-5" key={i}>
              <animateMotion dur="7s" begin={`${-i * 1.75}s`} repeatCount="indefinite" rotate="auto" path={TRACE} />
            </rect>
          ))}
          {NOEUDS.map(([t, x, y]) => (
            <g className="satau-n" transform={`translate(${x} ${y})`} key={t}>
              <rect width="150" height="50" rx="10" />
              <circle cx="20" cy="25" r="5" />
              <text x="36" y="30">
                {t}
              </text>
            </g>
          ))}
        </svg>
        <Scroll />
      </div>
    </section>
  )
}

const ETAPES_FLUX: [string, string, string][] = [
  ['Une demande arrive', 'Quelqu’un remplit le formulaire de votre site.', 'Nouvelle demande reçue depuis le site'],
  ['Elle se range', 'Elle devient une fiche dans votre fichier clients, sans copier-coller.', 'Fiche client créée'],
  ['La bonne personne est prévenue', 'Un message part chez celui qui doit répondre.', 'Équipe prévenue'],
  ['Le devis se prépare', 'Les informations de la demande remplissent le devis.', 'Devis prêt à valider'],
  ['La relance part seule', 'Sans réponse, le client est relancé au bon moment.', 'Relance programmée'],
  ['La facture suit', 'Devis accepté : la facture part, et arrive chez le comptable.', 'Facture envoyée au comptable'],
]

function FluxAuto({ ch }: { ch: number }) {
  return (
    <section className="lr-ch sat-sig satau-flow" data-ch={ch} style={css({ '--n': ETAPES_FLUX.length })}>
      <div className="lr-st">
        <div className="sat-sig-t">
          <Titre
            k="Un exemple · de bout en bout"
            a="Une demande arrive."
            b="Suivez-la."
            p="Ce qui se passerait chez vous, une fois vos outils reliés : chaque étape s’enchaîne, et personne ne recopie rien. Les décisions, elles, restent entre vos mains."
          />
          <Link to="/ressources/automatiser-devis-make" className="lr-link">
            L’exemple pas à pas, avec Make <i aria-hidden="true">→</i>
          </Link>
        </div>
        <ol className="satau-steps">
          {ETAPES_FLUX.map(([t, d], i) => (
            <li className={i === 0 ? 'on' : undefined} key={t}>
              <i aria-hidden="true" />
              <b>{t}</b>
              <span>{d}</span>
            </li>
          ))}
        </ol>
        <div className="satau-log" aria-hidden="true">
          <span className="lr-k">Journal</span>
          <ul>
            {ETAPES_FLUX.map(([, , l], i) => (
              <li className={i === 0 ? 'on' : undefined} key={l}>
                <i>✓</i> {l}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ---------- Orion Software ---------- */

// le code de l'ouverture : chaque ligne écrite fait apparaître un bloc de l'application
const CODE: [string, string][][] = [
  [['k', 'export function '], ['f', 'Tableau'], ['p', '() {']],
  [['p', '  '], ['k', 'const '], ['v', 'demandes'], ['p', ' = '], ['f', 'useDemandes'], ['p', '()']],
  [['p', '  '], ['k', 'return '], ['t', '<App>']],
  [['t', '    <Barre '], ['v', 'titre'], ['p', '='], ['s', '"Mon outil"'], ['t', ' />']],
  [['t', '    <Menu '], ['v', 'rubriques'], ['p', '={'], ['v', 'RUBRIQUES'], ['p', '}'], ['t', ' />']],
  [['t', '    <Chiffres '], ['v', 'de'], ['p', '={'], ['v', 'demandes'], ['p', '}'], ['t', ' />']],
  [['t', '    <Graphique '], ['v', 'par'], ['p', '='], ['s', '"semaine"'], ['t', ' />']],
  [['t', '  </App>']],
  [['p', '}']],
]

function Fenetre({ name }: { name: string }) {
  return (
    <div className="satsw-pv">
      <span className="satsw-bar">
        <i />
        <i />
        <i />
        <span>{name}</span>
      </span>
      <div className="satsw-app">
        <span className="satsw-b satsw-top" data-l="3" />
        <span className="satsw-b satsw-side" data-l="4" />
        <span className="satsw-b satsw-k1" data-l="5" />
        <span className="satsw-b satsw-k2" data-l="5" />
        <span className="satsw-b satsw-k3" data-l="5" />
        <span className="satsw-b satsw-chart" data-l="6">
          {[40, 65, 50, 85, 70, 95].map((h, i) => (
            <i style={css({ '--h': h + '%' })} key={i} />
          ))}
        </span>
      </div>
    </div>
  )
}

function HeroSoft() {
  return (
    <section className="lr-ch sat-hero satsw-hero" data-ch={0}>
      <div className="lr-st">
        <Texte />
        <div className="satsw-duo" aria-hidden="true">
          <div className="satsw-ed">
            <span className="satsw-bar">
              <i />
              <i />
              <i />
              <span>tableau.tsx</span>
            </span>
            <pre>
              {CODE.map((line, i) => (
                <code className="satsw-ln" data-l={i} key={i}>
                  {line.map(([c, t], j) => (
                    <span className={`c-${c}`} key={j}>
                      {t}
                    </span>
                  ))}
                </code>
              ))}
            </pre>
          </div>
          <Fenetre name="mon-outil.fr" />
        </div>
        <Scroll />
      </div>
    </section>
  )
}

const PHASES: [string, string, string][] = [
  ['Maquette', 'Vos équipes cliquent dans l’outil avant qu’il existe, et on ajuste.', '$ maquette validée'],
  ['Développement', 'On livre par étapes, sur une version que vous pouvez essayer.', '$ tests … ok'],
  ['En service', 'L’application est en ligne, vos équipes s’en servent, on veille dessus.', '$ mise en ligne … ok'],
]

function BuildSoft({ ch }: { ch: number }) {
  return (
    <section className="lr-ch sat-sig satsw-build" data-ch={ch}>
      <div className="lr-st">
        <div className="sat-sig-t">
          <Titre
            k="Un exemple · trois phases"
            a="De la maquette"
            b="à l’outil en service."
            p="Faites défiler : le même écran passe de la maquette cliquable à l’application en ligne."
          />
          <ol className="satsw-ph">
            {PHASES.map(([t, d], i) => (
              <li className={i === 0 ? 'on' : undefined} key={t}>
                <b>{t}</b>
                <span>{d}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="satsw-stage" data-p="0">
          <Fenetre name="mon-outil.fr" />
          <div className="satsw-term" aria-hidden="true">
            {PHASES.map(([, , l], i) => (
              <span className={i === 0 ? 'on' : undefined} key={l}>
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- le choix du studio ---------- */

export function Ouverture() {
  if (SITE_ID === 'automation') return <HeroAuto />
  if (SITE_ID === 'software') return <HeroSoft />
  return <Hero3D />
}

export function Signature({ ch }: { ch: number }) {
  if (SITE_ID === 'automation') return <FluxAuto ch={ch} />
  if (SITE_ID === 'software') return <BuildSoft ch={ch} />
  return <Config3D ch={ch} />
}
