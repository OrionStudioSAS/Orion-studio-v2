import { G, ST, anim, $, $$, split, onWin, onView, goTo, smoothTo } from './core'
import { videoStories } from './localPages'
import { blocks, blocksUI } from './laboPages'

/* ---------- Labo : l'accueil raconté comme une nuit ----------
   Une seule histoire au défilement. Le fond de la page est calculé en continu : chaque chapitre
   donne sa couleur (ou une suite de couleurs), et on passe de l'un à l'autre quand le suivant arrive. */

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const seg = (p, a, b) => clamp((p - a) / (b - a))
const ease = (t) => t * t * (3 - 2 * t)
const pad = (n) => String(n).padStart(2, '0')
const mix = (a, b, t) => G.utils.interpolate(a, b, t)
const along = (cols, p) => {
  const k = clamp(p) * (cols.length - 1),
    i = Math.min(cols.length - 2, Math.floor(k))
  return mix(cols[i], cols[i + 1], ease(k - i))
}

// avancement d'un chapitre : 0 quand il arrive en haut de l'écran, 1 quand il le quitte
function progressOf(el, H) {
  const r = el.getBoundingClientRect(),
    run = r.height - H
  return run > 4 ? clamp(-r.top / run) : clamp((H - r.top) / (r.height + H))
}

/* une image qui passe de gros pixels à nette : level 1 = très pixelisée, 0 = nette */
function pixelCanvas(canvas) {
  const img = new Image(),
    ctx = canvas.getContext('2d'),
    off = document.createElement('canvas'),
    octx = off.getContext('2d')
  let ready = false,
    level = 1,
    last = ''
  img.decoding = 'async'
  img.src = canvas.dataset.src
  const size = () => {
    const r = canvas.getBoundingClientRect(),
      dpr = Math.min(2, devicePixelRatio || 1)
    const w = Math.max(2, Math.round(r.width * dpr)),
      h = Math.max(2, Math.round(r.height * dpr))
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
      last = ''
    }
  }
  const draw = (l = level) => {
    level = l
    if (!ready) return
    const w = canvas.width,
      h = canvas.height,
      block = Math.max(1, Math.round(1 + l * l * 0.07 * w))
    const key = `${w}x${h}:${block}`
    if (key === last) return
    last = key
    // l'image couvre le cadre, calée en haut (comme une capture de page)
    const ir = img.naturalWidth / img.naturalHeight,
      cr = w / h
    let sw = img.naturalWidth,
      sh = img.naturalHeight,
      sx = 0
    if (ir > cr) {
      sw = sh * cr
      sx = (img.naturalWidth - sw) / 2
    } else sh = sw / cr
    const tw = Math.max(1, Math.ceil(w / block)),
      th = Math.max(1, Math.ceil(h / block))
    off.width = tw
    off.height = th
    octx.imageSmoothingEnabled = true
    octx.drawImage(img, sx, 0, sw, sh, 0, 0, tw, th)
    ctx.imageSmoothingEnabled = false
    ctx.clearRect(0, 0, w, h)
    ctx.drawImage(off, 0, 0, tw, th, 0, 0, w, h)
  }
  img.onload = () => {
    ready = true
    size()
    draw()
  }
  return { draw, size }
}

function laboRecit(R, mob) {
  const root = $('.lr', R)
  if (!root) return
  const CH = JSON.parse(root.dataset.chapters),
    secs = $$('.lr-ch', root),
    pix = $$('canvas.lr-px', root).map(pixelCanvas)
  const resize = () => pix.forEach((p) => (p.size(), p.draw()))
  onWin('site:fit', resize)

  // le menu et les boutons marchent aussi sans animation
  const mn = menu(root, mob)
  $$('[data-go]', root).forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault()
      mn.close(true)
      goTo(a.dataset.go)
    }),
  )
  // la vidéo de l'avis : le même lecteur que sur l'accueil
  videoStories(root)
  const top = $('.lr-top', root)
  if (top) top.addEventListener('click', () => smoothTo(0))

  blocksUI(root, anim)

  if (!anim) {
    root.classList.add('static')
    pix.forEach((p) => p.draw(0))
    return
  }

  /* ---------- le fond, la barre du haut et le fil ---------- */
  const hud = {
    n: $('.lr-chap-n', root),
    t: $('.lr-chap-t', root),
    time: $('.lr-time', root),
    fill: $('.lr-rail-f', root),
    orio: $('.lr-rail-o', root),
    rail: $('.lr-rail', root),
  }
  const colorAt = {} // chapitre → (p) => [fond, texte]
  let cur = -1
  const setChapter = (i) => {
    if (i === cur) return
    cur = i
    hud.n.textContent = pad(i + 1)
    hud.t.textContent = CH[i].name
    hud.time.textContent = CH[i].time
    G.fromTo(
      [hud.t, hud.time],
      { yPercent: 70, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.55, ease: 'power3.out', stagger: 0.05, overwrite: true },
    )
  }
  const paint = () => {
    const H = innerHeight
    let i = 0
    secs.forEach((s, k) => {
      if (s.getBoundingClientRect().top <= H * 0.5) i = k
    })
    const at = (k, p) => (colorAt[CH[k].id] ? colorAt[CH[k].id](p) : [CH[k].bg, CH[k].fg])
    let [bg, fg] = at(i, progressOf(secs[i], H))
    const next = secs[i + 1]
    if (next) {
      const t = ease(clamp((H - next.getBoundingClientRect().top) / (H * 0.5)))
      if (t > 0) {
        const [b2, f2] = at(i + 1, 0)
        bg = mix(bg, b2, t)
        fg = mix(fg, f2, t)
      }
    }
    root.style.setProperty('--bg', bg)
    root.style.setProperty('--fg', fg)
    setChapter(i)
    // le fil : Orio descend avec la lecture
    const max = document.documentElement.scrollHeight - H,
      q = max > 0 ? clamp(scrollY / max) : 0
    hud.fill.style.transform = `scaleY(${q})`
    if (hud.rail) hud.orio.style.top = q * hud.rail.offsetHeight + 'px'
  }
  ST.create({ trigger: root, start: 'top top', end: 'bottom bottom', onUpdate: paint, onRefresh: paint })

  // chaque page du labo n'a que certains chapitres : on n'anime que ceux qui sont là
  const has = (c) => !!$(c, root)
  if (has('.lr-ciel')) ciel(root, mob, colorAt)
  if (has('.lr-studio')) studio(root)
  if (has('.lr-offre')) offre(root, mob)
  if (has('.lr-projets')) projets(root, mob, colorAt, pix)
  if (has('.lr-metiers')) metiers(root, mob)
  if (has('.lr-etapes')) etapes(root, mob, colorAt)
  if (has('.lr-avis')) avis(root)
  if (has('.lr-fin')) fin(root)
  blocks(root, mob, colorAt, pix)
  paint()
}

/* ---------- 1. le ciel : on plonge dans Orion, Bételgeuse devient le soleil du studio ---------- */
const IMG = [2688, 1360],
  BETEL = [1395, 210],
  ORION_C = [1540, 370]
function ciel(root, mob, colorAt) {
  const sec = $('.lr-ciel', root),
    st = $('.lr-st', sec),
    sky = $('.lr-sky', sec),
    sun = $('.lr-sun', sec),
    h1 = $('.lr-h1', sec),
    lines = $$('.lr-orion line', sec),
    stars = $$('.lr-orion circle', sec),
    betel = $('.lr-betel', sec)
  const words = split(h1)
  G.from(words, { yPercent: 110, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.06, delay: 0.2 })

  // l'image couvre l'écran ; sur téléphone on la décale pour garder Orion
  let box = { w: 0, h: 0, l: 0, t: 0 }
  const layout = () => {
    const W = st.offsetWidth,
      H = st.offsetHeight,
      A = IMG[0] / IMG[1]
    let w = W,
      h = W / A
    if (h < H) {
      h = H
      w = H * A
    }
    let l = mob ? W * 0.5 - (ORION_C[0] / IMG[0]) * w : (W - w) / 2
    l = clamp(l, W - w, 0)
    const t = (H - h) / 2
    box = { w, h, l, t, W, H }
    Object.assign(sky.style, { width: w + 'px', height: h + 'px', left: l + 'px', top: t + 'px' })
    const ox = (ORION_C[0] / IMG[0]) * w,
      oy = (ORION_C[1] / IMG[1]) * h
    sky.style.transformOrigin = `${ox}px ${oy}px`
    Object.assign(sun.style, {
      left: l + (BETEL[0] / IMG[0]) * w + 'px',
      top: t + (BETEL[1] / IMG[1]) * h + 'px',
    })
  }
  layout()
  onWin('site:fit', layout)

  const zoom = mob ? 2.4 : 2.6
  // ce que fait le zoom : le centre d'Orion vient au milieu de l'écran
  const target = () => ({
    x: box.W / 2 - (box.l + (ORION_C[0] / IMG[0]) * box.w),
    y: box.H * 0.47 - (box.t + (ORION_C[1] / IMG[1]) * box.h),
  })
  // où est Bételgeuse une fois le zoom fait (le soleil part de là)
  const betelAt = (s, tx, ty) => {
    const ox = (ORION_C[0] / IMG[0]) * box.w,
      oy = (ORION_C[1] / IMG[1]) * box.h,
      bx = (BETEL[0] / IMG[0]) * box.w,
      by = (BETEL[1] / IMG[1]) * box.h
    return [box.l + ox + (bx - ox) * s + tx, box.t + oy + (by - oy) * s + ty]
  }

  G.set(lines, { strokeDashoffset: 1 })
  G.set(stars, { opacity: 0, transformOrigin: '50% 50%' })
  const tl = G.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: sec,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.8,
      invalidateOnRefresh: true,
    },
  })
  tl.to(h1, { y: -120, opacity: 0, duration: 0.14, ease: 'power2.in' }, 0)
    .to('.lr-scroll', { opacity: 0, duration: 0.05 }, 0)
    .to(
      sky,
      { x: () => target().x, y: () => target().y, scale: zoom, duration: 0.42, ease: 'power2.inOut' },
      0.04,
    )
    .to('.lr-veil', { opacity: 0.35, duration: 0.3 }, 0.05)
    .to(stars, { opacity: 1, duration: 0.06, stagger: 0.015 }, 0.2)
    .to(lines, { strokeDashoffset: 0, duration: 0.08, stagger: 0.03 }, 0.24)
    .fromTo('.lr-cap-1', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.08 }, 0.22)
    .to('.lr-cap-1', { opacity: 0, y: -30, duration: 0.06 }, 0.46)
    // on ne garde que l'étoile rouge
    .to('.lr-sky-img', { filter: 'brightness(0.35) saturate(0.7)', duration: 0.12 }, 0.5)
    .to([...lines, ...stars.filter((s) => s !== betel)], { opacity: 0.12, duration: 0.1 }, 0.5)
    .to(betel, { scale: 2.6, duration: 0.14, ease: 'power2.out' }, 0.5)
    .fromTo('.lr-cap-2', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.08 }, 0.54)
    .to('.lr-cap-2', { opacity: 0, duration: 0.05 }, 0.74)
    // Bételgeuse grandit jusqu'à remplir l'écran : on est chez le studio
    .fromTo(
      sun,
      { scale: 0, x: 0, y: 0 },
      {
        scale: () => Math.hypot(box.W, box.H) / 18,
        x: () => {
          const t = target(),
            [bx] = betelAt(zoom, t.x, t.y)
          return bx - parseFloat(sun.style.left)
        },
        y: () => {
          const t = target(),
            [, by] = betelAt(zoom, t.x, t.y)
          return by - parseFloat(sun.style.top)
        },
        duration: 0.24,
        ease: 'power2.in',
      },
      0.74,
    )
  colorAt.ciel = (p) => [mix('#08102a', '#ff4d1a', ease(seg(p, 0.9, 0.98))), '#f4f4f1']
}

/* ---------- 2. le studio : le texte s'allume mot à mot, les pixels deviennent des photos ---------- */
function studio(root) {
  const sec = $('.lr-studio', root),
    mani = $('.lr-mani', sec),
    team = $('.lr-team', sec)
  const words = split(mani)
  G.set(words, { opacity: 0.16 })
  G.to(words, {
    opacity: 1,
    ease: 'none',
    stagger: 0.1,
    scrollTrigger: { trigger: mani, start: 'top 78%', end: 'bottom 42%', scrub: true },
  })
  $$('.lr-ip', sec).forEach((ip) =>
    G.from(ip, {
      scale: 0,
      rotation: -12,
      duration: 0.7,
      ease: 'back.out(2)',
      scrollTrigger: { trigger: ip, start: 'top 62%', toggleActions: 'play none none reverse' },
    }),
  )
  const pols = $$('.lr-pol', sec)
  G.fromTo(
    pols,
    { y: 260, rotation: (i) => [-16, 4, 20][i] },
    {
      y: 0,
      rotation: (i) => [-6, 2, 7][i],
      ease: 'none',
      stagger: 0.08,
      scrollTrigger: { trigger: team, start: 'top bottom', end: 'center 60%', scrub: 1 },
    },
  )
  // les avatars en pixels deviennent des photos
  G.to($$('.lr-pol-o', sec), {
    opacity: 1,
    stagger: 0.25,
    ease: 'none',
    scrollTrigger: { trigger: team, start: 'center 62%', end: 'bottom 35%', scrub: true },
  })
}

/* ---------- 3. ce qu'on fait : le site se couche, puis on soulève ses couches une à une ---------- */
function offre(root, mob) {
  const sec = $('.lr-offre', root),
    stk = $('.lr-of-stk', sec),
    lys = $$('.lr-ly', sec),
    items = $$('.lr-of-i', sec),
    idx = $$('.lr-of-idx li', sec),
    n = lys.length,
    S = mob ? 0.52 : 1
  let cur = -1
  const setCur = (i) => {
    if (i === cur) return
    cur = i
    items.forEach((x, k) => x.classList.toggle('on', k === i))
    idx.forEach((x, k) => x.classList.toggle('on', k === i))
    lys.forEach((x, k) => x.classList.toggle('cur', k === i))
  }
  const update = (p) => {
    // 1. le site, vu de face, se couche en vue éclatée
    const tilt = ease(seg(p, 0.03, 0.17)),
      gap = 4 + 36 * tilt
    G.set(stk, {
      rotationX: 56 * tilt,
      rotationZ: -36 * tilt,
      scale: S * (1 - (mob ? 0.34 : 0.24) * tilt),
      y: (mob ? -34 : -10) * tilt,
    })
    // 2. on soulève les couches une à une, avec une pause sur chacune
    const raw = seg(p, 0.2, 0.95) * (n - 1),
      i0 = Math.min(n - 2, Math.floor(raw)),
      k = i0 + ease(seg(raw - i0, 0.28, 0.72))
    lys.forEach((ly, i) => {
      const d = i - k
      if (d < 0) {
        const a = -d
        G.set(ly, { z: a * 460, x: a * 90, y: a * -40, rotationZ: a * 6, opacity: clamp(1 - a * 1.6) })
      } else
        G.set(ly, {
          z: -d * gap,
          x: 0,
          y: 0,
          rotationZ: 0,
          opacity: tilt ? clamp(1 - Math.max(0, d - 3) * 0.3) : 1,
        })
    })
    setCur(Math.min(n - 1, Math.round(k)))
  }
  const prog = { p: 0 }
  G.to(prog, {
    p: 1,
    ease: 'none',
    onUpdate: () => update(prog.p),
    scrollTrigger: {
      trigger: sec,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onRefresh: () => update(prog.p),
    },
  })
  update(0)
}

/* ---------- 4. les réalisations : de côté, chaque projet donne sa couleur au fond ---------- */
function projets(root, mob, colorAt, pix) {
  const sec = $('.lr-projets', root),
    st = $('.lr-st', sec),
    track = $('.lr-track', sec),
    panels = $$('.lr-pj', sec),
    devs = panels.map((p) => $('.lr-pj-dev, .lr-pj-fan', p)),
    names = $('.lr-pj-names', sec),
    count = $('.lr-pj-c b', sec),
    all = $$('canvas.lr-px', root),
    px = panels.map((p) => pix[all.indexOf($('canvas', p))]),
    nWork = +count.parentNode.dataset.n || panels.length,
    n = panels.length
  const bgs = panels.map((p) => p.dataset.bg),
    fgs = panels.map((p) => p.dataset.fg)
  let shown = 0
  // chaque projet marque une pause au centre : on glisse d'un projet au suivant entre 30 % et 70 % du trajet
  const stepOf = (p) => {
    const raw = clamp(p) * (n - 1),
      i = Math.min(n - 2, Math.floor(raw))
    return i + ease(seg(raw - i, 0.3, 0.7))
  }
  const update = (p) => {
    const k = stepOf(p)
    G.set(track, { x: -k * panels[0].offsetWidth })
    G.set(names, { x: -p * Math.max(0, names.scrollWidth - st.offsetWidth) })
    panels.forEach((pl, i) => {
      const d = k - i,
        a = Math.abs(d)
      if (px[i]) px[i].draw(clamp(a * 1.25))
      G.set(devs[i], { rotation: d * -7, scale: 1 - Math.min(a, 1) * 0.14, y: Math.min(a, 1) * 40 })
    })
    const c = Math.round(k)
    if (c !== shown) {
      shown = c
      if (c < nWork) count.textContent = pad(c + 1)
      count.parentNode.classList.toggle('all', c >= nWork)
    }
  }
  const prog = { p: 0 }
  G.to(prog, {
    p: 1,
    ease: 'none',
    onUpdate: () => update(prog.p),
    scrollTrigger: {
      trigger: sec,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onRefresh: () => update(prog.p),
    },
  })
  // le texte suit le fond : sombre sur les fonds clairs, clair sur les fonds sombres
  const light = (c) => {
    const [r, g, b] = G.utils.splitColor(c)
    return 0.299 * r + 0.587 * g + 0.114 * b > 150
  }
  colorAt.projets = (p) => {
    const k = stepOf(p),
      i = Math.min(n - 2, Math.floor(k)),
      bg = mix(bgs[i], bgs[i + 1], k - i)
    return [bg, light(bg) ? '#0e0e0c' : fgs[Math.round(k)] === '#0e0e0c' ? '#f4f4f1' : fgs[Math.round(k)]]
  }
}

/* ---------- 5. les métiers : une constellation qui se relie ---------- */
function metiers(root, mob) {
  const sec = $('.lr-metiers', root),
    st = $('.lr-st', sec),
    canvas = $('.lr-stars', sec),
    lines = $$('.lr-mt-sky line', sec),
    stars = $$('.lr-mt-star', sec),
    items = $$('.lr-mt-i', sec),
    num = $('.lr-mt-n', sec),
    n = stars.length
  // un ciel de petites étoiles qui scintillent et glissent avec la lecture
  const ctx = canvas.getContext('2d'),
    pts = Array.from({ length: 260 }, () => ({
      x: Math.random(),
      y: Math.random() * 1.4,
      r: Math.random() * 1.3 + 0.3,
      s: Math.random() * 0.6 + 0.2,
      t: Math.random() * 6,
    }))
  let prog = 0,
    live = false
  const draw = (time = 0) => {
    const r = canvas.getBoundingClientRect(),
      dpr = Math.min(2, devicePixelRatio || 1),
      w = Math.round(r.width * dpr),
      h = Math.round(r.height * dpr)
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }
    ctx.clearRect(0, 0, w, h)
    for (const p of pts) {
      const y = ((p.y - prog * 0.4 * p.s + 1.4) % 1.4) * h,
        a = 0.35 + 0.65 * Math.abs(Math.sin(time * 0.0012 * p.s + p.t))
      ctx.fillStyle = `rgba(244,244,241,${a * 0.8})`
      const s = p.r * dpr
      ctx.fillRect(Math.round(p.x * w), Math.round(y), s, s)
    }
  }
  const tick = () => live && draw(performance.now())
  G.ticker.add(tick)
  ST.create({ trigger: sec, start: 'top bottom', end: 'bottom top', onToggle: (s) => (live = s.isActive) })

  G.set(lines, { strokeDashoffset: 1 })
  let curI = -1
  const update = (p) => {
    prog = p
    const k = seg(p, 0.06, 0.92) * (n - 1)
    lines.forEach((l, i) => l.style.setProperty('stroke-dashoffset', String(1 - clamp(k - i))))
    const c = Math.round(k)
    stars.forEach((s, i) => {
      s.classList.toggle('lit', i <= k + 0.02)
      s.classList.toggle('cur', i === c)
    })
    if (c !== curI) {
      curI = c
      num.textContent = `${pad(c + 1)} / ${pad(n)}`
      items.forEach((it, i) => it.classList.toggle('on', i === c))
    }
  }
  ST.create({
    trigger: sec,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (s) => update(s.progress),
    onRefresh: (s) => update(s.progress),
  })
  G.fromTo(
    '.lr-mt-sky',
    { scale: 0.85, rotation: -6 },
    {
      scale: 1,
      rotation: 0,
      ease: 'none',
      scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top top', scrub: true },
    },
  )
  void st
}

/* ---------- 6. le lever du jour : Orio marche de drapeau en drapeau ---------- */
function etapes(root, mob, colorAt) {
  const sec = $('.lr-etapes', root),
    st = $('.lr-st', sec),
    svg = $('.lr-hill', sec),
    walk = $('.lr-hill-walk', sec),
    fill = $('.lr-hill-f', sec),
    orio = $('.lr-orio', sec),
    sun = $('.lr-sunrise', sec),
    flags = $$('.lr-flag', sec),
    cards = $$('.lr-et-c', sec),
    [vw, vhh] = svg.getAttribute('viewBox').split(' ').slice(2).map(Number),
    L = walk.getTotalLength(),
    // un drapeau par étape, répartis sur le chemin
    AT = flags.map((_, i) => (i + 0.5) / flags.length),
    // le jour se lève, ou le soleil se couche (pages du labo qui racontent une journée)
    dusk = sec.dataset.sky === 'dusk',
    SKY = ['#070a18', '#231a45', '#6c3561', '#e0805c', '#f6c79a', '#fbf3e6'],
    HILL = dusk
      ? ['#e8d6b8', '#c98a62', '#5b3045', '#1d1430', '#05070f']
      : ['#05070f', '#1d1430', '#5b3045', '#c98a62', '#e8d6b8']
  walk.style.strokeDasharray = L
  // les drapeaux se plantent le long du chemin
  // la colline est collée en bas de la scène, sur toute sa largeur (un SVG n'a pas d'offsetLeft)
  const toStage = (pt) => {
    const w = st.clientWidth,
      h = parseFloat(getComputedStyle(svg).height)
    return [(pt.x / vw) * w, st.clientHeight - h + (pt.y / vhh) * h]
  }
  const placeFlags = () =>
    flags.forEach((f, i) => {
      const [x, y] = toStage(walk.getPointAtLength(AT[i] * L))
      Object.assign(f.style, { left: x + 'px', top: y + 'px' })
    })
  placeFlags()
  onWin('site:fit', placeFlags)

  let curS = -1
  const update = (p) => {
    const w = seg(p, 0.06, 0.94)
    walk.style.strokeDashoffset = String(L * (1 - w))
    const pt = walk.getPointAtLength(w * L),
      ahead = walk.getPointAtLength(Math.min(L, w * L + 4)),
      [x, y] = toStage(pt),
      slope = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI,
      bob = Math.abs(Math.sin(w * 90)) * -8
    G.set(orio, { x, y: y + bob, rotation: slope * 0.6 })
    let s = 0
    AT.forEach((a, i) => {
      flags[i].classList.toggle('on', w >= a - 0.005)
      if (w >= a - 0.005) s = i
    })
    if (s !== curS) {
      curS = s
      cards.forEach((c, i) => c.classList.toggle('on', i === s))
    }
    const rise = ease(seg(p, 0.05, 0.85))
    G.set(sun, { yPercent: -150 * (dusk ? 1 - rise : rise) })
    fill.style.fill = along(HILL, p)
  }
  ST.create({
    trigger: sec,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (s) => update(s.progress),
    onRefresh: (s) => (placeFlags(), update(s.progress)),
  })
  colorAt.etapes = (p) =>
    dusk
      ? [along([...SKY].reverse(), p), mix('#0e0e0c', '#f4f4f1', ease(seg(p, 0.2, 0.34)))]
      : [along(SKY, p), mix('#f4f4f1', '#0e0e0c', ease(seg(p, 0.66, 0.8)))]
  void mob
}

/* ---------- 7. l'avis : la phrase s'allume ---------- */
function avis(root) {
  const sec = $('.lr-avis', root),
    q = $('.lr-q', sec)
  const words = split(q)
  G.set(words, { opacity: 0.14 })
  G.to(words, {
    opacity: 1,
    ease: 'none',
    stagger: 0.1,
    scrollTrigger: { trigger: q, start: 'top 75%', end: 'bottom 45%', scrub: true },
  })
  const score = $('.lr-score', sec)
  G.set(score, { opacity: 0, scale: 0.6 })
  onView(score, () => G.to(score, { opacity: 1, scale: 1, duration: 0.9, ease: 'back.out(2)' }), 'top 80%')
}

/* ---------- 8. la nuit revient ---------- */
function fin(root) {
  const sec = $('.lr-fin', root),
    h = $('.lr-fin-h', sec)
  const words = split(h)
  G.set(words, { yPercent: 110 })
  onView(h, () => G.to(words, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.06 }), 'top 80%')
  G.fromTo(
    '.lr-fin-img',
    { scale: 1.25, opacity: 0 },
    {
      scale: 1,
      opacity: 0.55,
      ease: 'none',
      scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom bottom', scrub: true },
    },
  )
}

export { laboRecit }

/* ---------- le menu : un ciel qui s'ouvre depuis le bouton ---------- */
function starfield(canvas) {
  const ctx = canvas.getContext('2d')
  let stars = [],
    on = false
  const size = () => {
    const r = canvas.getBoundingClientRect(),
      dpr = Math.min(2, devicePixelRatio || 1)
    canvas.width = Math.max(2, r.width * dpr)
    canvas.height = Math.max(2, r.height * dpr)
    const N = Math.round((r.width * r.height) / 2600)
    stars = Array.from({ length: N }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      s: (Math.random() < 0.08 ? 2.4 : 1.2) * dpr,
      p: Math.random() * Math.PI * 2,
      v: 0.6 + Math.random() * 1.6,
    }))
  }
  const draw = (t) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    stars.forEach((s) => {
      ctx.globalAlpha = 0.25 + 0.75 * Math.abs(Math.sin(s.p + t * s.v))
      ctx.fillStyle = '#f4f4f1'
      ctx.fillRect(s.x, s.y - ((t * 6 * s.v) % canvas.height), s.s, s.s)
      ctx.fillRect(s.x, s.y - ((t * 6 * s.v) % canvas.height) + canvas.height, s.s, s.s)
    })
  }
  const tick = (t) => draw(t)
  return {
    start() {
      if (on) return
      on = true
      size()
      draw(0)
      if (anim) G.ticker.add(tick)
    },
    stop() {
      on = false
      G.ticker.remove(tick)
    },
  }
}

function menu(root, mob) {
  const btn = $('.lr-mbtn', root),
    mn = $('.lr-menu', root)
  if (!btn || !mn) return { close() {} }
  const links = $$('.lr-mn-a', mn),
    subs = $$('.lr-mn-sub', mn),
    foot = $('.lr-mn-foot', mn),
    orio = $('.lr-mn-orio', mn),
    sky = starfield($('.lr-mn-stars', mn))
  // chaque lettre des grandes entrées : elle monte à l'ouverture, elle roule au survol
  links.forEach((a) => {
    const w = $('.lr-mn-w', a),
      txt = w.textContent
    a.setAttribute('aria-label', txt)
    w.textContent = ''
    ;[...txt].forEach((c, i) => {
      const s = document.createElement('span')
      s.className = 'mc'
      s.setAttribute('aria-hidden', 'true')
      s.textContent = c === ' ' ? '\u00a0' : c
      s.style.setProperty('--c', i)
      w.append(s)
    })
  })
  const chars = $$('.mc', mn)
  let open = false,
    active = 0,
    at = '100% 0%'
  const subIn = (i) => {
    const el = subs[i]
    if (!anim || !el) return
    G.fromTo(
      $$('.lr-k, .lr-mn-gk, .lr-mn-g a, .lr-link', el),
      { y: 22, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.018, overwrite: true },
    )
  }
  const setActive = (i) => {
    if (i === active) return
    active = i
    links.forEach((a, k) => a.classList.toggle('on', k === i))
    subs.forEach((s, k) => s.classList.toggle('on', k === i))
    subIn(i)
  }
  links.forEach((a, i) => {
    // au doigt, un appui simule aussi le survol : on ne s'en sert qu'à la souris
    if (!mob) {
      a.addEventListener('mouseenter', () => setActive(i))
      a.addEventListener('focus', () => setActive(i))
    }
    // au doigt : un premier appui montre le détail, le second ouvre la page
    a.addEventListener('click', (e) => {
      if (mob && active !== i) {
        e.preventDefault()
        e.stopImmediatePropagation()
        setActive(i)
      }
    })
  })
  // la page ne défile plus sous le menu ; on ne touche pas à l'overflow, qui casserait la barre collante
  const stop = (e) => {
    if (e.target.closest && e.target.closest('.lr-mn-sub')) return
    e.preventDefault()
    e.stopPropagation()
  }
  const lock = (v) => {
    const f = v ? addEventListener : removeEventListener
    f('wheel', stop, { capture: true, passive: false })
    f('touchmove', stop, { capture: true, passive: false })
  }
  const show = () => {
    open = true
    mn.hidden = false
    root.classList.add('mn-open')
    btn.setAttribute('aria-expanded', 'true')
    lock(true)
    sky.start()
    const r = btn.getBoundingClientRect(),
      m = mn.getBoundingClientRect()
    at = `${(((r.left + r.width / 2 - m.left) / m.width) * 100).toFixed(1)}% ${(((r.top + r.height / 2 - m.top) / m.height) * 100).toFixed(1)}%`
    mn.classList.remove('ready')
    if (!anim) {
      mn.classList.add('ready')
      return
    }
    // tout le contenu attend le cercle : rien ne se montre avant que le menu soit ouvert
    G.set($$('.lr-k, .lr-mn-gk, .lr-mn-g a, .lr-link', subs[active]), { opacity: 0 })
    G.set([...chars, foot, orio], { opacity: 0 })
    G.timeline({ onComplete: () => mn.classList.add('ready') })
      .fromTo(
        mn,
        { clipPath: `circle(0% at ${at})` },
        { clipPath: `circle(150% at ${at})`, duration: 1.05, ease: 'expo.inOut' },
      )
      .fromTo(
        chars,
        { yPercent: 120, rotationX: -80, opacity: 0 },
        {
          yPercent: 0,
          rotationX: 0,
          opacity: 1,
          duration: 1,
          ease: 'expo.out',
          stagger: 0.012,
          clearProps: 'transform',
        },
        0.62,
      )
      .fromTo(
        $$('.lr-mn-a em, .lr-mn-star', mn),
        { opacity: 0, scale: 0.3 },
        { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2.4)', stagger: 0.05 },
        0.8,
      )
      .add(() => subIn(active), 0.8)
      .fromTo(foot, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, 0.9)
      .fromTo(
        orio,
        { x: -160, rotation: -30, opacity: 0 },
        { x: 0, rotation: 0, opacity: 1, duration: 1.1, ease: 'back.out(1.5)' },
        0.95,
      )
    links[active].focus({ preventScroll: true })
  }
  const close = (instant) => {
    if (!open) return
    open = false
    root.classList.remove('mn-open')
    btn.setAttribute('aria-expanded', 'false')
    lock(false)
    const done = () => {
      mn.hidden = true
      sky.stop()
      G.set([...chars, foot, orio, ...subs], { clearProps: 'opacity,transform' })
      G.set(mn, { clearProps: 'clipPath' })
    }
    if (instant || !anim) return done()
    mn.classList.remove('ready')
    G.timeline({ onComplete: done })
      .to(
        [...$$('.lr-mn-a', mn), ...subs, foot],
        { y: -30, opacity: 0, duration: 0.35, ease: 'power2.in' },
        0,
      )
      .to(mn, { clipPath: `circle(0% at ${at})`, duration: 0.75, ease: 'expo.inOut' }, 0.12)
      .set($$('.lr-mn-a', mn), { clearProps: 'opacity,transform' })
    btn.focus({ preventScroll: true })
  }
  btn.addEventListener('click', () => (open ? close() : show()))
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) close()
  })
  // un lien du menu : on change de page, le menu disparaît tout de suite
  $$('a[href]', mn).forEach((a) => a.addEventListener('click', () => close(true)))
  return { close }
}
