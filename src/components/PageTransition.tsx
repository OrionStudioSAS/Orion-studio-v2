import { useEffect, useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { useLocation, useNavigationType, type Location } from 'react-router-dom'
import { jumpTo, smoothTo } from '../motion/core'
import { runPendingAfter } from '../motion/nav'
import { findRoute, isMobileViewport, loadPage, pageId } from '../pageLoader'

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const EASE = 'cubic-bezier(0.76, 0, 0.24, 1)'
const COL_MS = 400
const ECART = 20 // décalage d'une colonne à l'autre
const SUIT = 50 // la nuit suit l'orange
const VU_MS = 200 // le temps minimum sous la nuit, pour voir passer l'étoile filante
const FILE_MS = 480 // la traversée de l'étoile filante

// Orion, à peu près comme dans le ciel : Bételgeuse, Bellatrix, la ceinture (Alnitak, Alnilam, Mintaka), Saïph, Rigel
const ORION: [number, number][] = [
  [0.22, 0.12],
  [0.7, 0.2],
  [0.4, 0.52],
  [0.48, 0.48],
  [0.56, 0.44],
  [0.28, 0.9],
  [0.8, 0.84],
]
const TRAITS: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 4],
  [2, 3],
  [3, 4],
  [2, 5],
  [4, 6],
]

/**
 * Le passage de nuit : des colonnes orange, puis de nuit, tombent l'une après l'autre ;
 * sur la nuit, le ciel s'allume, Orion se trace et une étoile filante traverse l'écran.
 * La nouvelle page prend la place de l'ancienne à l'abri, puis les colonnes continuent leur chute et la découvrent.
 * Si le fichier de la page n'est pas encore arrivé (`ready`), le ciel reste affiché en l'attendant.
 */
function passage(ready: Promise<unknown>, onCovered: () => void, onDone: () => void) {
  const w = innerWidth
  const h = innerHeight
  const n = w < 820 ? 4 : 6
  const box = document.createElement('div')
  box.className = 'pg-nuit'
  const cols = (cls: string) =>
    Array.from({ length: n }, (_, i) => {
      const c = document.createElement('i')
      c.className = cls
      c.style.left = `${(i * 100) / n}%`
      c.style.width = `${100 / n + 0.2}%`
      box.append(c)
      return c
    })
  const oranges = cols('pg-col pg-or')
  const nuits = cols('pg-col')
  const ciel = document.createElement('canvas')
  ciel.className = 'pg-ciel'
  box.append(ciel)
  document.body.append(box)

  // le ciel : des étoiles qui scintillent et Orion qui se trace, à droite de l'écran
  const dpr = Math.min(2, devicePixelRatio || 1)
  ciel.width = w * dpr
  ciel.height = h * dpr
  const ctx = ciel.getContext('2d')!
  ctx.scale(dpr, dpr)
  const astres = Array.from({ length: Math.round((w * h) / 9000) }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    s: Math.random() < 0.25 ? 2 : 1,
    a: 0.4 + Math.random() * 0.55,
    f: 0.6 + Math.random() * 2.4,
    o: Math.random() * 6.3,
  }))
  const S = Math.min(w * (n === 4 ? 0.9 : 0.46), h * 0.78)
  const ox = n === 4 ? (w - S) / 2 : w - S - w * 0.07
  const oy = n === 4 ? h * 0.1 : (h - S) / 2
  const pts = ORION.map(([x, y]) => [ox + x * S, oy + y * S])
  // l'étoile filante : elle part du haut à gauche et file vers le bas à droite, en légère pente
  const fx = w * (0.04 + Math.random() * 0.12)
  const fy = h * (0.08 + Math.random() * 0.14)
  const fl = Math.hypot(w, h) * 0.75
  const fa = (18 + Math.random() * 10) * (Math.PI / 180)
  const queue = Math.max(200, w * 0.26)
  const t0 = performance.now() + COL_MS * 0.7
  let vivant = true
  const ciel1 = (now: number) => {
    if (!vivant) return
    const t = (now - t0) / 1000
    ctx.clearRect(0, 0, w, h)
    for (const a of astres) {
      ctx.globalAlpha = a.a * (0.55 + 0.45 * Math.sin(t * a.f + a.o))
      ctx.fillStyle = '#fff'
      ctx.fillRect(a.x, a.y, a.s, a.s)
    }
    // les traits d'Orion, l'un après l'autre
    const p = Math.max(0, Math.min(1, t / 0.4)) * TRAITS.length
    ctx.strokeStyle = '#fff'
    ctx.lineWidth = 1
    ctx.globalAlpha = 0.45
    ctx.beginPath()
    TRAITS.forEach(([i, j], k) => {
      const q = Math.max(0, Math.min(1, p - k))
      if (!q) return
      const [x1, y1] = pts[i]
      const [x2, y2] = pts[j]
      ctx.moveTo(x1, y1)
      ctx.lineTo(x1 + (x2 - x1) * q, y1 + (y2 - y1) * q)
    })
    ctx.stroke()
    pts.forEach(([x, y], i) => {
      const on = Math.max(0, Math.min(1, t * 14 - i * 0.9))
      if (!on) return
      ctx.globalAlpha = on
      ctx.fillStyle = i === 0 ? '#FF4D1A' : '#fff' // Bételgeuse, la géante rouge
      const s = i === 0 || i === 6 ? 4 : 3
      ctx.fillRect(x - s / 2, y - s / 2, s, s)
    })
    // l'étoile filante : une tête vive, une traînée qui s'efface, elle s'éteint en fin de course
    const f = Math.max(0, Math.min(1, (now - t0 - 60) / FILE_MS))
    if (f > 0 && f < 1) {
      const e = 1 - Math.pow(1 - f, 3)
      const hx = fx + Math.cos(fa) * fl * e
      const hy = fy + Math.sin(fa) * fl * e
      const lq = queue * Math.min(1, f * 3) * (1 - f * 0.4)
      const tx = hx - Math.cos(fa) * lq
      const ty = hy - Math.sin(fa) * lq
      const vie = f < 0.75 ? 1 : 1 - (f - 0.75) / 0.25
      const g = ctx.createLinearGradient(tx, ty, hx, hy)
      g.addColorStop(0, 'rgba(255, 77, 26, 0)')
      g.addColorStop(0.6, 'rgba(255, 140, 90, 0.45)')
      g.addColorStop(1, 'rgba(255, 255, 255, 1)')
      ctx.globalAlpha = vie
      ctx.strokeStyle = g
      ctx.lineCap = 'round'
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.moveTo(tx, ty)
      ctx.lineTo(hx, hy)
      ctx.stroke()
      const halo = ctx.createRadialGradient(hx, hy, 0, hx, hy, 12)
      halo.addColorStop(0, 'rgba(255, 255, 255, 0.9)')
      halo.addColorStop(0.35, 'rgba(255, 170, 130, 0.35)')
      halo.addColorStop(1, 'rgba(255, 77, 26, 0)')
      ctx.fillStyle = halo
      ctx.fillRect(hx - 12, hy - 12, 24, 24)
    }
    ctx.globalAlpha = 1
    requestAnimationFrame(ciel1)
  }
  requestAnimationFrame(ciel1)

  const tomber = (els: HTMLElement[], de: string, a: string, retard: number, sens: 1 | -1) =>
    Promise.all(
      els.map(
        (c, i) =>
          c.animate([{ transform: de }, { transform: a }], {
            duration: COL_MS,
            delay: retard + (sens > 0 ? i : n - 1 - i) * ECART,
            easing: EASE,
            fill: 'forwards',
          }).finished,
      ),
    )

  const debut = performance.now()
  tomber(oranges, 'translateY(-101%)', 'translateY(0)', 0, 1)
  const couvert = tomber(nuits, 'translateY(-101%)', 'translateY(0)', SUIT, 1)
  const apparait = { duration: 260, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', fill: 'forwards' as const }
  ciel.animate([{ opacity: 0 }, { opacity: 1 }], { ...apparait, delay: COL_MS * 0.7 })

  couvert.then(() => {
    ready.finally(() => {
      onCovered()
      const reste = Math.max(0, debut + COL_MS + SUIT + ECART * n + VU_MS - performance.now())
      setTimeout(() => {
        const sort = { duration: 200, easing: 'cubic-bezier(0.7, 0, 0.84, 0)', fill: 'forwards' as const }
        ciel.animate([{ opacity: 1 }, { opacity: 0 }], sort)
        // les colonnes continuent leur chute : la nuit d'abord, l'orange derrière
        tomber(nuits, 'translateY(0)', 'translateY(101%)', 0, 1)
        tomber(oranges, 'translateY(0)', 'translateY(101%)', SUIT, 1).then(() => {
          vivant = false
          box.remove()
          onDone()
        })
      }, reste)
    })
  })
}

/** Affiche la page courante et orchestre le changement de page (l'adresse change aussitôt, l'affichage sous le rideau). */
export function PageTransition({ children }: { children: (location: Location) => ReactNode }) {
  const location = useLocation()
  const navigationType = useNavigationType()
  const [shown, setShown] = useState(location)

  const shownRef = useRef(location)
  const latestRef = useRef(location)
  const typeRef = useRef(navigationType)
  const busyRef = useRef(false)
  const scrollByKey = useRef(new Map<string, number>())
  latestRef.current = location
  typeRef.current = navigationType

  useEffect(() => {
    const swap = () => {
      scrollByKey.current.set(shownRef.current.key, scrollY)
      const next = latestRef.current
      shownRef.current = next
      flushSync(() => setShown(next))
      // Retour / avance du navigateur : on retrouve l'endroit où l'on était
      const top = typeRef.current === 'POP' ? (scrollByKey.current.get(next.key) ?? 0) : 0
      jumpTo(top)
      setTimeout(runPendingAfter, 80)
    }
    const run = () => {
      if (busyRef.current) return
      if (pageId(latestRef.current) === pageId(shownRef.current)) return
      const route = findRoute(latestRef.current.pathname)
      const ready = loadPage(route, isMobileViewport())
      if (reducedMotion()) {
        ready.finally(swap)
        return
      }
      busyRef.current = true
      passage(ready, swap, () => {
        busyRef.current = false
        run() // une autre page a été demandée pendant le rideau
      })
    }

    if (pageId(location) === pageId(shownRef.current)) {
      // Lien vers la page déjà affichée : retour en haut
      if (location.key !== shownRef.current.key && !busyRef.current) {
        shownRef.current = location
        smoothTo(0)
        runPendingAfter()
      }
      return
    }
    run()
  }, [location])

  return <>{children(shown)}</>
}
