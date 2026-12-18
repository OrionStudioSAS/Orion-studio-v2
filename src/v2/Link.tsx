import type { LinkProps } from 'react-router-dom'
import { Link as RouterLink } from 'react-router-dom'
import { hasRoute } from '../routes'
import { ELSEWHERE, IS_STUDIO, SITES, SITE_ID } from '../site'

/**
 * Où mène un lien interne, quel que soit le site construit : une page de ce site reste dans le site,
 * une page confiée à un autre studio part vers son domaine, et le reste appartient à Orion Studio.
 */
export function resolve(to: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(to)) return to
  const path = to.split(/[?#]/)[0]
  const owner = ELSEWHERE[path]
  if (owner) return owner === SITE_ID ? to : SITES[owner].url + to
  if (IS_STUDIO || hasRoute(path)) return to
  return SITES.studio.url + to
}

/** Le lien du site : comme celui de react-router, mais il sait sortir du site quand il le faut. */
export function Link({ to, ...rest }: LinkProps) {
  const href = typeof to === 'string' ? resolve(to) : to
  if (typeof href === 'string' && /^https?:/.test(href)) {
    const { replace: _r, state: _s, preventScrollReset: _p, relative: _rel, reloadDocument: _d, viewTransition: _v, ...a } =
      rest as LinkProps
    return <a href={href} {...(a as React.AnchorHTMLAttributes<HTMLAnchorElement>)} />
  }
  return <RouterLink to={href} {...rest} />
}
