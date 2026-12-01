import { Link } from 'react-router-dom'
import { REVIEWS } from './reviewsData'

const Star = () => (
  <svg width="18" height="18" viewBox="0 0 8 8" shapeRendering="crispEdges" aria-hidden="true">
    <path fill="currentColor" d="M3 0h2v2h3v2H7v1h1v3H6V7H2v1H0V5h1V4H0V2h3z" />
  </svg>
)

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Avis clients en grille : la note Google (case orange), l'avis, la vidéo du client,
 * les flèches pour passer d'un avis à l'autre et le lien vers les avis Google.
 * Quand on change d'avis, chaque case s'anime à sa façon.
 */
export function ReviewsBlock({ mobile = false }: { mobile?: boolean }) {
  return (
    <section className={mobile ? 'crv crv-m' : 'crv'}>
      <div className="crv-head">
        <span className="crv-kick">Avis clients</span>
        <h2 className={mobile ? 'mo-h2' : 'h2'}>
          Ils en parlent{mobile ? '' : ' '}
          <span className="serif">mieux que nous.</span>
        </h2>
      </div>
      <div className="crv-g">
        <div className="crv-t crv-score">
          <span className="crv-roll">
            <b>5,0</b>
          </span>
          <span className="crv-score-l">
            <span className="crv-stars" role="img" aria-label="5 étoiles sur 5">
              <Star />
              <Star />
              <Star />
              <Star />
              <Star />
            </span>
            Note Google
          </span>
        </div>

        <div className="crv-t crv-q">
          {REVIEWS.map((r, i) => (
            <div key={r.to} className="crv-qi" hidden={i > 0}>
              <span className="crv-kick">Avis de {r.short}</span>
              {r.quote ? (
                <blockquote>{r.quote}</blockquote>
              ) : (
                <blockquote className="crv-todo">L’avis de {r.name} arrive bientôt.</blockquote>
              )}
              <div className="crv-by">
                <span className="crv-logo">
                  <img src={r.logo} alt="" />
                </span>
                <div>
                  <b>{r.author || r.short}</b>
                  <span>
                    {r.author ? `${r.name} · ` : ''}
                    {r.kind}
                  </span>
                </div>
                <Link to={r.to} className="crv-lnk">
                  Voir le projet
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="crv-t crv-v avs-row crv-story">
          {REVIEWS.map((r, i) => (
            <button
              key={r.to}
              type="button"
              className="avs-c"
              hidden={i > 0}
              data-src={r.video}
              data-name={r.name}
              data-logo={r.logo}
              aria-label={`Témoignage vidéo de ${r.name}`}
            >
              <img className="avs-poster" src={r.poster} alt="" />
              <span className="avs-veil" />
              <span className="avs-bars">
                <i />
              </span>
              <span className="avs-top">
                <span className="avs-av">
                  <img src={r.logo} alt="" />
                </span>
                <span className="avs-who">
                  <b>{r.short}</b>
                  <em>{r.kind}</em>
                </span>
              </span>
              <span className="avs-play">
                <svg viewBox="0 0 7 8" width="14" height="16" shapeRendering="crispEdges" aria-hidden="true">
                  <path fill="currentColor" d="M0 0h2v1h2v1h2v1h1v2H6v1H4v1H2v1H0z" />
                </svg>
              </span>
              <span className="avs-bot">{!r.video && <span className="avs-soon">Vidéo à venir</span>}</span>
            </button>
          ))}
        </div>

        {/* les flèches : on passe d'un avis à l'autre, en boucle */}
        <div className="crv-t crv-nav">
          <span className="crv-n" aria-live="polite">
            <span className="crv-roll">
              <b>01</b>
            </span>
            <span>/ {pad(REVIEWS.length)}</span>
          </span>
          <span className="crv-ars">
            <button type="button" className="crv-ar" data-d="-1" aria-label="Avis précédent">
              ←
            </button>
            <button type="button" className="crv-ar" data-d="1" aria-label="Avis suivant">
              →
            </button>
          </span>
        </div>

        <a className="crv-t crv-go">
          <span>Lire les avis Google</span>
          <i aria-hidden="true">→</i>
        </a>
      </div>
    </section>
  )
}
