import type React from 'react'
import { articlePath, cardBySlug } from '../../components/articles'
import { PROJECTS } from '../../components/services/servicesData'
import { SITES, SITE_ID } from '../../site'
import { Link } from '../../v2/Link'
import type { Chapter, Project } from '../../v2/shell'
import { Arrow, Hud, Menu, Pied } from '../../v2/shell'
import { sat } from '..'
import type { Tone } from '../types'

/** Les pièces communes des pages des studios (Orion 3D, Orion Automation, Orion Software). */

export const chap = (id: string, name: string, [bg, fg]: Tone): Chapter => ({ id, name, time: '', bg, fg })

/** Le cadre d'une page : la barre du haut, le menu, les chapitres et le pied de page. */
export function Frame({
  CH,
  mobile,
  home,
  children,
}: {
  CH: Chapter[]
  mobile: boolean
  home?: boolean
  children: React.ReactNode
}) {
  const cls = ['lr', mobile && 'lr-m', !home && 'lr-pg', 'sat', `sat-${SITE_ID}`].filter(Boolean).join(' ')
  return (
    <div className={cls} data-chapters={JSON.stringify(CH)}>
      <Hud chapters={CH} />
      <Menu />
      {children}
      <Pied mobile={mobile} />
    </div>
  )
}

/** Les projets du studio, prêts pour l'éventail des réalisations. */
export const projets = (): Project[] => sat().projets.map((k) => PROJECTS[k] as Project)

/** Un en-tête de chapitre : la petite ligne, puis le titre sur deux lignes. */
export function Titre({ k, a, b, p }: { k: string; a: string; b: string; p?: string }) {
  return (
    <div className="sat-tt">
      <span className="lr-k">{k}</span>
      <h2 className="lr-h2">
        {a}
        <span className="serif">{b}</span>
      </h2>
      {p && <p className="sat-tt-p">{p}</p>}
    </div>
  )
}

export type Carte = { t: string; d: string; to: string; k?: string; img?: string }

/** Des cartes à lire : un titre, une phrase, et le lien. Avec une image si elle existe. */
export function Cartes({
  ch,
  k,
  a,
  b,
  p,
  items,
  more,
}: {
  ch: number
  k: string
  a: string
  b: string
  p?: string
  items: Carte[]
  more?: { t: string; to: string }
}) {
  return (
    <section className="lr-ch sat-cards" data-ch={ch}>
      <div className="sat-cards-in">
        <div className="sat-cards-h">
          <Titre k={k} a={a} b={b} p={p} />
          {more && (
            <Link to={more.to} className="lr-link">
              {more.t} <Arrow />
            </Link>
          )}
        </div>
        <div className={items.some((x) => x.img) ? 'lr-cards sat-cg' : 'sat-cg sat-cg-t'}>
          {items.map((x) => (
            <Link to={x.to} className={x.img ? 'lr-card' : 'sat-card'} key={x.to}>
              {x.img && <img src={x.img} alt="" loading="lazy" />}
              {x.k && <span className="lr-card-k">{x.k}</span>}
              <b>{x.t}</b>
              <p>{x.d}</p>
              {!x.img && (
                <span className="sat-card-a">
                  En savoir plus <Arrow />
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Les articles du studio, en cartes. */
export function articles(slugs: string[]): Carte[] {
  return slugs
    .map(cardBySlug)
    .filter((c) => c !== undefined)
    .map((c) => ({ t: c.title, d: '', to: articlePath(c.slug), k: `${c.cat} · ${c.read} min`, img: c.img }))
}

/** Les autres sites d'Orion : Orion Web et Orion Growth sur orion-studio.io, et les deux autres studios. */
export function Autres({ ch }: { ch: number }) {
  const studio = SITES.studio.url
  const all = [
    {
      t: 'Orion Web',
      d: 'Sites vitrines, sites dynamiques, sites concept et boutiques en ligne.',
      to: `${studio}/expertises/site-internet`,
      dom: SITES.studio.domain,
    },
    {
      t: 'Orion Growth',
      d: 'Le référencement : SEO, GEO et SEA, pour être trouvé sur Google et dans les IA.',
      to: `${studio}/expertises/referencement`,
      dom: SITES.studio.domain,
    },
    {
      id: '3d',
      t: 'Orion 3D',
      d: 'Configurateurs 3D, personnalisation de produits et expériences 3D interactives.',
      to: `${SITES['3d'].url}/`,
      dom: SITES['3d'].domain,
    },
    {
      id: 'automation',
      t: 'Orion Automation',
      d: 'Automatisations, outils reliés entre eux et processus métiers.',
      to: `${SITES.automation.url}/`,
      dom: SITES.automation.domain,
    },
    {
      id: 'software',
      t: 'Orion Software',
      d: 'Applications web et logiciels en ligne (SaaS) sur mesure.',
      to: `${SITES.software.url}/`,
      dom: SITES.software.domain,
    },
  ].filter((x) => x.id !== SITE_ID)
  return (
    <section className="lr-ch sat-autres" data-ch={ch}>
      <div className="sat-cards-in">
        <Titre
          k="Nos autres studios"
          a={`${SITES[SITE_ID].name} fait partie`}
          b="d’Orion Studio."
          p="Une seule équipe à Paris, cinq métiers. Le site, le référencement, la 3D, les automatisations et les applications se répondent."
        />
        <div className="sat-autres-g">
          {all.map((x) => (
            <a href={x.to} className="sat-autre" key={x.t}>
              <img className="pxsvg" src="/px/omark-214dbacb.svg" alt="" width={22} height={22} />
              <b>{x.t}</b>
              <p>{x.d}</p>
              <span>
                {x.dom} <i aria-hidden="true">↗</i>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
