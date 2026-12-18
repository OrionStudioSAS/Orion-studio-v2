import type { Sat } from '../types'
import { AUTOMATION } from './automation'
import { D3 } from './d3'
import { SOFTWARE } from './software'

export type SatId = '3d' | 'automation' | 'software'

// VITE_SITE est remplacé par sa valeur au build : seul le contenu du studio construit reste dans le code livré
const V = import.meta.env.VITE_SITE
/** Le contenu du studio qu'on construit (null pour Orion Studio). */
export const SAT_CUR: Sat | null =
  V === '3d' ? D3 : V === 'automation' ? AUTOMATION : V === 'software' ? SOFTWARE : null
