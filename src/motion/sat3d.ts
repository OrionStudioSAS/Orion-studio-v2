import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/**
 * La vraie 3D d'Orion 3D, et seulement là : le logo d'Orion Studio en voxels dans l'ouverture,
 * et un fauteuil qui se configure au défilement. Chaque scène ne dessine que quand on la voit,
 * et tout est libéré quand la page se démonte.
 */

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const smooth = (t: number) => {
  const x = clamp(t)
  return x * x * (3 - 2 * x)
}
const damp = (a: number, b: number, k: number, dt: number) => a + (b - a) * (1 - Math.exp(-k * dt))

const ORANGE = new THREE.Color('#ff4d1a')
const COLORS = ['#ff4d1a', '#f1ede4', '#2b3a67'].map((c) => new THREE.Color(c))

/** Avancement du défilement dans une section collante : 0 en haut, 1 quand elle s'en va. */
const progress = (sec: HTMLElement) => {
  const r = sec.getBoundingClientRect()
  return clamp(-r.top / Math.max(1, r.height - innerHeight))
}

/** Le moteur commun : rendu, taille, boucle, visibilité, nettoyage. */
function stage(canvas: HTMLCanvasElement, signal: AbortSignal, anim: boolean, fov = 35) {
  const mobile = innerWidth < 820
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = env
  scene.environmentIntensity = 0.55
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 120)
  scene.add(new THREE.HemisphereLight(0xc9d6ff, 0x140c24, 0.6))
  const key = new THREE.DirectionalLight(0xffffff, 2.4)
  key.position.set(4, 6, 7)
  scene.add(key)
  const rim = new THREE.PointLight(0xff4d1a, 40, 22, 1.6)
  rim.position.set(-4, -1.5, 2)
  scene.add(rim)

  const resize = () => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  resize()
  addEventListener('resize', resize, { signal })

  let visible = false
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
  io.observe(canvas)

  let raf = 0
  let last = performance.now()
  const loop = (fn: (dt: number, t: number) => void) => {
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!visible && anim) return
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      fn(dt, now / 1000)
      renderer.render(scene, camera)
    }
    raf = requestAnimationFrame(frame)
  }

  signal.addEventListener('abort', () => {
    cancelAnimationFrame(raf)
    io.disconnect()
    scene.traverse((o) => {
      const m = o as THREE.Mesh
      if (m.geometry) m.geometry.dispose()
      const mat = m.material as THREE.Material | THREE.Material[] | undefined
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose())
      else mat?.dispose()
    })
    env.dispose()
    pmrem.dispose()
    renderer.dispose()
  })
  return { renderer, scene, camera, loop, mobile }
}

/** Lit les pixels d'une image pour en faire des voxels. */
function readPixels(src: string, size: number): Promise<{ x: number; y: number }[]> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      const c = document.createElement('canvas')
      c.width = c.height = size
      const ctx = c.getContext('2d', { willReadFrequently: true })!
      ctx.drawImage(img, 0, 0, size, size)
      const d = ctx.getImageData(0, 0, size, size).data
      const out: { x: number; y: number }[] = []
      for (let y = 0; y < size; y++)
        for (let x = 0; x < size; x++) if (d[(y * size + x) * 4 + 3] > 110) out.push({ x, y })
      resolve(out)
    }
    img.onerror = () => resolve([])
    img.src = src
  })
}

/* ---------- l'ouverture : le logo d'Orion Studio, pixel par pixel, en volume ---------- */

function logo(canvas: HTMLCanvasElement, sec: HTMLElement, signal: AbortSignal, anim: boolean) {
  const { scene, camera, loop, mobile } = stage(canvas, signal, anim)
  camera.position.set(0, 0, 11)

  // des étoiles tout autour
  const N = mobile ? 600 : 1200
  const pos = new Float32Array(N * 3)
  for (let i = 0; i < N; i++) {
    const r = 18 + Math.random() * 30
    const t = Math.random() * Math.PI * 2
    const p = Math.acos(2 * Math.random() - 1)
    pos.set([r * Math.sin(p) * Math.cos(t), r * Math.sin(p) * Math.sin(t), r * Math.cos(p) - 10], i * 3)
  }
  const sg = new THREE.BufferGeometry()
  sg.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  const sky = new THREE.Points(
    sg,
    new THREE.PointsMaterial({ color: 0xffffff, size: 0.09, transparent: true, opacity: 0.85 }),
  )
  scene.add(sky)

  const group = new THREE.Group()
  scene.add(group)
  const VOX = 0.13
  const DEPTH = 3
  let vox: THREE.InstancedMesh | null = null
  const base: THREE.Vector3[] = []
  const dirs: THREE.Vector3[] = []
  const spins: THREE.Vector3[] = []
  readPixels('/px/omark-214dbacb.svg', 26).then((px) => {
    if (signal.aborted) return
    const geo = new RoundedBoxGeometry(VOX * 0.94, VOX * 0.94, VOX * 0.94, 2, VOX * 0.16)
    const mat = new THREE.MeshStandardMaterial({ roughness: 0.38, metalness: 0.08 })
    vox = new THREE.InstancedMesh(geo, mat, px.length * DEPTH)
    let k = 0
    for (const p of px)
      for (let z = 0; z < DEPTH; z++) {
        base.push(new THREE.Vector3((p.x - 12.5) * VOX, (12.5 - p.y) * VOX, (z - (DEPTH - 1) / 2) * VOX))
        const d = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.3).normalize()
        dirs.push(d.multiplyScalar(0.9 + Math.random() * 2.2))
        spins.push(new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6))
        vox.setColorAt(k++, ORANGE.clone().multiplyScalar(z === DEPTH - 1 ? 1 : 0.7 + z * 0.1))
      }
    group.add(vox)
  })
  const m4 = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const e3 = new THREE.Euler()
  const v3 = new THREE.Vector3()
  const one = new THREE.Vector3(1, 1, 1)
  const place = (e: number) => {
    if (!vox) return
    for (let i = 0; i < base.length; i++) {
      v3.copy(base[i]).addScaledVector(dirs[i], e)
      q.setFromEuler(e3.set(spins[i].x * e, spins[i].y * e, spins[i].z * e))
      m4.compose(v3, q, one)
      vox.setMatrixAt(i, m4)
    }
    vox.instanceMatrix.needsUpdate = true
  }

  // la souris fait tourner le logo
  let mx = 0
  let my = 0
  addEventListener(
    'pointermove',
    (e) => {
      mx = (e.clientX / innerWidth) * 2 - 1
      my = (e.clientY / innerHeight) * 2 - 1
    },
    { signal },
  )

  // sur ordinateur le logo est à droite du texte, sur mobile en haut
  const at = () => (innerWidth < 820 ? { x: 0, y: 1.75, s: 0.5 } : { x: 2.9, y: 0.1, s: 1 })
  let ex = anim ? 1.4 : 0
  let ry = 0
  let rx = 0
  loop((dt, t) => {
    const p = progress(sec)
    // il se monte à l'arrivée, puis se défait doucement quand on descend
    ex = damp(ex, anim ? smooth(p * 1.6) * 1.8 : 0, 3, dt)
    place(ex)
    const a = at()
    group.position.set(a.x, a.y + p * 1.2, 0)
    group.scale.setScalar(a.s)
    ry = damp(ry, (anim ? Math.sin(t * 0.4) * 0.35 : 0) + mx * 0.5, 4, dt)
    rx = damp(rx, my * 0.3, 4, dt)
    group.rotation.set(rx, ry - 0.25, 0)
    sky.rotation.y = t * 0.01
  })
}

/* ---------- le chapitre signature : un fauteuil qui se configure au défilement ---------- */

let glow: THREE.Texture | null = null
function glowTexture() {
  if (glow) return glow
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.25, 'rgba(255,255,255,0.35)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 64, 64)
  glow = new THREE.CanvasTexture(c)
  return glow
}

function sofa(canvas: HTMLCanvasElement, sec: HTMLElement, signal: AbortSignal, anim: boolean) {
  const { scene, camera, loop } = stage(canvas, signal, anim, 32)
  camera.position.set(0, 1.9, 6.4)
  camera.lookAt(0, 0.5, 0)

  const product = new THREE.Group()
  scene.add(product)
  const fabric = new THREE.MeshPhysicalMaterial({ color: ORANGE, roughness: 0.92, sheen: 1, sheenRoughness: 0.6 })
  const dark = new THREE.MeshStandardMaterial({ color: 0x15151a, roughness: 0.5, metalness: 0.4 })
  const W = 1.1
  const mods: THREE.Group[] = []
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Group()
    const seat = new THREE.Mesh(new RoundedBoxGeometry(W - 0.04, 0.24, 0.95, 4, 0.09), fabric)
    seat.position.set(0, 0.5, 0.05)
    const bottom = new THREE.Mesh(new RoundedBoxGeometry(W, 0.3, 1.05, 2, 0.04), fabric)
    bottom.position.set(0, 0.24, 0)
    const back = new THREE.Mesh(new RoundedBoxGeometry(W - 0.04, 0.7, 0.26, 4, 0.1), fabric)
    back.position.set(0, 0.88, -0.4)
    back.rotation.x = -0.12
    m.add(seat, bottom, back)
    product.add(m)
    mods.push(m)
  }
  const arms = [0, 1].map(() => {
    const a = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.66, 1.05, 4, 0.09), fabric)
    a.position.y = 0.42
    product.add(a)
    return a
  })
  const legs = [0, 1, 2, 3].map(() => {
    const l = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.025, 0.12, 12), dark)
    l.position.y = 0.04
    product.add(l)
    return l
  })
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3, 3),
    new THREE.MeshBasicMaterial({
      color: 0x000000,
      alphaMap: glowTexture(),
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
    }),
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = -0.02
  product.add(shadow)
  const layout = (n: number) => {
    const span = W * n
    mods.forEach((m, i) => {
      const s = clamp(n - i)
      m.visible = s > 0.01
      m.scale.set(Math.max(0.001, s), 1, 1)
      m.position.x = (i + 0.5 * s) * W - span / 2
    })
    arms[0].position.x = -span / 2 - 0.12
    arms[1].position.x = span / 2 + 0.12
    legs.forEach((l, i) => {
      l.position.x = (i % 2 ? 1 : -1) * (span / 2 + 0.06)
      l.position.z = i < 2 ? 0.42 : -0.42
    })
    shadow.scale.set(0.6 + span * 0.45, 0.75, 1)
  }

  // les choix affichés à côté : on allume celui que montre le fauteuil
  const groups = [...sec.querySelectorAll<HTMLElement>('.sat3d-g')]
  const mark = (g: number, i: number) => {
    groups.forEach((el, gi) => el.classList.toggle('cur', gi === g))
    groups[g]?.querySelectorAll('.sat3d-chip').forEach((c, ci) => c.classList.toggle('on', ci === i))
  }

  const col = new THREE.Color()
  let n = 1
  let rough = 0.92
  let sheen = 1
  let spin = 0
  loop((dt, t) => {
    const p = progress(sec)
    // la couleur, puis la taille, puis la matière
    const c = clamp(p / 0.36) * 2
    const ci = Math.min(2, Math.round(c))
    const places = 1 + Math.round(clamp((p - 0.36) / 0.3) * 2)
    const cuir = p > 0.78
    if (p < 0.36) mark(0, ci)
    else if (p < 0.72) mark(1, places - 1)
    else mark(2, cuir ? 1 : 0)
    // les valeurs déjà choisies restent visibles dans leurs groupes
    groups[0]?.querySelectorAll('.sat3d-chip').forEach((x, i) => x.classList.toggle('on', i === ci))
    if (p >= 0.36) groups[1]?.querySelectorAll('.sat3d-chip').forEach((x, i) => x.classList.toggle('on', i === places - 1))

    col.copy(COLORS[ci])
    fabric.color.lerp(col, 1 - Math.exp(-6 * dt))
    n = damp(n, places, 5, dt)
    layout(n)
    rough = damp(rough, cuir ? 0.38 : 0.92, 5, dt)
    sheen = damp(sheen, cuir ? 0 : 1, 5, dt)
    fabric.roughness = rough
    fabric.sheen = sheen
    fabric.clearcoat = 1 - sheen
    spin = damp(spin, (anim ? Math.sin(t * 0.35) * 0.4 : 0) + (p - 0.5) * 0.9, 3, dt)
    product.rotation.y = spin - 0.3
    product.position.x = innerWidth < 820 ? 0 : 1.25
    product.position.y = innerWidth < 820 ? 0.55 : 0
    // plus il y a de places, plus on recule : le fauteuil reste dans le cadre
    if (innerWidth < 820) {
      // sur mobile l'écran est étroit : le fauteuil tient dans la largeur visible
      const seen = 2 * camera.position.length() * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect
      product.scale.setScalar(Math.min(0.9, (seen * 0.86) / (W * n + 0.5)))
    } else product.scale.setScalar(1.15 - 0.15 * n)
  })
}

/** Branche la 3D des pages d'Orion 3D. */
export function sat3d(root: HTMLElement, signal: AbortSignal, anim: boolean) {
  const hero = root.querySelector<HTMLElement>('.sat3d-hero')
  const cfg = root.querySelector<HTMLElement>('.sat3d-cfg')
  const ok = (() => {
    try {
      return !!document.createElement('canvas').getContext('webgl2')
    } catch {
      return false
    }
  })()
  if (!ok) {
    root.classList.add('sat3d-off')
    return
  }
  if (hero) logo(hero.querySelector('canvas')!, hero, signal, anim)
  if (cfg) sofa(cfg.querySelector('canvas')!, cfg, signal, anim)
}
