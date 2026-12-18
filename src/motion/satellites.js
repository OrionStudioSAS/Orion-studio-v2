import { $, $$, onWin, pageEvery, pageAfter, pageSignal } from './core'

/* ---------- Les gestes propres à chaque studio ----------
   Orion 3D : la vraie 3D (chargée seulement là, dans sat3d.ts).
   Orion Automation : une demande qu'on suit d'un outil à l'autre en défilant.
   Orion Software : le code qui s'écrit, et l'application qui se monte à côté. */

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const progress = (sec) => {
  const r = sec.getBoundingClientRect()
  return clamp(-r.top / Math.max(1, r.height - innerHeight))
}

/** Une étape par tranche de défilement : on allume la courante et celles d'avant. */
function steps(sec, lists, onStep) {
  let cur = -1
  const upd = () => {
    const n = lists[0].length
    const i = Math.min(n - 1, Math.floor(progress(sec) * n * 0.999))
    if (i === cur) return
    cur = i
    lists.forEach((list) =>
      list.forEach((el, k) => {
        el.classList.toggle('on', k <= i)
        el.classList.toggle('cur', k === i)
      }),
    )
    if (onStep) onStep(i)
  }
  onWin('scroll', upd, { passive: true })
  upd()
}

const allOn = (els) => els.forEach((el) => el.classList.add('on'))

function automation(root, anim) {
  const flow = $('.satau-flow', root)
  if (!flow) return
  const li = $$('.satau-steps li', flow)
  const log = $$('.satau-log li', flow)
  if (anim) steps(flow, [li, log])
  else allOn([...li, ...log])
}

function software(root, anim) {
  const hero = $('.satsw-hero', root)
  if (hero) {
    const lines = $$('.satsw-ln', hero)
    const blocks = $$('.satsw-b', hero)
    const show = (i) => {
      lines.forEach((l, k) => l.classList.toggle('on', k <= i))
      blocks.forEach((b) => b.classList.toggle('on', Number(b.dataset.l) <= i))
    }
    if (!anim) show(lines.length)
    else {
      // une ligne à la fois ; une fois l'outil monté, on recommence après une pause
      let i = -1
      const tick = () => {
        i++
        if (i > lines.length + 6) i = -1
        show(i)
      }
      pageAfter(() => pageEvery(tick, 420), 500)
    }
  }
  const build = $('.satsw-build', root)
  if (build) {
    const stage = $('.satsw-stage', build)
    const ph = $$('.satsw-ph li', build)
    const term = $$('.satsw-term span', build)
    if (anim) steps(build, [ph, term], (i) => (stage.dataset.p = String(i)))
    else {
      stage.dataset.p = '2'
      allOn([...ph, ...term])
    }
  }
}

function satellites(root, anim) {
  if (!root.classList.contains('sat')) return
  automation(root, anim)
  software(root, anim)
  if ($('.sat3d-hero, .sat3d-cfg', root)) {
    const signal = pageSignal()
    import('./sat3d').then((m) => {
      if (!signal.aborted) m.sat3d(root, signal, anim)
    })
  }
}

export { satellites }
