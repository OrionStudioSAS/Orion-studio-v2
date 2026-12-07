import { G, ST, $, $$, split, onView, smoothTo } from './core'
import { crewAnim, doggyInit } from './studio'

/* ---------- Labo : les blocs des pages refaites (site vitrine, studio, TPE & PME) ----------
   Chaque bloc se raconte au défilement, avec les mêmes gestes que l'accueil du labo :
   une scène qui s'ouvre, une phrase qui s'allume, des cartes qui s'empilent, un site qui se monte. */

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const seg = (p, a, b) => clamp((p - a) / (b - a))
const ease = (t) => t * t * (3 - 2 * t)

// un bloc qui reste à l'écran : p va de 0 (il arrive en haut) à 1 (il s'en va)
const scrub = (sec, update) => {
  ST.create({
    trigger: sec,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (s) => update(s.progress),
    onRefresh: (s) => update(s.progress),
  })
  update(0)
}

/** Ce qui doit marcher même sans animation : les questions s'ouvrent et se ferment. */
export function blocksUI(root, animated) {
  $$('.lr-avis', root).forEach((sec) => carrousel(sec, animated))
  $$('.lr-fq', root).forEach((q) => {
    const btn = $('.lr-fq-q', q),
      a = $('.lr-fq-a', q)
    btn.addEventListener('click', () => {
      const open = !q.classList.contains('open')
      q.classList.toggle('open', open)
      btn.setAttribute('aria-expanded', String(open))
      if (!animated) {
        a.hidden = !open
        return
      }
      if (open) {
        a.hidden = false
        G.fromTo(a, { height: 0 }, { height: 'auto', duration: 0.55, ease: 'power3.out', overwrite: true })
        G.fromTo($('p', a), { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, delay: 0.08 })
      } else
        G.to(a, {
          height: 0,
          duration: 0.4,
          ease: 'power3.inOut',
          overwrite: true,
          onComplete: () => (a.hidden = true),
        })
      // la hauteur de la page change : les autres blocs se recalent
      setTimeout(() => ST.refresh(), open ? 600 : 450)
    })
  })
}

/** Les avis : les flèches (et le glissé du doigt) passent d'un avis à l'autre, en boucle. */
function carrousel(sec, animated) {
  const slides = $$('.lr-av-slide', sec),
    btns = $$('.lr-av-btn', sec),
    num = $('.lr-av-count b', sec),
    n = slides.length
  if (n < 2) return
  let cur = 0
  const go = (to, dir) => {
    const next = (to + n) % n
    if (next === cur) return
    const a = slides[cur],
      b = slides[next]
    a.classList.remove('on')
    a.setAttribute('aria-hidden', 'true')
    b.classList.add('on')
    b.removeAttribute('aria-hidden')
    $$('a, button', a).forEach((el) => (el.tabIndex = -1))
    $$('a, button', b).forEach((el) => el.removeAttribute('tabindex'))
    if (animated) {
      G.fromTo(b, { x: dir * 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out', overwrite: true })
      G.to(a, { x: dir * -40, opacity: 0, duration: 0.3, ease: 'power2.in', overwrite: true })
    }
    cur = next
    num.textContent = String(cur + 1).padStart(2, '0')
  }
  btns.forEach((b) => b.addEventListener('click', () => go(cur + +b.dataset.dir, +b.dataset.dir)))
  sec.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') go(cur - 1, -1)
    if (e.key === 'ArrowRight') go(cur + 1, 1)
  })
  // sur mobile : un glissé horizontal franc change d'avis
  const track = $('.lr-av-track', sec)
  let x0 = null,
    y0 = 0
  track.addEventListener('touchstart', (e) => ((x0 = e.touches[0].clientX), (y0 = e.touches[0].clientY)), { passive: true })
  track.addEventListener(
    'touchend',
    (e) => {
      if (x0 === null) return
      const dx = e.changedTouches[0].clientX - x0,
        dy = e.changedTouches[0].clientY - y0
      x0 = null
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1)
    },
    { passive: true },
  )
}

export function blocks(root, mob, colorAt, pix) {
  const all = $$('canvas.lr-px', root)
  $$('.lr-ov', root).forEach((s) => ouverture(s, mob))
  $$('.lr-al', root).forEach(allume)
  $$('.lr-pile', root).forEach((s) => pile(s, mob))
  $$('.lr-bd', root).forEach(montage)
  $$('.lr-hz', root).forEach((s) => briques(s, mob))
  $$('.lr-cas', root).forEach((s) => cas(s, (c) => pix[all.indexOf(c)]))
  $$('.lr-faq', root).forEach(questions)
  $$('.lr-mur', root).forEach(mur)
  $$('.lr-villes', root).forEach(villes)
  $$('.lr-tt', root).forEach((s) => toutes(s, mob))
  $$('.lr-rv', root).forEach(revele)
  $$('.lr-art', root).forEach(lecture)
  // les ancres de l'en-tête (FAQ) défilent en douceur
  $$('.lr-hd-nav a', root).forEach((a) =>
    a.addEventListener('click', (e) => {
      const t = $(a.getAttribute('href'), root)
      if (!t) return
      e.preventDefault()
      smoothTo(t.getBoundingClientRect().top + scrollY - 40)
    }),
  )
  // l'équipe du studio marche sur la scène de l'ouverture, comme sur la page Le studio
  const crew = $('.lr-ov .crew', root)
  if (crew) {
    doggyInit(crew)
    crewAnim(crew.parentNode)
  }
  void colorAt
}

/* ---------- toutes les réalisations : les captures arrivent en éventail ---------- */
function toutes(sec, mob) {
  const cards = $$('.lr-tt-c', sec),
    fan = $('.lr-tt-fan', sec),
    words = split($('.lr-tt-t .lr-h2', sec)),
    rest = [$('.lr-tt-t .lr-k', sec), $('.lr-tt-t p', sec), $('.lr-tt-t .lr-btn', sec)]
  // la place de chaque carte dans l'éventail (serré au repos, ouvert au survol)
  const at = (c, open) => {
    const d = +c.style.getPropertyValue('--i'),
      sx = mob ? (open ? 36 : 30) : open ? 120 : 84
    return {
      x: d * sx,
      y: Math.abs(d) * (mob ? 8 : 18) - (open ? 14 : 0),
      rotation: d * (open ? 9 : mob ? 6 : 7),
    }
  }
  G.set(words, { yPercent: 110, opacity: 0 })
  G.set(rest, { y: 30, opacity: 0 })
  cards.forEach((c) => G.set(c, { x: 0, y: mob ? 320 : 520, rotation: 0, opacity: 0 }))
  let ready = false
  onView(
    sec,
    () => {
      const tl = G.timeline({ onComplete: () => (ready = true) })
      tl.to(words, { yPercent: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: 0.05 }, 0).to(
        rest,
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08 },
        0.25,
      )
      // les cartes montent en pile, puis s'ouvrent en éventail
      cards.forEach((c, i) => {
        tl.to(c, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, 0.15 + i * 0.09)
      })
      tl.to(
        cards,
        {
          x: (i, c) => at(c).x,
          y: (i, c) => at(c).y,
          rotation: (i, c) => at(c).rotation,
          duration: 0.9,
          ease: 'back.out(1.6)',
          stagger: 0.04,
        },
        0.85,
      )
    },
    'top 62%',
  )
  const move = (open) => {
    if (!ready) return
    cards.forEach((c) => G.to(c, { ...at(c, open), duration: 0.6, ease: 'expo.out', overwrite: true }))
  }
  fan.addEventListener('mouseenter', () => move(true))
  fan.addEventListener('mouseleave', () => move(false))
}

/* ---------- l'ouverture : la scène sort de sa fenêtre et remplit l'écran ---------- */
function ouverture(sec, mob) {
  const media = $('.lr-ov-media', sec),
    img = $('.lr-ov-sc', media),
    // la scène peut glisser pour que son cœur (l'équipe du studio) soit dans la fenêtre de départ
    pan = mob ? 0 : +(media.dataset.pan || 0),
    veil = $('.lr-ov-veil', media),
    inner = $('.lr-ov-in', sec),
    capt = $('.lr-ov-capt', sec),
    hint = $('.lr-scroll', sec),
    words = split($('.lr-ov-h', sec))
  // le titre monte mot à mot, le reste suit
  G.from(words, { yPercent: 110, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.05, delay: 0.15 })
  G.from([$('.lr-crumb', sec), $('.lr-ov-lead', sec), $('.lr-ov-b', sec), $('.lr-proof', sec)], {
    y: 30,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    stagger: 0.08,
    delay: 0.5,
  })
  G.from(media, { opacity: 0, scale: 0.92, duration: 1.4, ease: 'expo.out', delay: 0.3 })
  // la fenêtre de départ (en % de l'écran : haut, droite, bas, gauche)
  const from = mob ? [57, 5, 5, 5] : [17, 5, 12, 52]
  const capWords = split(capt)
  scrub(sec, (p) => {
    const t = ease(seg(p, 0.04, 0.55)),
      [a, b, c, d] = from.map((v) => (v * (1 - t)).toFixed(2))
    media.style.clipPath = `inset(${a}% ${b}% ${c}% ${d}% round ${((mob ? 18 : 26) * (1 - t)).toFixed(1)}px)`
    G.set(img, { scale: 1.16 - 0.16 * t, x: pan * innerWidth * (1 - t) })
    const out = seg(p, 0.02, 0.3)
    G.set(inner, { y: -90 * out, opacity: 1 - out })
    G.set(hint, { opacity: 1 - seg(p, 0, 0.08) })
    veil.style.opacity = String(0.62 * seg(p, 0.42, 0.7))
    const cin = seg(p, 0.5, 0.78)
    capWords.forEach((w, i) => {
      const k = clamp(cin * (capWords.length * 0.55 + 1) - i * 0.55)
      w.style.opacity = String(k)
      w.style.transform = `translateY(${(1 - ease(k)) * 60}%)`
    })
  })
}

/* ---------- une phrase qui s'allume, puis ses idées ---------- */
function allume(sec) {
  const words = split($('.lr-al-t', sec))
  G.set(words, { opacity: 0.14 })
  G.to(words, {
    opacity: 1,
    ease: 'none',
    stagger: 0.1,
    scrollTrigger: { trigger: $('.lr-al-t', sec), start: 'top 78%', end: 'bottom 45%', scrub: true },
  })
  const pts = $$('.lr-al-p', sec)
  if (!pts.length) return
  G.set(pts, { y: 70, opacity: 0 })
  onView(
    pts[0].parentNode,
    () => G.to(pts, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.12 }),
    'top 82%',
  )
}

/* ---------- des cartes qui s'empilent ---------- */
function pile(sec, mob) {
  const cards = $$('.lr-pc', sec),
    n = cards.length,
    rest = [-2.5, 2, -1.2, 2.6, -1.8]
  scrub(sec, (p) => {
    const H = sec.firstElementChild.offsetHeight,
      k = 1 + seg(p, 0.04, 0.86) * (n - 1)
    cards.forEach((c, i) => {
      const a = ease(clamp(k - i)), // 0 : en dessous de l'écran, 1 : posée
        depth = clamp(k - i - 1, 0, n) // combien de cartes sont posées dessus
      G.set(c, {
        y: (1 - a) * H * 0.95 - depth * (mob ? 14 : 22),
        rotation: rest[i % rest.length] + (1 - a) * (i % 2 ? 14 : -14),
        scale: 1 - depth * 0.045,
        filter: `brightness(${1 - Math.min(depth, 3) * 0.12})`,
      })
    })
  })
}

/* ---------- le site vitrine se monte, un bloc par ligne lue ---------- */
function montage(sec) {
  const blocs = $$('.lr-bd-b', sec),
    items = $$('.lr-bd-l li', sec),
    page = $('.lr-bd-page', sec),
    view = $('.lr-bw-in', sec),
    n = blocs.length
  let cur = -1
  scrub(sec, (p) => {
    const k = 1 + seg(p, 0.04, 0.9) * (n - 1)
    blocs.forEach((b, i) => {
      const a = ease(clamp(k - i))
      G.set(b, { opacity: a, y: (1 - a) * 60, scale: 0.92 + 0.08 * a })
    })
    // la page défile dans le navigateur pour garder le dernier bloc arrivé en vue
    const i = Math.min(n - 1, Math.floor(k)),
      f = ease(clamp(k - i)),
      bottom = (j) => blocs[Math.max(0, j)].offsetTop + blocs[Math.max(0, j)].offsetHeight,
      want = bottom(i - 1) * (1 - f) + bottom(i) * f
    G.set(page, { y: -Math.max(0, want - view.clientHeight + 24) })
    const c = clamp(Math.round(k) - 1, 0, n - 1)
    if (c !== cur) {
      cur = c
      items.forEach((it, j) => it.classList.toggle('on', j === c))
      blocs.forEach((b, j) => b.classList.toggle('cur', j === c))
    }
  })
}

/* ---------- les briques défilent de côté ---------- */
function briques(sec, mob) {
  const st = $('.lr-st', sec),
    track = $('.lr-hz-track', sec),
    cards = $$('.lr-hz-c', sec),
    bar = $('.lr-hz-bar i', sec)
  scrub(sec, (p) => {
    const W = st.offsetWidth,
      run = Math.max(0, track.scrollWidth - W + (mob ? 21 : 120)),
      x = -ease(seg(p, 0.02, 0.96)) * run
    G.set(track, { x })
    cards.forEach((c) => {
      const mid = c.offsetLeft + x + c.offsetWidth / 2,
        d = (mid - W / 2) / W
      G.set(c, { y: Math.abs(d) * (mob ? 18 : 28), rotation: d * (mob ? 4 : 5) })
    })
    bar.style.transform = `scaleX(${p})`
  })
}

/* ---------- le cas client : les écrans sortent des pixels, ce que fait le site s'allume ---------- */
function cas(sec, pixOf) {
  const shots = $$('canvas.lr-cas-s', sec),
    px = shots.map(pixOf),
    caps = $$('.lr-cas-c span', sec),
    does = $$('.lr-cas-l li', sec),
    n = shots.length
  let cur = -1
  scrub(sec, (p) => {
    // chaque écran marque une pause, net, avant de laisser la place au suivant
    const raw = seg(p, 0.08, 0.86) * (n - 1),
      i0 = Math.min(n - 2, Math.floor(raw)),
      k = i0 + ease(seg(raw - i0, 0.3, 0.7))
    shots.forEach((s, i) => {
      // chaque écran recouvre le précédent : il arrive en pixels et devient net à sa place
      s.style.opacity = i === 0 ? '1' : String(clamp((k - i + 0.6) / 0.6))
      if (px[i]) px[i].draw(clamp(Math.abs(k - i) * 1.2 + (i === 0 ? 1 - seg(p, 0, 0.08) : 0)))
    })
    const c = Math.round(k)
    if (c !== cur) {
      cur = c
      caps.forEach((x, i) => x.classList.toggle('on', i === c))
    }
    const lit = seg(p, 0.05, 0.75) * does.length
    does.forEach((li, i) => li.classList.toggle('on', lit > i))
  })
}

/* ---------- un article : le sommaire suit la lecture ---------- */
function lecture(sec) {
  const links = $$('.lr-art-toc a', sec),
    hs = links.map((a) => $(a.getAttribute('href'), sec))
  const on = (i) => links.forEach((a, j) => a.classList.toggle('on', j === i))
  hs.forEach((h, i) => {
    if (!h) return
    ST.create({
      trigger: h,
      start: 'top 40%',
      onEnter: () => on(i),
      onLeaveBack: () => on(Math.max(0, i - 1)),
    })
  })
  links.forEach((a, i) =>
    a.addEventListener('click', (e) => {
      e.preventDefault()
      if (hs[i]) smoothTo(hs[i].getBoundingClientRect().top + scrollY - 100)
    }),
  )
}

/* ---------- une grille qui arrive : les éléments montent l'un après l'autre ---------- */
function revele(box) {
  const els = box.children.length ? [...box.children] : [box]
  G.set(els, { y: 60, opacity: 0 })
  onView(box, () => G.to(els, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.08 }), 'top 85%')
}

/* ---------- les questions arrivent l'une après l'autre ---------- */
function questions(sec) {
  const qs = $$('.lr-fq', sec)
  G.set(qs, { y: 40, opacity: 0 })
  onView(
    $('.lr-faq-l', sec),
    () => G.to(qs, { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.07 }),
    'top 80%',
  )
}

/* ---------- les coulisses : les photos tombent sur le mur ---------- */
function mur(sec) {
  const figs = $$('.lr-mp', sec),
    rs = figs.map((f) => parseFloat(f.style.getPropertyValue('--r')) || 0),
    n = figs.length
  scrub(sec, (p) => {
    const H = sec.firstElementChild.offsetHeight
    figs.forEach((f, i) => {
      const a = ease(seg(p, 0.04 + (i / n) * 0.55, 0.2 + (i / n) * 0.55))
      G.set(f, {
        y: (1 - a) * H * 1.15,
        rotation: rs[i] + (1 - a) * (i % 2 ? 28 : -28),
        scale: 1 + (1 - a) * 0.25,
        opacity: a > 0 ? 1 : 0,
      })
    })
  })
}

/* ---------- Paris, et les lignes qui partent vers les villes ---------- */
function villes(sec) {
  const lines = $$('.lr-vl-map line', sec),
    pins = $$('.lr-vl-pin', sec),
    n = lines.length
  G.set(lines, { strokeDashoffset: 1 })
  scrub(sec, (p) => {
    lines.forEach((l, i) => {
      const a = ease(seg(p, 0.08 + i * 0.1, 0.3 + i * 0.1))
      l.style.setProperty('stroke-dashoffset', String(1 - a))
      pins[i].classList.toggle('on', a > 0.96)
    })
    void n
  })
}
