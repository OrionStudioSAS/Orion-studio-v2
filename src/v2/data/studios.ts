import type { Faq } from '../../components/services/servicesData'
import { SERVICES } from '../../components/services/servicesData'
import type { Pt } from '../blocks'

/**
 * Les studios voisins d'Orion Studio : Orion 3D, Orion Automation et Orion Software.
 * Sur orion-studio.io, chacun n'a qu'une page courte (pour rester trouvé sur ces métiers),
 * et un lien discret vers son propre site, où se trouve le détail.
 */
export type StudioId = 'configurateur-3d' | 'automatisations' | 'developpement-applications'

export type StudioPage = {
  nom: string
  site: string
  a: string
  b: string
  lead: string
  img: string
  alt: string
  capt: string
  sub: string
  /** la phrase qui s'allume, puis les métiers du studio */
  what: string
  pts: Pt[]
  faq: Faq[]
  /** le lien vers le site du studio, en bas de page */
  out: string
  cta: { t: string; serif: string }
}

const sansDoublon = (l: Faq[]) => l.filter((f, i) => l.findIndex((g) => g.q === f.q) === i)

export const STUDIO_PAGES: Record<StudioId, StudioPage> = {
  'configurateur-3d': {
    nom: 'Orion 3D',
    site: 'orion-studio-3d.fr',
    a: 'Orion 3D :',
    b: 'vos produits en 3D, dans le navigateur.',
    lead: 'Configurateurs 3D, personnalisation de produits et expériences interactives : vos clients composent, voient et commandent, sans rien installer. Orion 3D est le studio 3D d’Orion Studio.',
    img: '/images/cabd38389825fd.png',
    alt: '',
    capt: 'Un client qui imagine hésite.',
    sub: 'Un client qui voit commande.',
    what: SERVICES['configurateur-3d'].what.lead,
    pts: [
      {
        t: 'Configurateurs 3D',
        d: 'Vos clients choisissent les options, voient le produit en 3D et suivent le prix en direct. Vous recevez une commande ou un devis complet.',
        to: '/realisations/stand-ing',
        l: 'Le configurateur Stand-ING',
      },
      {
        t: 'Personnalisation de produits',
        d: 'Couleurs, matières, dimensions, marquage : chaque choix s’affiche aussitôt sur le produit, et la demande arrive avec toutes ses options.',
      },
      {
        t: 'Expériences 3D interactives',
        d: 'Une scène 3D qu’on manipule ou qui se raconte au défilement, pour présenter un produit, un lieu ou une marque.',
      },
    ],
    faq: SERVICES['configurateur-3d'].faq,
    out: 'Tous nos projets 3D, en détail, sur le site d’Orion 3D.',
    cta: { t: 'Un produit à faire configurer ?', serif: 'Montrons-le en 3D.' },
  },
  automatisations: {
    nom: 'Orion Automation',
    site: 'orion-studio-automation.fr',
    a: 'Orion Automation :',
    b: 'vos tâches répétitives se font toutes seules.',
    lead: 'On commence par une demi-journée dans vos locaux, offerte, pour observer vos process et repérer ce qui peut tourner tout seul. Ensuite, notre rémunération est calculée sur les heures que ces automatisations font gagner à vos équipes.',
    img: '/images/71429f3644f5e0.png',
    alt: 'Moulin à eau en pixel art, qui tourne tout seul',
    capt: 'Le répétitif n’a besoin de personne.',
    sub: 'Vos équipes, si.',
    what: SERVICES.automatisations.what.lead,
    pts: [
      {
        t: 'Automatisations',
        d: 'Recopier une demande, relancer un devis, envoyer une pièce au comptable : ce qui se répète se fait sans vous.',
      },
      {
        t: 'Interconnexion des outils',
        d: 'On relie les logiciels que vous utilisez déjà, pour ne plus ressaisir la même information d’un outil à l’autre.',
      },
      {
        t: 'Processus métiers',
        d: 'De la demande au devis, du devis à la facture : vos process tournent de bout en bout, avec une alerte au moindre accroc.',
      },
    ],
    faq: SERVICES.automatisations.faq,
    out: 'Nos automatisations, en détail, sur le site d’Orion Automation.',
    cta: { t: 'Combien d’heures perdez-vous', serif: 'chaque semaine ? On vient les compter.' },
  },
  'developpement-applications': {
    nom: 'Orion Software',
    site: 'orion-studio-software.fr',
    a: 'Orion Software :',
    b: 'applications web et SaaS sur mesure.',
    lead: 'Espaces clients, outils internes, back-offices, logiciels en ligne : on conçoit et on développe des applications robustes, agréables à utiliser et faciles à faire évoluer.',
    img: '/images/0b3671704f979c.png',
    alt: '',
    capt: 'Les meilleurs outils se font oublier.',
    sub: 'Il ne reste que le travail bien fait.',
    what: SERVICES['developpement-applications'].what.lead,
    pts: [
      {
        t: 'Applications web',
        d: 'Un outil sur mesure qui remplace vos tableurs, vos e-mails et vos ressaisies, pensé pour votre métier.',
      },
      {
        t: 'SaaS',
        d: 'Votre logiciel en ligne, avec comptes utilisateurs et abonnements, de la première version au lancement.',
      },
      {
        t: 'Un exemple',
        d: 'Chez Stand-ING, chaque exposant se connecte, compose son stand en 3D et reçoit son bon de commande.',
        to: '/realisations/stand-ing',
        l: 'Voir le projet',
      },
    ],
    faq: sansDoublon([...SERVICES['developpement-applications'].faq, ...SERVICES.saas.faq.slice(0, 2)]),
    out: 'Nos applications et nos SaaS, en détail, sur le site d’Orion Software.',
    cta: { t: 'Un outil métier en tête ?', serif: 'Dessinons-le ensemble.' },
  },
}
