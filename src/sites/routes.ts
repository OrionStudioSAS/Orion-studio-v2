import type { ComponentType } from 'react'
import type { SiteRoute } from '../routes'
import { CASE_VIEW } from '.'
import { SAT_CUR } from './data'
import { PROJECTS } from '../components/services/servicesData'

type Load = (mobile: boolean) => Promise<ComponentType>
const R = (view: string, path: string, load: Load): SiteRoute => ({
  view,
  path,
  wrap: 'view v-pg',
  Desktop: () => load(false),
  Mobile: () => load(true),
})

/** Les pages d'un studio : accueil, expertises, réalisations, pour qui, studio, ressources. */
export function SATELLITE_ROUTES(): SiteRoute[] {
  const s = SAT_CUR
  if (!s) return []
  return [
    R('accueil', '/', (m) => import('./pages/Home').then((x) => x.page(m))),
    ...s.services.map((v) =>
      R(v.id, `/expertises/${v.id}`, (m) => import('./pages/Service').then((x) => x.page(v.id, m))),
    ),
    R('realisations', '/realisations', (m) => import('./pages/Index').then((x) => x.realisations(m))),
    ...s.projets.map((k) => {
      const view = CASE_VIEW[k]
      return k === 'admin'
        ? R(view, PROJECTS[k].to, (m) => import('../v2/Pages').then((x) => x.page('orion-admin', m)))
        : R(view, PROJECTS[k].to, (m) => import('../v2/Realisation').then((x) => x.realisation(view, m)))
    }),
    R('secteurs', '/pour-qui', (m) => import('./pages/Index').then((x) => x.pourQui(m))),
    ...s.audiences.map((a) =>
      R(a.id, `/pour-qui/${a.id}`, (m) => import('./pages/Audience').then((x) => x.page(a.id, m))),
    ),
    R('studio', '/le-studio', (m) => import('./pages/Studio').then((x) => x.page(m))),
    R('ressources', '/ressources', (m) => import('./pages/Index').then((x) => x.ressources(m))),
    ...s.articles.map((slug) =>
      R(slug, `/ressources/${slug}`, (m) => import('../v2/Article').then((x) => x.article(slug, m))),
    ),
    R('mentions-legales', '/mentions-legales', (m) => import('../v2/Pages').then((x) => x.page('mentions-legales', m))),
    R('confidentialite', '/confidentialite', (m) => import('../v2/Pages').then((x) => x.page('confidentialite', m))),
    R('404', '*', (m) => import('../v2/Pages').then((x) => x.page('404', m))),
  ]
}
