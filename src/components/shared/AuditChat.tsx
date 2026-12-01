/**
 * Le formulaire « On regarde votre site ensemble ? », identique sur toutes les pages
 * (accueil, services, secteurs, villes) : seule l'image de fond change d'une page à l'autre.
 * L'adresse affichée est un exemple fictif.
 */

const EXAMPLE_URL = 'https://www.votre-site.fr'

const Check = () => (
  <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 5.2L4.3 8.5L11 1.5" stroke="#FF4D1A" strokeWidth="1.8" />
  </svg>
)
const Plus = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 1V13M1 7H13" stroke="#0E0E0C" strokeWidth="1.4" />
  </svg>
)
const Sliders = () => (
  <svg width="16" height="14" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 3H15M1 11H15" stroke="#0E0E0C" strokeWidth="1.4" />
    <rect x="4" y="1" width="3" height="4" rx="1" fill="#fff" stroke="#0E0E0C" strokeWidth="1.4" />
    <rect x="9" y="9" width="3" height="4" rx="1" fill="#fff" stroke="#0E0E0C" strokeWidth="1.4" />
  </svg>
)
const Lock = () => (
  <svg width="10" height="12" viewBox="0 0 10 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0.7" y="5" width="8.6" height="6.3" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
    <path
      d="M2.6 5V3.4C2.6 2 3.7 0.9 5 0.9C6.3 0.9 7.4 2 7.4 3.4V5"
      stroke="currentColor"
      strokeWidth="1.2"
    />
  </svg>
)

const CRIT = ['Design', 'SEO', 'Vitesse', 'Conversion']
const NOTE = 'Gratuit et sans engagement. Analyse et maquette envoyées par e-mail sous quelques jours.'

const NoSite = () => (
  <span className="sg" data-pj>
    <img className="pxsvg picon" src="/px/picon-2c356b90.svg" alt="" width={10} height={10} />
    <b>Je n’ai pas encore de site</b>
  </span>
)

/** Version ordinateur, à placer dans un `.hero-media`. */
export function AuditChat() {
  return (
    <div className="chat ch2">
      <div className="greet ch2-greet">
        <img className="pxsvg omark" src="/px/omark-eff2793b.svg" alt="" width={31} height={30} />
        <span>On regarde votre site ensemble ?</span>
      </div>
      <div className="composer ch2-comp">
        <div className="ch2-in">
          <span className="ch2-url">
            {EXAMPLE_URL}
            <span className="caret" />
          </span>{' '}
          <span className="ch2-hint">Collez l’adresse de votre site</span>
        </div>
        <div className="ch2-foot">
          <div className="ch2-l">
            <span className="ib">
              <Plus />
            </span>
            <span className="ib">
              <Sliders />
            </span>{' '}
            <span className="tg">
              <img className="pxsvg omark" src="/px/omark-214dbacb.svg" alt="" width={14} height={14} />
              <b>Analyse complète</b>
            </span>
            {CRIT.map((c) => (
              <span className="cr" key={c}>
                <Check />
                {c}
              </span>
            ))}
          </div>
          <span className="send ch2-send">
            Analyser mon site <span className="kbd">↵</span>
          </span>
        </div>
      </div>
      <div className="ch2-sug">
        <NoSite />
      </div>
      <div className="ch2-note">
        <Lock />
        <span>{NOTE}</span>
      </div>
    </div>
  )
}

/** Version mobile, à placer dans un `.mo-media`. */
export function MoAuditChat() {
  return (
    <div className="mo-chat">
      <div className="mo-greet">
        <img className="pxsvg omark" src="/px/omark-72fafdaa.svg" alt="" width={25} height={24} />
        <span>
          On regarde votre site
          <br />
          ensemble ?
        </span>
      </div>
      <div className="mo-comp">
        <div className="mo-in">
          <span className="ch2-url">
            {EXAMPLE_URL}
            <span className="caret" />
          </span>{' '}
          <span className="ch2-hint">Collez l’adresse de votre site</span>
        </div>
        <div className="mo-crit">
          {CRIT.map((c) => (
            <span className="cr" key={c}>
              <Check />
              {c}
            </span>
          ))}
        </div>
        <div className="mo-cfoot">
          <span className="ib">
            <Plus />
          </span>
          <span className="ib">
            <Sliders />
          </span>{' '}
          <span className="send mo-send">Analyser mon site</span>
        </div>
      </div>
      <div className="mo-sug">
        <NoSite />
      </div>
      <div className="ch2-note mo-note">
        <Lock />
        <span>{NOTE}</span>
      </div>
    </div>
  )
}
