import { LeStudio } from './LeStudio'
import { TpePme } from './TpePme'
import { Vitrine } from './Vitrine'

const PAGES = { vitrine: Vitrine, studio: LeStudio, 'tpe-pme': TpePme }

/** Les pages de test du labo, version mobile. */
export function page(id: keyof typeof PAGES) {
  const P = PAGES[id]
  return () => <P mobile />
}
