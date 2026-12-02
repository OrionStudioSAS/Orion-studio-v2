import { FINE, G, ST, anim, $, $$, local, onView, onWin, pageAfter, pixelate, smoothTo, up, vh } from './core'

/* ---------- logos clients : le site réalisé se dessine en pixels sur le logo, à un moment au hasard ----------
   Chaque case vit à son rythme : plusieurs sites peuvent être visibles en même temps.
   Le dessin part d'un point au hasard et avance avec un liseré orange, puis se retire depuis un autre point. */
const HC_TILE = 14
function hcTiles(cell) {
  const shot = $('.hc-shot', cell)
  const cv = document.createElement('canvas')
  cv.className = 'hc-cv'
  cell.appendChild(cv)
  const ctx = cv.getContext('2d')
  let img = null,
    tiles = [],
    w = 0,
    h = 0,
    p = 0,
    tw = null
  const size = () => {
    const r = cell.getBoundingClientRect()
    const k = r.width / cell.offsetWidth || 1 // la page est mise à l'échelle
    w = cell.offsetWidth
    h = cell.offsetHeight
    const d = Math.min(2, devicePixelRatio || 1) * k
    cv.width = Math.round(w * d)
    cv.height = Math.round(h * d)
    ctx.setTransform(d, 0, 0, d, 0, 0)
    tiles = []
    for (let y = 0; y < h; y += HC_TILE) for (let x = 0; x < w; x += HC_TILE) tiles.push({ x, y, s: -1 })
  }
  const load = () =>
    img
      ? Promise.resolve()
      : new Promise((res) => {
          const i = new Image()
          i.onload = () => {
            img = i
            res()
          }
          i.onerror = () => res()
          i.src = shot.currentSrc || shot.getAttribute('src')
        })
  // ordre du dessin : la distance au point de départ, avec un peu de désordre pour garder l'effet pixel
  const order = () => {
    const ox = Math.random() * w,
      oy = Math.random() * h
    let max = 0
    for (const t of tiles) {
      t.d = Math.hypot(t.x + HC_TILE / 2 - ox, t.y + HC_TILE / 2 - oy) + Math.random() * HC_TILE * 2.2
      if (t.d > max) max = t.d
    }
    for (const t of tiles) t.t = (t.d / max) * 0.86
  }
  const EDGE = 0.12
  const draw = () => {
    if (!img) return
    const sc = Math.max(w / img.naturalWidth, h / img.naturalHeight),
      dw = img.naturalWidth * sc
    for (const t of tiles) {
      const s = p > t.t + EDGE ? 2 : p > t.t ? 1 : 0
      if (s === t.s) continue
      t.s = s
      ctx.clearRect(t.x, t.y, HC_TILE, HC_TILE)
      if (s === 2)
        ctx.drawImage(
          img,
          (t.x + (dw - w) / 2) / sc,
          t.y / sc,
          HC_TILE / sc,
          HC_TILE / sc,
          t.x,
          t.y,
          HC_TILE,
          HC_TILE,
        )
      else if (s === 1) {
        ctx.fillStyle = '#FF4D1A'
        ctx.fillRect(t.x + 1, t.y + 1, HC_TILE - 2, HC_TILE - 2)
      }
    }
  }
  const to = (v, dur) =>
    load().then(() => {
      if (!w) size()
      order()
      if (tw) tw.kill()
      cell.classList.toggle('on', v === 1)
      const o = { v: p }
      return new Promise((res) => {
        tw = G.to(o, {
          v,
          duration: dur,
          ease: 'none',
          onUpdate: () => {
            p = o.v
            draw()
          },
          onComplete: res,
        })
      })
    })
  const refit = () => {
    if (!w) return
    size()
    draw()
  }
  return { show: (d = 1.1) => to(1, d), hide: (d = 0.9) => to(0, d), refit, shown: () => p > 0.5 }
}

function clientsBlock(R) {
  const cells = $$('.hc-c', R)
  if (!cells.length) return
  up([$('.hc-h p', R)], $('.hc-h', R), { y: 20 })
  up(cells, $('.hc-g', R), { y: 24, s: 0.05 })
  if (!anim) return
  const g = $('.hc-g', R)
  g.classList.add('hc-js')
  let vis = false
  const rnd = (a, b) => a + Math.random() * (b - a)
  const fx = cells.map((c) => Object.assign(hcTiles(c), { hover: false }))
  // chaque case a sa propre boucle : une pause au hasard, le site, puis de nouveau le logo.
  // Jamais plus de trois sites à la fois, pour que les logos restent lisibles.
  const MAX = 3
  let live = 0
  const loop = (f, wait = rnd(3000, 9000)) => {
    pageAfter(() => {
      if (!g.isConnected) return
      if (!vis || f.hover || live >= MAX) return loop(f, rnd(800, 2500))
      live++
      f.show().then(() =>
        pageAfter(
          () => {
            if (!g.isConnected) return
            const end = () => {
              live--
              loop(f)
            }
            if (f.hover) return end()
            f.hide().then(end)
          },
          rnd(2600, 4800),
        ),
      )
    }, wait)
  }
  fx.forEach((f) => loop(f, rnd(400, 8000)))
  cells.forEach((c, i) => {
    const f = fx[i]
    c.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return
      f.hover = true
      if (!f.shown()) f.show(0.7)
    })
    c.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return
      f.hover = false
      f.hide(0.7)
    })
  })
  new IntersectionObserver((es) => es.forEach((e) => (vis = e.isIntersecting))).observe(g)
  onWin('resize', () => fx.forEach((f) => f.refit()))
}

const zoomOf = (el) => parseFloat(el.closest('.site-d, .site-m').style.zoom) || 1

/* ---------- réalisations : les noms défilent derrière un ordinateur et un téléphone ----------
   La section reste à l'écran le temps de faire défiler les noms ; quand un nom passe au centre,
   il passe en noir et les deux écrans glissent vers ce projet (le téléphone un peu après). */
function workTrack(R, mob) {
  const sec = $('.hw', R)
  if (!sec) return
  const st = $('.hw-st', sec),
    line = $('.hw-line', sec),
    words = $$('.hw-w', sec),
    caps = $$('.hw-c', sec),
    dev = $('.hw-dev', sec),
    phone = $('.dv-ph', sec),
    screens = [$$('.dv-scr img', sec), $$('.dv-pscr img', sec)],
    n = words.length
  up([$('.hw-head', sec)], sec, { y: 20 })
  if (!anim) {
    sec.classList.add('static')
    return
  }
  // les écrans : seul le premier est en place, les autres attendent en dessous
  screens.forEach((imgs) => imgs.forEach((im, i) => G.set(im, { y: 0, yPercent: i ? 100 : 0 })))
  let cur = 0
  const show = (k) => {
    cur = k
    screens.forEach((imgs, s) =>
      imgs.forEach((im, i) =>
        G.to(im, {
          yPercent: i < k ? -100 : i === k ? 0 : 100,
          duration: 0.8,
          ease: 'power3.inOut',
          delay: s ? 0.08 : 0,
          overwrite: true,
        }),
      ),
    )
    words.forEach((w, i) => w.classList.toggle('on', i === k))
    caps.forEach((c, i) => {
      c.classList.toggle('on', i === k)
      c.tabIndex = i === k ? 0 : -1
    })
    phone.classList.toggle('off', caps[k].dataset.phone !== '1')
    dev.setAttribute('href', caps[k].getAttribute('href'))
  }
  // le défilement se partage entre les projets puis la fin (le cercle noir)
  const MAIN = Math.max(1, n - 1) * 0.9,
    END = 1.1,
    pm = MAIN / (MAIN + END),
    end = $('.hw-end', sec)
  const layout = () => (sec.style.height = (vh() / zoomOf(sec)) * (1 + MAIN + END) + 'px')
  onWin('site:fit', layout)
  layout()
  ST.create({
    trigger: sec,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (s) => update(s.progress),
    onRefresh: (s) => update(s.progress),
  })
  // le rond orange de la fin est aimanté : il suit la souris dès qu'elle s'en approche
  if (FINE) {
    const mag = $('.hw-end-mag', end),
      xt = G.quickTo(mag, 'x', { duration: 0.6, ease: 'power3.out' }),
      yt = G.quickTo(mag, 'y', { duration: 0.6, ease: 'power3.out' }),
      st2 = G.quickTo(mag, 'scale', { duration: 0.5, ease: 'power3.out' })
    end.addEventListener('mousemove', (e) => {
      const r = mag.getBoundingClientRect(),
        k = mag.offsetWidth / r.width || 1,
        dx = (e.clientX - r.left - r.width / 2) * k,
        dy = (e.clientY - r.top - r.height / 2) * k,
        d = Math.hypot(dx, dy),
        near = d < 160
      xt(near ? dx * 0.35 : 0)
      yt(near ? dy * 0.35 : 0)
      st2(near ? 1 + (1 - d / 160) * 0.18 : 1)
    })
    end.addEventListener('mouseleave', () => {
      xt(0)
      yt(0)
      st2(1)
    })
  }
  function update(q) {
    const p = Math.min(1, q / pm),
      e = Math.max(0, (q - pm) / (1 - pm)),
      c = Math.min(1, e / 0.6),
      grow = c * c * (3 - 2 * c),
      t = Math.max(0, Math.min(1, (e - 0.35) / 0.4))
    end.style.clipPath = `circle(${grow * 120}% at 50% 54%)`
    end.style.setProperty('--t', t.toFixed(3))
    end.classList.toggle('on', grow > 0.95)
    dev.style.transform = `translate(-50%, -50%) scale(${1 - grow * 0.15})`
    const vw = st.offsetWidth,
      x = -p * (line.scrollWidth - vw * 0.4)
    line.style.transform = `translate3d(${x}px,-50%,0)`
    let best = 0,
      bd = Infinity
    words.forEach((w, i) => {
      const d = Math.abs(w.offsetLeft + x + w.offsetWidth / 2 - vw / 2)
      if (d < bd) {
        bd = d
        best = i
      }
    })
    if (best !== cur) show(best)
  }
}

/* ---------- avis clients : un client, sa vidéo et son avis ---------- */
function reviewsBlock(R) {
  const box = $('.crv', R)
  if (!box) return
  const stories = $$('.avs-c', box),
    quotes = $$('.crv-qi', box),
    score = $('.crv-score', box),
    num = $('.crv-n b', box),
    tiles = $$('.crv-t', box),
    n = quotes.length
  let cur = 0,
    busy = false
  const show = (i, dir = 1) => {
    if (i === cur || busy) return
    busy = true
    const old = quotes[cur],
      nq = quotes[i]
    cur = i
    num.textContent = String(i + 1).padStart(2, '0')
    stories.forEach((c, k) => (c.hidden = k !== i))
    if (!anim) {
      quotes.forEach((q, k) => (q.hidden = k !== i))
      busy = false
      return
    }
    G.delayedCall(0.5, () => (busy = false))
    // toute la grille bat une fois, dans le sens du changement
    G.fromTo(
      tiles,
      { scale: 0.97 },
      {
        scale: 1,
        duration: 0.6,
        ease: 'back.out(2)',
        stagger: { each: 0.05, from: dir > 0 ? 'start' : 'end' },
      },
    )
    // l'avis : l'ancien glisse et s'efface, le nouveau entre par morceaux
    G.to(old, {
      x: -40 * dir,
      opacity: 0,
      duration: 0.25,
      ease: 'power2.in',
      onComplete: () => {
        old.hidden = true
        G.set(old, { clearProps: 'x,opacity' })
        nq.hidden = false
        G.fromTo(
          nq.children,
          { x: 50 * dir, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.07 },
        )
      },
    })
    // la vidéo : l'image se recompose en pixels et se pose
    pixelate($('.crv-v', box), '#0E0E0C', 18, 0.6)
    G.fromTo($('.avs-poster', stories[i]), { scale: 1.15 }, { scale: 1, duration: 1.1, ease: 'expo.out' })
    // la note : le chiffre roule, les étoiles se rallument une à une
    const sb = $('.crv-roll b', score)
    G.timeline()
      .to(sb, { yPercent: -100 * dir, duration: 0.22, ease: 'power2.in' })
      .set(sb, { yPercent: 100 * dir })
      .to(sb, { yPercent: 0, duration: 0.5, ease: 'back.out(1.6)' })
    G.fromTo(
      $$('.crv-stars svg', score),
      { scale: 0, rotate: -30 * dir },
      {
        scale: 1,
        rotate: 0,
        duration: 0.45,
        ease: 'back.out(2.4)',
        stagger: { each: 0.06, from: dir > 0 ? 'start' : 'end' },
      },
    )
    // le compteur roule dans le sens de la flèche
    G.fromTo(num, { yPercent: 100 * dir }, { yPercent: 0, duration: 0.5, ease: 'power3.out' })
    // le lien Google : la flèche repart de la gauche
    G.fromTo(
      $('.crv-go i', box),
      { x: -30, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay: 0.15 },
    )
  }
  const step = (d) => show((cur + d + n) % n, d)
  $$('.crv-ar', box).forEach((b) => b.addEventListener('click', () => step(Number(b.dataset.d))))
  // au doigt : on glisse l'avis ou la vidéo vers la gauche ou la droite
  let x0 = null
  const g = $('.crv-g', box)
  g.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true })
  g.addEventListener('touchend', (e) => {
    if (x0 === null) return
    const dx = e.changedTouches[0].clientX - x0
    x0 = null
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
  })
  up([$('.crv-head', box), ...tiles], box, { y: 40, s: 0.06, start: 'top 75%' })
}

/* ---------- nos services : la liste choisit, l'écran (ou la carte sur mobile) montre le service ---------- */

// le fond clair glisse jusqu'à la ligne active
const band = (mk, rows) => (i, now) =>
  G.to(mk, {
    y: rows[i].offsetTop,
    height: rows[i].offsetHeight,
    opacity: 1,
    duration: now || !anim ? 0 : 0.55,
    ease: 'power3.out',
    overwrite: 'auto',
  })

// les titres de groupe se tracent, les lignes entrent une à une
function listIn(sec, rows) {
  if (!anim) return
  $$('.si-k', sec).forEach((k) =>
    G.fromTo(
      k,
      { '--d': 0 },
      { '--d': 1, ease: 'none', scrollTrigger: { trigger: k, start: 'top 90%', end: 'top 62%', scrub: 0.4 } },
    ),
  )
  rows.forEach((r) => {
    const parts = [$('.si-n', r), $('b', r), $(':scope > div > span', r)]
    G.set(parts, { y: 18, opacity: 0 })
    onView(
      r,
      () => G.to(parts, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.06 }),
      'top 92%',
    )
  })
}

// un clic garde le Cmd/Ctrl-clic pour ouvrir la page dans un nouvel onglet
const plainClick = (e) => !(e.metaKey || e.ctrlKey || e.shiftKey || e.button)

function servicesIndex(R, mob) {
  const sec = $('.si', R)
  if (!sec) return
  if (mob) {
    servicesCards(sec)
    return
  }
  const box = $('.si-g', sec)
  const st = $('.si-st', box),
    list = $('.si-list', box),
    rows = $$('.si-r', box),
    shots = $$('.si-shot', box),
    bars = $$('.si-bar span', box),
    gos = $$('.si-go', box),
    grp = $('.si-grp', box),
    nm = $('.si-nm', box),
    ld = $('.si-ld', box),
    cn = $('.si-cn', box),
    mark = band($('.si-mk', box), rows)
  const names = rows.map((r) => $('b', r).textContent.trim()),
    groups = rows.map((r) => $('.si-k', r.closest('.si-col')).textContent.trim()),
    leads = rows.map((r) => r.dataset.lead || '')
  const t = (s) => (anim ? s : 0)
  let cur = 0,
    z = 1

  // l'ancien texte sort par le haut, le nouveau entre par le bas (ou l'inverse en remontant)
  const swap = (el, text, dir) => {
    const old = el.lastElementChild
    if (old && old.textContent === text) return
    const nu = document.createElement('span')
    nu.textContent = text
    el.append(nu)
    const drop = () => old && old.parentNode && old.parentNode.removeChild(old)
    if (!anim) {
      drop()
      return
    }
    if (old)
      G.to(old, { yPercent: -100 * dir, opacity: 0, duration: 0.35, ease: 'power2.in', onComplete: drop })
    G.fromTo(
      nu,
      { yPercent: 100 * dir, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.6, ease: 'expo.out', delay: 0.08 },
    )
  }
  const set = (i) => {
    if (i === cur) return
    const dir = i > cur ? 1 : -1
    cur = i
    rows.forEach((r, k) => r.classList.toggle('on', k === i))
    bars.forEach((b, k) => (b.className = k < i ? 'on' : k === i ? 'cur' : ''))
    gos.forEach((g, k) => {
      g.classList.toggle('on', k === i)
      g.tabIndex = k === i ? 0 : -1
    })
    const s = shots[i]
    s.style.zIndex = ++z
    G.fromTo(
      s,
      { clipPath: dir > 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)', scale: 1.18 },
      { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: t(0.9), ease: 'expo.inOut', overwrite: true },
    )
    shots.forEach((x, k) => x.classList.toggle('go', k === i))
    swap(nm, names[i], dir)
    swap(ld, leads[i], dir)
    swap(cn, String(i + 1).padStart(2, '0'), dir)
    if (grp.textContent !== groups[i]) {
      grp.textContent = groups[i]
      if (anim) G.fromTo(grp, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' })
    }
    mark(i)
  }
  // les textes de départ passent dans un span pour pouvoir glisser
  ;[nm, ld, cn].forEach((el) => {
    if (!el.firstElementChild) el.innerHTML = `<span>${el.textContent}</span>`
  })
  rows[0].classList.add('on')

  // le défilement ne change de service que pendant que l'écran est collé :
  // les services se partagent ce trajet, le dernier arrive à 85 % pour rester à l'écran
  const k = () => st.getBoundingClientRect().height / st.offsetHeight || 1,
    top = () => parseFloat(getComputedStyle(st).top) || 0,
    last = rows.length - 1
  let lock = false,
    lockT = 0
  const pick = (p) => !lock && set(Math.max(0, Math.min(last, Math.floor((p / 0.85) * last))))
  const tr = ST.create({
    trigger: list,
    start: () => `top ${top() * k()}px`,
    end: () => `bottom ${(top() + st.offsetHeight) * k()}px`,
    onUpdate: (s) => pick(s.progress),
    onRefresh: (s) => {
      pick(s.progress)
      mark(cur, true)
    },
  })
  mark(0, true)

  // un service de la liste fonctionne comme une ancre : la page glisse jusqu'à lui et l'écran l'affiche
  rows.forEach((r, i) =>
    r.addEventListener('click', (e) => {
      if (!plainClick(e)) return
      e.preventDefault()
      e.stopPropagation()
      lock = true
      set(i)
      const p = i === last ? 0.93 : ((i + 0.5) / last) * 0.85
      smoothTo(tr.start + p * (tr.end - tr.start))
      clearTimeout(lockT)
      lockT = setTimeout(() => {
        lock = false
        pick(tr.progress)
      }, 1300)
    }),
  )
  // c'est l'écran qui mène à la page du service affiché
  st.addEventListener('click', (e) => {
    if (e.target.closest('.si-go')) return
    gos[cur].click()
  })

  // les captures se chargent un peu avant que la section arrive
  ST.create({
    trigger: box,
    start: 'top bottom+=1200',
    once: true,
    onEnter: () => $$('img', st).forEach((im) => (im.loading = 'eager')),
  })

  listIn(sec, rows)
  if (!anim) return
  // l'écran s'ouvre en arrivant
  G.fromTo(
    st,
    { clipPath: 'inset(10% 12% 10% 12% round 14px)' },
    {
      clipPath: 'inset(0% 0% 0% 0% round 14px)',
      ease: 'none',
      scrollTrigger: { trigger: box, start: 'top 95%', end: 'top 45%', scrub: 0.5 },
    },
  )
  // la scène du premier service se joue quand l'écran arrive, pas pendant le chargement
  onView(
    st,
    () => {
      const s = shots[cur]
      s.classList.remove('go')
      void s.offsetWidth
      s.classList.add('go')
    },
    'top 70%',
  )
}

/* mobile : un paquet de cartes. La scène reste à l'écran ; au défilement, chaque service est distribué
   par-dessus le précédent (il monte en tournant), les cartes d'avant reculent et s'assombrissent.
   La barre dessous suit la carte du dessus, et toucher un trait y mène. */
function servicesCards(sec) {
  const deck = $('.si-deck', sec),
    cards = $$('.si-card', sec),
    bars = $$('.si-bar span', sec),
    n = cards.length
  let cur = 0
  const set = (i) => {
    if (i === cur) return
    cur = i
    bars.forEach((b, k) => (b.className = k < i ? 'on' : k === i ? 'cur' : ''))
    cards.forEach((c, k) => {
      c.classList.toggle('go', k === i)
      c.tabIndex = k === i ? 0 : -1
    })
  }
  cards.forEach((c, k) => (c.tabIndex = k === 0 ? 0 : -1))
  if (!anim) {
    deck.classList.add('static')
    return
  }
  // une inclinaison différente pour chaque carte, comme posée à la main
  const tilt = (i) => [-2.2, 1.6, -1.2, 2.4, -1.8, 1.1][i % 6]
  G.set(cards.slice(1), { yPercent: 125, rotation: (i) => (i % 2 ? -14 : 14) })
  G.set(cards[0], { rotation: tilt(0) })
  const tl = G.timeline({
    defaults: { ease: 'power2.out', duration: 1 },
    scrollTrigger: {
      trigger: deck,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: (s) => set(Math.min(n - 1, Math.round(s.progress * (n - 1)))),
    },
  })
  for (let i = 1; i < n; i++) {
    tl.to(cards[i], { yPercent: 0, rotation: tilt(i) }, i - 1)
    tl.to(cards[i - 1], { scale: 0.93, yPercent: -5, filter: 'brightness(0.55)' }, i - 1)
    if (i > 1) tl.to(cards[i - 2], { scale: 0.86, yPercent: -10, opacity: 0 }, i - 1)
  }
  bars.forEach((b, i) =>
    b.addEventListener('click', () => {
      const st = tl.scrollTrigger
      smoothTo(st.start + (i / (n - 1)) * (st.end - st.start))
    }),
  )
}

export { clientsBlock, servicesIndex, workTrack, reviewsBlock }
