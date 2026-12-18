import { SAT_CUR } from './data'
import type { Sat } from './types'

/** Le contenu du studio qu'on construit (null pour Orion Studio). */
export const SAT_OR_NULL: Sat | null = SAT_CUR

/** Dans une page de studio : son contenu, qui existe forcément. */
export function sat(): Sat {
  if (!SAT_OR_NULL) throw new Error('Cette page n’existe que sur les sites des studios.')
  return SAT_OR_NULL
}

/** Les pages des études de cas, par projet (les mêmes que sur Orion Studio). */
export const CASE_VIEW: Record<string, string> = {
  standing: 'standing',
  chateau: 'chateau-larc',
  moulin: 'moulin-de-balme',
  entrepreneurs: 'entrepreneurs-du-vexin',
  admin: 'orion-admin',
}
