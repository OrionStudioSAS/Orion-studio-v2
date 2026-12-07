import { $, FINE, RM } from './core'

/* ---------- Le curseur : une étoile qui trace des constellations ----------
   - l'étoile : cinq branches, qui scintille au repos ;
   - en mouvement : le geste sème des étoiles, reliées entre elles comme sur une carte du ciel,
     qui s'éteignent doucement ;
   - sur un lien ou un bouton : l'étoile se fait petite et pivote d'un huitième de tour ; les boutons
     sont légèrement attirés par la souris ;
   - sur une grande carte : une étiquette fixe, sans animation ;
   - dans un champ de texte : un curseur de saisie ;
   - au clic : une étoile s'ouvre en pivotant, une étoile plus brillante reste épinglée quelques secondes, et les étoiles
     épinglées proches se relient : on peut dessiner sa propre constellation.
   L'étoile du curseur prend la couleur inverse du fond (mix-blend-mode: difference, dans le CSS).
   Les constellations suivent le fond sous la souris : encre sombre sur les fonds clairs ou orange,
   blanc sur les fonds sombres et les images, avec un léger halo de la couleur opposée. */

const SEL =
  '[data-cur], a, button, [role=button], [role=checkbox], summary, select, input, textarea, [contenteditable=true]'
const TEXTE =
  'input:not([type=checkbox]):not([type=radio]):not([type=submit]):not([type=button]):not([type=range]), textarea, [contenteditable=true]'
const ENCRE = '#0e0e0c',
  BLANC = '#ffffff'

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

/** La luminance relative (WCAG) d'une couleur rgb(a), ou null si elle est trop transparente. */
function luminance(css) {
  const m = css.match(/[\d.]+/g)
  if (!m || (m.length > 3 && +m[3] < 0.5)) return null
  const [r, g, b] = m.slice(0, 3).map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** Le fond sous ce point : true s'il est clair (l'encre sombre y contraste mieux que le blanc). */
function fondClair(el) {
  for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
    if (/^(IMG|VIDEO|CANVAS|PICTURE|IFRAME|svg)$/.test(e.tagName)) return false
    const s = getComputedStyle(e)
    if (s.backgroundImage !== 'none' && !s.backgroundImage.startsWith('linear-gradient')) return false
    const L = luminance(s.backgroundColor)
    // contraste avec le noir (L+0.05)/0.05 contre le blanc 1.05/(L+0.05) : égaux vers L = 0.18
    if (L !== null) return L > 0.18
  }
  return true
}

/** Ce que le curseur doit devenir au-dessus de cet élément. */
function lire(el) {
  const t = el && el.closest ? el.closest(SEL) : null
  if (!t || t.closest('.curs')) return { mode: '', t: null }
  if (t.matches(TEXTE)) return { mode: 'text', t }
  if (t.dataset.cur) return { mode: 'label', t, txt: t.dataset.cur }
  const r = t.getBoundingClientRect()
  const href = t.getAttribute('href') || ''
  // les grandes surfaces (cartes, captures) reçoivent une étiquette
  if (r.width * r.height > 420 * 260 && href) {
    const txt =
      t.target === '_blank'
        ? 'Ouvrir le site'
        : href.startsWith('/ressources/')
          ? 'Lire l’article'
          : href.startsWith('/realisations/')
            ? 'Voir le projet'
            : 'Voir'
    return { mode: 'label', t, txt }
  }
  // seuls les boutons (pas les liens dans le texte) sont attirés par la souris
  const aimant =
    !t.matches('.lr-link') && getComputedStyle(t).display !== 'inline' && r.width < 420 && r.height < 120
  return { mode: 'link', t, aimant }
}

export function curseur() {
  const root = $('.curs')
  if (!FINE || RM || !root) return
  // une seule instance à la fois : au rechargement à chaud, l'ancienne s'arrête (écouteurs et boucle)
  window.__cursStop?.()
  const fin = new AbortController(),
    signal = fin.signal
  window.__cursStop = () => fin.abort()
  document.body.classList.add('has-cur')
  root.classList.add('is-out')

  const cv = $('.cur-cv', root),
    ctx = cv.getContext('2d'),
    st = $('.cur-st', root),
    lab = $('.cur-lab', root),
    labT = $('.cur-lab span', root)

  let W = 0,
    H = 0
  const taille = () => {
    const dpr = Math.min(2, devicePixelRatio || 1)
    W = innerWidth
    H = innerHeight
    cv.width = W * dpr
    cv.height = H * dpr
    cv.style.width = W + 'px'
    cv.style.height = H + 'px'
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  taille()
  addEventListener('resize', taille, { signal })

  let mx = -200,
    my = -200,
    sx = mx, // l'étoile suit la souris avec un rien de retard
    sy = my,
    px = mx,
    py = my,
    vu = false,
    bas = false,
    repos = 0,
    route = 0, // la distance parcourue depuis la dernière étoile
    pas = 70, // la distance avant la prochaine
    last = performance.now(),
    mode = '',
    cible = null,
    aimant = null,
    relire = false,
    clair = false,
    sonde = 0
  const lache = new Set() // les boutons qui reviennent à leur place
  /** Les étoiles semées : position, naissance, durée de vie, taille, reliée à la précédente, épinglée, couleur. */
  const etoiles = [],
    ondes = []

  const teinter = (el) => {
    const c = fondClair(el)
    if (c === clair) return
    clair = c
    root.classList.toggle('is-clair', clair)
  }
  const encre = () => (clair ? ENCRE : BLANC)

  const etoile = (x, y, o = {}) => {
    const prec = etoiles[etoiles.length - 1],
      now = performance.now()
    etoiles.push({
      x,
      y,
      t0: now,
      vie: o.pin ? 6 : 1.5 + Math.random() * 0.7,
      s: o.s || (Math.random() < 0.3 ? 2 : 1),
      // reliée à la précédente si le geste est continu
      trait: !o.pin && !!prec && !prec.pin && now - prec.t0 < 500,
      pin: !!o.pin,
      c: encre(),
      tw: Math.random() * 6,
      al: 0,
    })
    if (etoiles.length > 90) {
      const i = etoiles.findIndex((e) => !e.pin)
      etoiles.splice(i < 0 ? 0 : i, 1)
    }
  }

  const relacher = () => {
    if (aimant) lache.add(aimant)
    aimant = null
  }

  const poser = (el) => {
    teinter(el)
    const n = lire(el)
    if (n.t === cible && n.mode === mode) {
      if (n.mode === 'label') labT.textContent = n.txt
      return
    }
    mode = n.mode
    cible = n.t
    root.classList.toggle('is-link', mode === 'link')
    root.classList.toggle('is-label', mode === 'label')
    root.classList.toggle('is-text', mode === 'text')
    relacher()
    if (mode === 'link' && n.aimant) {
      aimant = cible
      lache.delete(aimant)
    }
    if (mode === 'label') labT.textContent = n.txt
  }

  addEventListener(
    'mousemove',
    (e) => {
      mx = e.clientX
      my = e.clientY
      if (!vu) {
        vu = true
        sx = px = mx
        sy = py = my
        root.classList.remove('is-out')
      }
    },
    { passive: true, signal },
  )
  document.addEventListener('mouseover', (e) => poser(e.target), { signal })
  // au défilement, l'élément sous la souris change sans que la souris bouge
  addEventListener('scroll', () => (relire = true), { passive: true, signal })
  document.documentElement.addEventListener('mouseleave', () => root.classList.add('is-out'), { signal })
  document.documentElement.addEventListener('mouseenter', () => vu && root.classList.remove('is-out'), {
    signal,
  })
  addEventListener(
    'mousedown',
    () => {
      bas = true
      root.classList.add('is-down')
      etoile(mx, my, { pin: true, s: 3 })
      ondes.push({ x: mx, y: my, t0: performance.now(), c: encre() })
    },
    { signal },
  )
  addEventListener(
    'mouseup',
    () => {
      bas = false
      root.classList.remove('is-down')
    },
    { signal },
  )
  addEventListener('click', () => requestAnimationFrame(() => cible && poser(cible)), { signal })

  /** Une étoile en pixels : un point, ou une petite croix pour les plus brillantes. */
  const astre = (x, y, s) => {
    x = Math.round(x)
    y = Math.round(y)
    if (s === 1) return ctx.fillRect(x - 1, y - 1, 2, 2)
    const b = s === 3 ? 2 : 1
    ctx.fillRect(x - b, y - b, b * 2, b * 2)
    ctx.fillRect(x - b - 2 * s, y, 2 * s, 1)
    ctx.fillRect(x + b, y, 2 * s, 1)
    ctx.fillRect(x, y - b - 2 * s, 1, 2 * s)
    ctx.fillRect(x, y + b, 1, 2 * s)
  }
  const trait = (a, b, al) => {
    if (al <= 0.01) return
    ctx.globalAlpha = al
    ctx.strokeStyle = a.c
    ctx.beginPath()
    ctx.moveTo(a.x, a.y)
    ctx.lineTo(b.x, b.y)
    ctx.stroke()
  }

  const dessiner = (now) => {
    ctx.clearRect(0, 0, W, H)
    ctx.lineWidth = 1
    // l'éclat de chaque étoile : s'allume vite, s'éteint lentement
    for (let i = etoiles.length - 1; i >= 0; i--) {
      const e = etoiles[i],
        a = (now - e.t0) / 1000 / e.vie
      if (a >= 1) {
        etoiles.splice(i, 1)
        continue
      }
      e.al = Math.min(1, a * 12) * (1 - a * a)
    }
    // les traits : le fil du geste, puis un lien vers une voisine (trois pour les étoiles épinglées)
    for (let i = 0; i < etoiles.length; i++) {
      const e = etoiles[i]
      if (e.trait && i > 0) trait(etoiles[i - 1], e, Math.min(e.al, etoiles[i - 1].al) * 0.6)
      let liens = 0
      for (let j = i - 2; j >= 0 && liens < (e.pin ? 3 : 1); j--) {
        const f = etoiles[j]
        if (e.pin !== f.pin) continue
        if (Math.hypot(e.x - f.x, e.y - f.y) < (e.pin ? 320 : 120)) {
          liens++
          trait(e, f, Math.min(e.al, f.al) * (e.pin ? 0.65 : 0.25))
        }
      }
    }
    // le trait vivant, de la dernière étoile à l'étoile du curseur
    const der = etoiles[etoiles.length - 1]
    if (der && !der.pin && mode === '' && now - der.t0 < 450) trait(der, { x: sx, y: sy }, der.al * 0.4)
    // les étoiles, avec un halo de la couleur opposée pour rester lisibles sur les images
    for (const e of etoiles) {
      ctx.globalAlpha = e.al * (0.75 + 0.25 * Math.sin(now / 140 + e.tw))
      ctx.shadowColor = e.c === BLANC ? 'rgba(0,0,0,.45)' : 'rgba(255,255,255,.5)'
      ctx.shadowBlur = 3
      ctx.fillStyle = e.c
      astre(e.x, e.y, e.s)
    }
    ctx.shadowBlur = 0
    // l'éclat du clic : une étoile à cinq branches qui s'ouvre en pivotant
    for (let i = ondes.length - 1; i >= 0; i--) {
      const o = ondes[i],
        t = (now - o.t0) / 600
      if (t >= 1) {
        ondes.splice(i, 1)
        continue
      }
      const e = 1 - (1 - t) ** 3,
        r = 7 + e * 40,
        rot = e * (Math.PI / 5)
      ctx.globalAlpha = (1 - t) * 0.85
      ctx.strokeStyle = o.c
      ctx.lineWidth = 1.5
      ctx.beginPath()
      for (let k = 0; k < 10; k++) {
        // cinq pointes, un creux entre deux : la même étoile que le curseur
        const a = rot + (k * Math.PI) / 5 - Math.PI / 2,
          d = k % 2 ? r * 0.41 : r
        ctx[k ? 'lineTo' : 'moveTo'](o.x + Math.cos(a) * d, o.y + Math.sin(a) * d)
      }
      ctx.closePath()
      ctx.stroke()
      ctx.lineWidth = 1
    }
    ctx.globalAlpha = 1
  }

  const boucle = (now) => {
    if (signal.aborted) return
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    if (relire || (cible && !cible.isConnected)) {
      relire = false
      if (vu) poser(document.elementFromPoint(mx, my))
    }
    // la couleur du fond est relue régulièrement (les fonds changent au défilement)
    if (vu && now - sonde > 180) {
      sonde = now
      teinter(document.elementFromPoint(mx, my))
    }

    const d = Math.hypot(mx - px, my - py)
    // une étoile tous les 50 à 120 px de geste
    if (vu && mode !== 'text' && mode !== 'label') {
      route += d
      if (route > pas) {
        route = 0
        pas = 50 + Math.random() * 70
        etoile(mx + (Math.random() - 0.5) * 14, my + (Math.random() - 0.5) * 14)
      }
    }
    px = mx
    py = my
    repos = d > 0.5 ? 0 : repos + dt
    root.classList.toggle('is-idle', repos > 1.5 && mode === '')

    sx += (mx - sx) * 0.5
    sy += (my - sy) * 0.5
    st.style.transform = `translate3d(${sx}px,${sy}px,0)`

    // l'aimant : le bouton survolé glisse un peu vers la souris, les autres reviennent
    if (aimant) {
      const r = aimant.getBoundingClientRect(),
        ox = aimant.__ax || 0,
        oy = aimant.__ay || 0,
        cx = r.left - ox + r.width / 2,
        cy = r.top - oy + r.height / 2,
        tx = clamp((mx - cx) * 0.22, -10, 10),
        ty = clamp((my - cy) * 0.3, -6, 6)
      aimant.__ax = ox + (tx - ox) * 0.2
      aimant.__ay = oy + (ty - oy) * 0.2
      aimant.style.translate = `${aimant.__ax.toFixed(2)}px ${aimant.__ay.toFixed(2)}px`
    }
    for (const el of lache) {
      el.__ax = (el.__ax || 0) * 0.82
      el.__ay = (el.__ay || 0) * 0.82
      if (Math.abs(el.__ax) + Math.abs(el.__ay) < 0.05) {
        el.style.translate = ''
        el.__ax = el.__ay = 0
        lache.delete(el)
      } else el.style.translate = `${el.__ax.toFixed(2)}px ${el.__ay.toFixed(2)}px`
    }

    // l'étiquette est collée à la souris, sans retard ni effet
    lab.style.transform = `translate3d(${mx}px,${my}px,0)`

    dessiner(now)
    requestAnimationFrame(boucle)
  }
  requestAnimationFrame(boucle)
}
