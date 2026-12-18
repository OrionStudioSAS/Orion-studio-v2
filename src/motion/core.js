import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

import { go } from './nav'
import { PJ } from './projectModal'

gsap.registerPlugin(ScrollTrigger)
// sur mobile, la barre d'adresse qui apparaît ou disparaît au défilement change la hauteur de la fenêtre :
// on ne recalcule pas les déclencheurs pour ça (sinon la page saute)
ScrollTrigger.config({ ignoreMobileResize: true })

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches
const G = gsap,
  ST = ScrollTrigger
const anim = !RM
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)]
const NBSP = '\u202f'
const isMob = () => matchMedia('(max-width: 819px)').matches
// Une seule page, et une seule version (desktop ou mobile), est montée à la fois.
const root = () => $('.view .site-m, .view .site-d')
const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

/* ---------- écouteurs globaux liés à la page en cours (retirés quand elle se démonte) ---------- */
let pageAC = new AbortController()
const onWin = (type, fn, opts = {}) => addEventListener(type, fn, { ...opts, signal: pageAC.signal })
/** Le signal de la page en cours : il se déclenche quand elle se démonte (pour libérer la 3D, par exemple). */
const pageSignal = () => pageAC.signal
const pageTimers = new Set()
const pageEvery = (fn, ms) => {
  const id = setInterval(fn, ms)
  pageTimers.add(id)
  return id
}
const pageAfter = (fn, ms) => {
  const id = setTimeout(() => {
    pageTimers.delete(id)
    fn()
  }, ms)
  pageTimers.add(id)
  return id
}
const pageClear = (id) => {
  clearTimeout(id)
  pageTimers.delete(id)
}
const resetPageScope = () => {
  pageAC.abort()
  pageAC = new AbortController()
  pageTimers.forEach(pageClear)
}

/* ---------- mise à l'échelle ---------- */
// Hauteur d'écran « stable » : elle ne suit que les vrais changements de taille (largeur, rotation),
// pas la barre d'adresse mobile qui se montre et se cache pendant le défilement.
let lastW = 0,
  stableH = 0,
  largeH = 0
const vh = () => stableH || innerHeight
// la hauteur de l'écran quand la barre du navigateur est cachée (100lvh), mesurée une fois par largeur
const measureLarge = () => {
  const p = document.createElement('div')
  p.style.cssText = 'position:fixed;top:0;left:0;width:0;height:100lvh;visibility:hidden;pointer-events:none'
  document.body.append(p)
  const h = p.offsetHeight
  p.remove()
  return h || innerHeight
}
function fit() {
  const w = document.body.clientWidth
  if (w !== lastW || !stableH) {
    lastW = w
    stableH = innerHeight
    largeH = Math.max(stableH, measureLarge())
  }
  const apply = (el, base) => {
    const z = w / base
    el.style.zoom = z
    // hauteur de l'écran dans l'échelle de la maquette, pour les sections qui restent à l'écran
    el.style.setProperty('--zvh', stableH / z + 'px')
    // ce que la barre du navigateur découvre en se cachant : les scènes collées le couvrent aussi
    el.style.setProperty('--zext', (largeH - stableH) / z + 'px')
  }
  $$('.site-d').forEach((d) => apply(d, 1440))
  $$('.site-m').forEach((m) => apply(m, 390))
  dispatchEvent(new Event('site:fit'))
}

/* ---------- défilement fluide (molette et trackpad ; au doigt, le défilement natif reste) ---------- */
let lenis = null
function initSmooth() {
  if (RM || lenis) return
  lenis = new Lenis({
    autoRaf: false,
    lerp: 0.11,
    allowNestedScroll: true,
    // fenêtre verrouillée (pop-up, menu, lecteur) : on ne touche à rien
    virtualScroll: () => document.documentElement.style.overflow !== 'hidden',
  })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
}
/** Défile en douceur jusqu'à une position. */
function smoothTo(top) {
  if (lenis) lenis.scrollTo(top, { duration: 1.1, force: true })
  else scrollTo({ top, behavior: RM ? 'auto' : 'smooth' })
}
/** Saute à une position sans animation (changement de page, retour navigateur). */
function jumpTo(top) {
  if (lenis) {
    lenis.resize()
    lenis.scrollTo(top, { immediate: true, force: true })
  } else scrollTo({ top, behavior: 'instant' })
}

/* ---------- aides ---------- */
function split(el) {
  if (!el) return []
  if (!el.dataset.split) {
    el.dataset.split = 1
    const walk = (n) =>
      [...n.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const parts = c.textContent.split(/( +)/),
            f = document.createDocumentFragment()
          parts.forEach((p) => {
            if (!p) return
            if (/^ +$/.test(p)) {
              f.append(document.createTextNode(p))
              return
            }
            const w = document.createElement('span'),
              i = document.createElement('span')
            w.className = 'w'
            i.className = 'wi'
            i.textContent = p
            w.append(i)
            f.append(w)
          })
          c.replaceWith(f)
        } else if (
          c.nodeType === 1 &&
          !/^(img|svg|br|i)$/i.test(c.tagName) &&
          !c.classList.contains('mf-ui') &&
          !c.classList.contains('caret') &&
          !c.classList.contains('kbd')
        )
          walk(c)
      })
    walk(el)
  }
  return $$('.wi', el)
}
const onView = (trigger, fn, start = 'top 86%') =>
  anim && trigger && ST.create({ trigger, start, once: true, onEnter: fn })
function rise(el, start) {
  if (!anim || !el) return
  const words = split(el)
  G.set(words, { yPercent: 110 })
  onView(el, () => G.to(words, { yPercent: 0, duration: 1.05, ease: 'expo.out', stagger: 0.045 }), start)
}
function up(targets, trigger, o = {}) {
  targets = (Array.isArray(targets) ? targets : [...(targets || [])]).filter(Boolean)
  if (!anim || !targets.length) return
  G.set(targets, { y: o.y ?? 40, x: o.x ?? 0, opacity: 0 })
  onView(
    trigger || targets[0],
    () =>
      G.to(targets, {
        y: 0,
        x: 0,
        opacity: 1,
        duration: o.d ?? 0.95,
        ease: 'power3.out',
        stagger: o.s ?? 0.08,
        delay: o.delay ?? 0,
      }),
    o.start,
  )
}
function pixelate(el, color, cell = 24, dur = 1.1, delay = 0, box = {}) {
  if (!anim || !el) return
  const c = document.createElement('canvas')
  c.className = 'pxv'
  const w = box.w || el.offsetWidth,
    h = box.h || el.offsetHeight
  if (box.h) c.style.height = h + 'px'
  const dpr = Math.min(2, devicePixelRatio || 1)
  c.width = w * dpr
  c.height = h * dpr
  el.append(c)
  const x = c.getContext('2d')
  x.scale(dpr, dpr)
  const cols = Math.ceil(w / cell),
    rows = Math.ceil(h / cell),
    cells = []
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) cells.push([i, j, Math.random() * 0.7 + (j / rows) * 0.3])
  const draw = (p) => {
    x.clearRect(0, 0, w, h)
    x.fillStyle = color
    for (const [i, j, t] of cells) if (t > p) x.fillRect(i * cell, j * cell, cell + 0.5, cell + 0.5)
  }
  draw(0)
  const s = { p: 0 }
  G.to(s, {
    p: 1,
    duration: dur,
    delay,
    ease: 'power1.inOut',
    onUpdate: () => draw(s.p),
    onComplete: () => c.remove(),
  })
}
function typeIn(el, text, speed = 0.032) {
  if (!el) return
  let tn = [...el.childNodes].find((n) => n.nodeType === 3)
  if (!tn) {
    tn = document.createTextNode('')
    el.prepend(tn)
  }
  if (!anim) {
    tn.textContent = text
    return
  }
  if (el._tw) el._tw.kill()
  const o = { n: 0 }
  el._tw = G.to(o, {
    n: text.length,
    duration: text.length * speed,
    ease: 'none',
    onUpdate: () => {
      tn.textContent = text.slice(0, Math.round(o.n))
    },
  })
}
function swapIcon(h) {
  const s = h && h.querySelector('svg.plus')
  if (!s) return
  const pm = document.createElement('span')
  pm.className = 'pm'
  pm.innerHTML = '<i></i><i></i>'
  s.replaceWith(pm)
}
const local = (el, e) => {
  const r = el.getBoundingClientRect(),
    k = el.offsetWidth / r.width
  return { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k, w: el.offsetWidth, h: el.offsetHeight }
}
function goTo(where) {
  if (where === 'cta') {
    PJ.open()
    return
  }
  if (where === 'work') {
    go('realisations')
    return
  }
  if (where === 'hero' && !$('.ch2-comp, .mo-comp', root())) {
    go('accueil', () => goTo('hero'))
    return
  }
  const R = root()
  const el =
    where === 'cta'
      ? $('.cta, .mo-cta', R)
      : where === 'work'
        ? $('#d-work, #m-work', R)
        : $('.hero-media, .mo-media', R)
  if (!el) return
  const top = el.getBoundingClientRect().top + scrollY - (where === 'hero' ? 40 : 70)
  smoothTo(top)
  if (where === 'hero') {
    const c = $('.ch2-comp, .mo-comp', R)
    if (c && anim)
      G.fromTo(
        c,
        { boxShadow: '0 0 0 0 rgba(255,77,26,.9)' },
        { boxShadow: '0 0 0 14px rgba(255,77,26,0)', duration: 1.2, delay: 0.6, clearProps: 'boxShadow' },
      )
  }
}

export {
  vh,
  NBSP,
  RM,
  FINE,
  G,
  ST,
  anim,
  $,
  $$,
  isMob,
  root,
  esc,
  onWin,
  initSmooth,
  smoothTo,
  jumpTo,
  pageEvery,
  pageAfter,
  pageClear,
  resetPageScope,
  pageSignal,
  fit,
  split,
  onView,
  rise,
  up,
  pixelate,
  typeIn,
  swapIcon,
  local,
  goTo,
}
