import { Link } from 'react-router-dom'
import { MobileNav } from '../../components/shared/MobileNav'
import { MoFt2 } from '../../components/shared/MoFt2'
import { ServiceSections } from '../../components/services/ServiceSections'
import { MoAuditChat } from '../../components/shared/AuditChat'

function MoHero() {
  return (
    <section className="mo-hero">
      <div className="crumb">
        <Link to="/">
          Expertises / <b>Site internet</b>
        </Link>
      </div>
      <h1 className="mo-h1">
        Création de site internet
        <span className="serif">qui travaille pour votre entreprise.</span>
      </h1>
      <p className="mo-lead">
        Site vitrine, site dynamique, site concept ou boutique en ligne : on conçoit, on code et on met en
        ligne le site qui correspond à ce que vous devez faire en ligne, rapide, simple à mettre à jour et
        pensé pour faire venir des demandes. Votre site est référencé sur Google et par les IA.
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
        <img className="mo-media-bg" src="/images/0d11aa412fec08.jpg" alt="" />
      </div>
      <MoAuditChat />
      <div className="mo-capt">Une villa sur la Riviera, 18 h 30</div>
    </div>
  )
}

export function Mobile() {
  return (
    <section className="artboard mo xp-page">
      <MobileNav />
      <MoHero />
      <MoMedia />
      <ServiceSections id="site-internet" mobile />
      <MoFt2 />
    </section>
  )
}
