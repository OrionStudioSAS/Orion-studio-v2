import { Link } from 'react-router-dom'
import { MobileNav } from '../../components/shared/MobileNav'
import { MoFt2 } from '../../components/shared/MoFt2'
import { ServiceSections } from '../../components/services/ServiceSections'
import { MoAuditChat } from '../../components/shared/AuditChat'

function MoHero() {
  return (
    <section className="mo-hero">
      <div className="crumb">
        <Link to="/">Expertises</Link>
        {' / '}
        <Link to="/expertises/site-internet" className="xp-cr" data-exp="site-internet">
          Site internet
        </Link>{' '}
        / <b>Site vitrine</b>
      </div>
      <h1 className="mo-h1">
        Site vitrine
        <span className="serif">qui présente bien et fait venir des demandes.</span>
      </h1>
      <p className="mo-lead">
        Artisans, cabinets, commerces, indépendants : vos services, vos réalisations et vos avis présentés
        clairement, un formulaire qui pose les bonnes questions, et un site que vous mettez à jour vous-même.
        Votre site est référencé sur Google et par les IA.
      </p>
      <div className="mo-btns">
        <a className="btn btn-ink mo-btn">Analyser mon site</a>
        <Link to="/realisations" className="btn btn-ghost mo-btn">
          Voir nos réalisations
        </Link>
      </div>
    </section>
  )
}

function MoMedia() {
  return (
    <div className="mo-media mg-media xp-mmedia">
      <div className="hm-layer">
        <img className="mo-media-bg" src="/images/c7fbe40899717e.jpg" alt="" />
      </div>
      <MoAuditChat />
      <div className="mo-capt">L’atelier ouvre ses portes, 8 h</div>
    </div>
  )
}

export function Mobile() {
  return (
    <section className="artboard mo xp-page">
      <MobileNav />
      <MoHero />
      <MoMedia />
      <ServiceSections id="site-vitrine" mobile />
      <MoFt2 />
    </section>
  )
}
