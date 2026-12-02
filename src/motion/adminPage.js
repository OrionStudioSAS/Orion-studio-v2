import { G, anim, $, $$, onView, pixelate, typeIn, up } from './core'

/* ---------- bloc Orion Admin : la fenêtre est l'éditeur ----------
   Un clic sur un texte du petit site l'efface puis le réécrit ; les pastilles passent aux vrais écrans. */
function rewrite(el) {
  if (el.classList.contains('ed')) return
  const next = el.dataset.alt,
    old = el.textContent
  el.dataset.alt = old
  if (!anim) {
    el.textContent = next
    return
  }
  el.classList.add('ed')
  const o = { n: old.length }
  G.timeline()
    .to(o, {
      n: 0,
      duration: Math.min(0.6, old.length * 0.012),
      ease: 'none',
      onUpdate: () => (el.textContent = old.slice(0, Math.round(o.n))),
    })
    .to(o, {
      n: next.length,
      duration: Math.min(1.4, next.length * 0.03),
      ease: 'none',
      onUpdate: () => (el.textContent = next.slice(0, Math.round(o.n))),
      onComplete: () => G.delayedCall(0.6, () => el.classList.remove('ed')),
    })
}
/* mobile : on fait glisser les cartes, le menu suit ; toucher le menu amène la carte */
function adminMobile(box) {
  const car = $('.adm-car', box),
    cards = $$('.adm-card', box),
    tabs = $$('.adm-menu button', box)
  let cur = 0
  const set = (i) => {
    if (i === cur) return
    cur = i
    tabs.forEach((b, k) => {
      b.classList.toggle('on', k === i)
      b.setAttribute('aria-selected', String(k === i))
    })
  }
  let raf = 0
  car.addEventListener(
    'scroll',
    () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const c = car.scrollLeft + car.clientWidth / 2
        let best = 0,
          d = Infinity
        cards.forEach((el, i) => {
          const dd = Math.abs(el.offsetLeft + el.offsetWidth / 2 - c)
          if (dd < d) {
            d = dd
            best = i
          }
        })
        set(best)
      })
    },
    { passive: true },
  )
  tabs.forEach((b, i) =>
    b.addEventListener('click', () => {
      const el = cards[i]
      car.scrollTo({
        left: el.offsetLeft - (car.clientWidth - el.offsetWidth) / 2,
        behavior: anim ? 'smooth' : 'auto',
      })
      set(i)
    }),
  )
  up([$('.adb-top', box), $('.adb-lead', box), $('.adm-menu', box)], box, {
    y: 20,
    s: 0.07,
    start: 'top 75%',
  })
  up(cards.slice(0, 2), car, { y: 40, s: 0.1 })
}

function adminBlock(R) {
  const box = $('.adb', R)
  if (!box) return
  if (box.classList.contains('adb-m')) return adminMobile(box)
  const scr = $('.adb-scr', box),
    chips = $$('.adb-chips button', box)
  chips.forEach((b, i) =>
    b.addEventListener('click', () => {
      chips.forEach((x, k) => {
        x.classList.toggle('on', k === i)
        x.setAttribute('aria-selected', String(k === i))
      })
      ;[...scr.children].forEach((c, k) => c.classList.toggle('on', k === i))
      pixelate(scr, '#0E0E0C', 16, 0.5)
    }),
  )
  // chaque modification s'ajoute au compteur ; « Publier » s'allume et remet le compteur à zéro
  const count = $('.adb-count', box),
    pub = $('.adb-pub', box)
  let n = 0
  const setCount = () => {
    count.innerHTML = `<b>${n}</b> modification${n > 1 ? 's' : ''}`
    pub.disabled = !n
  }
  $$('.adb-e', box).forEach((el) =>
    el.addEventListener('click', () => {
      if (el.classList.contains('ed')) return
      rewrite(el)
      n++
      setCount()
    }),
  )
  pub.addEventListener('click', () => {
    n = 0
    setCount()
    pub.textContent = 'Publié ✓'
    G.delayedCall(1.6, () => (pub.textContent = 'Publier'))
  })
  up(
    [
      $('.adb-top', box) || $('.adb-tag', box),
      $('.adb-lead', box),
      $('.adb-chips', box),
      $('.adb-go', box),
    ].filter(Boolean),
    box,
    {
      y: 20,
      s: 0.07,
      start: 'top 75%',
    },
  )
  // la fenêtre monte doucement au défilement
  if (anim)
    G.fromTo(
      $('.adb-win', box),
      { y: 80 },
      { y: 0, ease: 'none', scrollTrigger: { trigger: box, start: 'top 95%', end: 'top 25%', scrub: 0.5 } },
    )
}

/* ---------- page Orion Admin : les démonstrations se jouent une fois, puis on peut cliquer ---------- */
function adminPage(R) {
  const page = $('.oa-page', R)
  if (!page) return
  $$('.oa-f', page).forEach((f) => {
    up($$('.oa-f-t > *', f), f, { y: 20, s: 0.07 })
    up($$('.oa-f-m', f), f, { y: 50, d: 1.1 })
  })
  up($$('.oa-tile', page), $('.oa-tiles', page), { y: 36, s: 0.1 })
  up($$('.oa-end', page), null, { y: 20 })

  // modifier un texte au clic
  const edits = $$('.oa-e', page)
  const swap = (el) => {
    const next = el.dataset.alt
    el.dataset.alt = el.textContent
    edits.forEach((x) => x.classList.toggle('on', x === el))
    typeIn(el, next, 0.03)
  }
  edits.forEach((el) => el.addEventListener('click', () => swap(el)))
  if (edits[0]) onView(edits[0], () => swap(edits[0]), 'top 70%')

  // changer de langue
  const pills = $$('.oa-lang button', page),
    rows = $$('.oa-tr', page)
  const lang = (l) => {
    pills.forEach((p) => {
      p.classList.toggle('on', p.dataset.l === l)
      p.setAttribute('aria-pressed', p.dataset.l === l)
    })
    rows.forEach((r) => typeIn(r, r.dataset[l], 0.02))
  }
  pills.forEach((p) => p.addEventListener('click', () => lang(p.dataset.l)))
  if (rows[0]) onView(rows[0], () => lang('en'), 'top 70%')
}

export { adminBlock, adminPage }
