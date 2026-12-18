import { PROJECTS } from '../components/services/servicesData'
import { SITES, SITE_ID } from '../site'
import { SAT_CUR, type SatId } from './data'
import type { L, Sat, SatMap } from './types'

/** Le menu et le pied de page de chaque studio, tirés de son contenu. */
function build(id: SatId, s: Sat): SatMap {
  const name = SITES[id].name
  const svcs: L[] = s.services.map((x) => ({ t: x.t, to: `/expertises/${x.id}` }))
  const pq: L[] = s.audiences.map((a) => ({ t: a.t, to: `/pour-qui/${a.id}` }))
  const rz: L[] = s.projets.map((k) => ({ t: PROJECTS[k].name, to: PROJECTS[k].to }))
  // Orion Studio et les autres studios : leurs pages vivent sur leur propre domaine
  const orion: L[] = [
    { t: 'Orion Web · sites internet', to: '/expertises/site-internet' },
    { t: 'Orion Growth · référencement', to: '/expertises/referencement' },
  ]
  const autres: L[] = (['3d', 'automation', 'software'] as const)
    .filter((x) => x !== id)
    .map((x) => ({ t: SITES[x].name, to: `${SITES[x].url}/` }))
  const studio: L[] = [
    { t: 'Le studio', to: '/le-studio' },
    { t: 'Orion Studio', to: `${SITES.studio.url}/` },
  ]
  return {
    menu: [
      {
        t: 'Services',
        to: svcs[0].to,
        k: name,
        groups: [
          { k: name, links: svcs },
          { k: 'Orion Studio', links: orion, m: 0 },
          { k: 'Nos autres studios', links: autres, m: 0 },
        ],
      },
      { t: 'Pour qui ?', to: '/pour-qui', k: 'Par profil', groups: [{ links: pq }] },
      { t: 'Réalisations', to: '/realisations', k: 'Les projets', groups: [{ links: rz, m: 0 }] },
      { t: 'Le studio', to: '/le-studio', k: 'Paris · partout en France', groups: [{ links: studio }] },
      {
        t: 'Ressources',
        to: '/ressources',
        k: 'Guides et articles',
        groups: [{ links: [{ t: 'Tous les articles', to: '/ressources' }] }],
      },
    ],
    footer: [
      [{ k: name, links: svcs }],
      [{ k: 'Pour qui ?', links: pq }],
      [
        { k: 'Orion Studio', links: orion },
        { k: 'Nos autres studios', links: autres },
      ],
      [
        {
          k: 'Le studio',
          links: [
            { t: 'Le studio', to: '/le-studio' },
            { t: 'Réalisations', to: '/realisations' },
            { t: 'Ressources', to: '/ressources' },
          ],
        },
      ],
    ],
  }
}

/** Le menu et le pied de page du studio construit (null pour Orion Studio). */
export const SAT_MAP: SatMap | null = SAT_CUR && SITE_ID !== 'studio' ? build(SITE_ID, SAT_CUR) : null
