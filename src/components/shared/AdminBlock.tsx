import { Link } from 'react-router-dom'

/** Un texte du petit site qu'on peut modifier d'un clic : il s'efface puis se réécrit. */
const Ed = ({ children, alt }: { children: string; alt: string }) => (
  <span className="adb-e" data-alt={alt}>
    {children}
  </span>
)

// Les vrais écrans d'Orion Admin au Château l'Arc
const SCREENS = [
  { k: 'Vos chiffres', img: '/images/94f1f7140db692.jpg', alt: 'le tableau de bord' },
  {
    k: 'Votre métier',
    img: '/images/640db08a1fe9fc.jpg',
    alt: 'l’état du parcours et le bandeau d’information',
  },
]

// Sur mobile : quatre vrais écrans d'Orion Admin au Château l'Arc, en cartes qu'on fait glisser
const MO_SCREENS = [
  {
    k: 'Chiffres',
    img: '/images/94f1f7140db692.jpg',
    t: 'Le tableau de bord',
    d: 'Visiteurs, demandes reçues, inscriptions et appels depuis le site, d’un coup d’œil.',
  },
  {
    k: 'Parcours',
    img: '/images/640db08a1fe9fc.jpg',
    t: 'L’état du parcours',
    d: 'Ouverture, voiturettes, restaurant : l’accueil met à jour, le site suit.',
  },
  {
    k: 'Pop-up',
    img: '/images/dd157dcd71774f.jpg',
    t: 'Les pop-up du moment',
    d: 'Stages, événements et offres, avec les affichages et les clics.',
  },
  {
    k: 'Résultats',
    img: '/images/5b81411ff7e76f.jpg',
    t: 'Les compétitions',
    d: 'Résultats importés, classement vérifié, publication en un clic.',
  },
]

/** Mobile : simple et lisible. Un menu, des cartes qu'on fait glisser ; le menu suit la carte. */
function AdminMobile() {
  return (
    <section className="adb adb-m">
      <img className="adb-bg" src="/images/4b8094654fed91.png" alt="" />
      <div className="adb-in">
        <div className="adb-top">
          <span className="adb-tag">En option</span>
          <Link to="/orion-admin" className="adb-more">
            Découvrir <i aria-hidden="true">→</i>
          </Link>
        </div>
        <h2 className="mo-h2">
          Orion Admin<span className="serif">Votre site, vous le pilotez.</span>
        </h2>
        <p className="adb-lead">
          Une interface faite sur mesure : vous changez votre site vous-même, sans nous appeler.
        </p>
        <div className="adm-menu" role="tablist" aria-label="Les écrans d’Orion Admin">
          {MO_SCREENS.map((s, i) => (
            <button
              type="button"
              role="tab"
              aria-selected={i === 0}
              className={i === 0 ? 'on' : undefined}
              key={s.k}
            >
              {s.k}
            </button>
          ))}
        </div>
        <div className="adm-car">
          {MO_SCREENS.map((s) => (
            <figure className="adm-card" key={s.k}>
              <span className="adm-shot">
                <img src={s.img} alt={`Orion Admin au Château l’Arc : ${s.t.toLowerCase()}`} loading="lazy" />
              </span>
              <figcaption>
                <b>{s.t}</b>
                <span>{s.d}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="adm-ex">Exemple : Orion Admin au Château l’Arc Golf Club</p>
      </div>
    </section>
  )
}

/**
 * Orion Admin dans la scène de nuit : la fenêtre est l'éditeur, on modifie le petit site dedans
 * en cliquant sur ses textes ; les pastilles passent aux vrais écrans. Présenté comme une option.
 */
export function AdminBlock({ mobile = false }: { mobile?: boolean }) {
  if (mobile) return <AdminMobile />
  return (
    <section className={mobile ? 'adb adb-m' : 'adb'}>
      <img className="adb-bg" src="/images/4b8094654fed91.png" alt="" />
      <div className="adb-in">
        <div className="adb-l">
          {mobile ? (
            // sur mobile, le lien vers la page monte à côté de l'étiquette : la section tient dans un écran
            <div className="adb-top">
              <span className="adb-tag">En option</span>
              <Link to="/orion-admin" className="adb-more">
                Découvrir <i aria-hidden="true">→</i>
              </Link>
            </div>
          ) : (
            <span className="adb-tag">En option</span>
          )}
          {mobile ? (
            <h2 className="mo-h2">
              Orion Admin<span className="serif">Votre site, vous le pilotez.</span>
            </h2>
          ) : (
            <h2 className="h2">
              Orion Admin
              <br />
              <span className="serif">Votre site, vous le pilotez.</span>
            </h2>
          )}
          <p className="adb-lead">
            {mobile
              ? 'Une interface faite sur mesure : vous changez votre site vous-même, sans nous appeler.'
              : 'Une interface d’administration faite sur mesure pour votre site. Vous voyez tout, vous changez tout, sans nous appeler.'}
          </p>
          <div className="adb-chips" role="tablist" aria-label="Ce que permet Orion Admin">
            <button type="button" role="tab" aria-selected="true" className="on">
              Mode édition
            </button>
            {SCREENS.map((s) => (
              <button type="button" role="tab" aria-selected="false" key={s.k}>
                {s.k}
              </button>
            ))}
          </div>
          {!mobile && (
            <Link to="/orion-admin" className="btn adb-go">
              Découvrir Orion Admin
            </Link>
          )}
        </div>
        <div className="adb-win">
          <div className="adb-bar">
            <span className="adb-dots">
              <i />
              <i />
              <i />
            </span>
            <span>Orion Admin — Mode édition</span>
          </div>
          <div className="adb-scr">
            {/* un petit site d'exemple en mode édition : chaque texte encadré se modifie d'un clic */}
            <div className="adb-site on">
              <div className="adb-ebar">
                <span className="adb-edot" />
                <span className="adb-ehint">Cliquez sur un texte pour le modifier</span>
                <span className="adb-count">
                  <b>0</b> modification
                </span>
                <button type="button" className="adb-pub" disabled>
                  Publier
                </button>
              </div>
              <div className="adb-snav">
                <b>Votre restaurant</b>
                <span>La carte</span>
                <span>Réserver</span>
                <span>Contact</span>
                <em>Exemple</em>
              </div>
              <div className="adb-hero">
                <div className="adb-htext">
                  <span className="adb-open">
                    <i />
                    <Ed alt="Fermé ce lundi, à demain !">Ouvert aujourd’hui · 12h – 14h30</Ed>
                  </span>
                  <b>
                    <Ed alt="Le menu de saison">Le menu du jour</Ed>
                  </b>
                  <p>
                    <Ed alt="Des produits frais, une carte qui change avec les saisons.">
                      Une cuisine maison, préparée chaque matin.
                    </Ed>
                  </p>
                  <span className="adb-btn">
                    <Ed alt="Voir la carte">Réserver une table</Ed>
                  </span>
                </div>
                <div className="adb-dish">
                  <span className="adb-plate" aria-hidden="true">
                    <i />
                  </span>
                  <span className="adb-dish-k">Plat du jour</span>
                  <b>
                    <Ed alt="Risotto aux cèpes">Blanquette de veau</Ed>
                  </b>
                  <span className="adb-price">
                    <Ed alt="19 €">18 €</Ed>
                  </span>
                </div>
              </div>
            </div>
            {SCREENS.map((s) => (
              <img key={s.img} src={s.img} alt={`Orion Admin au Château l’Arc : ${s.alt}`} loading="lazy" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
