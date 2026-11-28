/**
 * The live globe. Loaded with a dynamic import from GlobeStage's effect, and handed the
 * dynamically imported `three` module, so neither ends up in the main bundle or in SSR.
 */
import { CITIES, HOME, SLOTS, VIEW, arcPoints, landDots, latLonToXYZ, rotate } from './geo'
import { fill, localSlot } from '@/content/i18n/home'
import { DOT_CLASS, LABEL_CLASS } from './labels'
import { PALETTES } from './palette'

const DEG = Math.PI / 180
const SPIN_SPEED = 0.045 // rad/s: one turn in about 2.3 minutes
const FLY = 1.6 // s for an email to cross
const REPLY = 1.4 // s for a reply to travel back
const LAUNCH_EVERY = 1.3 // s between emails
const MAX_ACTIVE = 5

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)
const clamp01 = (t) => Math.min(1, Math.max(0, t))
/** Comet head position along an arc: 0..1 while flying, then past 1 so the tail drains in. */
const headAt = (age, dur) => (age < dur ? easeInOut(clamp01(age / dur)) : 1 + (age - dur) * 0.7)

export function createGlobe(THREE, { host, overlay, onReady, text, palette: P = PALETTES.dark }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setClearColor(0x000000, 0)
  const canvas = renderer.domElement
  canvas.className = 'absolute inset-0 size-full'
  host.appendChild(canvas)

  const scene = new THREE.Scene()
  const half = 0.5 / VIEW.radius
  const camera = new THREE.OrthographicCamera(-half, half, half, -half, 0.1, 10)
  camera.position.set(0, 0, 4)

  // Hierarchy: pointer tilt > axial tilt > spin. Everything on the globe lives in `spin`.
  const tiltGroup = new THREE.Group()
  const axis = new THREE.Group()
  const spin = new THREE.Group()
  axis.rotation.x = VIEW.tilt * DEG
  spin.rotation.y = -VIEW.frontLon * DEG
  scene.add(tiltGroup)
  tiltGroup.add(axis)
  axis.add(spin)

  const v3 = (p, r = 1) => new THREE.Vector3(p[0] * r, p[1] * r, p[2] * r)

  // ---- Body: dark sphere with an indigo fresnel rim ----
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(1, 72, 48),
    new THREE.ShaderMaterial({
      uniforms: { uBase: { value: new THREE.Color(P.body) }, uRim: { value: new THREE.Color(P.rim) } },
      vertexShader: /* glsl */ `
        varying vec3 vN;
        void main() {
          vN = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uBase; uniform vec3 uRim; varying vec3 vN;
        void main() {
          float facing = clamp(vN.z, 0.0, 1.0);
          float rim = pow(1.0 - facing, 3.0);
          float light = clamp(dot(vN, normalize(vec3(-0.55, 0.6, 0.6))), 0.0, 1.0);
          vec3 c = uBase * (0.75 + 0.6 * light) + uRim * rim * 0.75;
          gl_FragColor = vec4(c, 1.0);
        }`,
    }),
  )
  spin.add(body)

  // ---- Atmosphere halo (back faces of a larger sphere, additive) ----
  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(1.16, 64, 32),
    new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color(P.halo) } },
      vertexShader: /* glsl */ `
        varying vec3 vN;
        void main() {
          vN = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor; varying vec3 vN;
        void main() {
          float g = pow(clamp(-vN.z, 0.0, 1.0), 2.2);
          gl_FragColor = vec4(uColor * g * 0.9, g * 0.9);
        }`,
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  )
  axis.add(halo)

  // ---- Graticule: latitude rings and meridians ----
  const grid = []
  const pushRing = (fn) => {
    for (let i = 0; i < 90; i++) grid.push(...fn(i * 4), ...fn((i + 1) * 4))
  }
  for (let lat = -60; lat <= 60; lat += 30) pushRing((lon) => latLonToXYZ(lat, lon - 180, 1.0015))
  for (let lon = -180; lon < 180; lon += 30) {
    for (let lat = -88; lat < 88; lat += 4) grid.push(...latLonToXYZ(lat, lon, 1.0015), ...latLonToXYZ(lat + 4, lon, 1.0015))
  }
  const gridGeo = new THREE.BufferGeometry()
  gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(grid, 3))
  spin.add(
    new THREE.LineSegments(
      gridGeo,
      new THREE.LineBasicMaterial({ color: P.grat, transparent: true, opacity: 0.13, depthWrite: false }),
    ),
  )

  // ---- Land dots ----
  const dots = landDots(16000)
  const dotPos = new Float32Array(dots.length * 3)
  const dotGlow = new Float32Array(dots.length)
  dots.forEach(([lat, lon], i) => {
    dotPos.set(latLonToXYZ(lat, lon, 1.003), i * 3)
    // A sprinkle of brighter "city light" dots, deterministic so it looks the same every visit.
    dotGlow[i] = (i * 7919) % 23 === 0 ? 1 : 0
  })
  const dotGeo = new THREE.BufferGeometry()
  dotGeo.setAttribute('position', new THREE.BufferAttribute(dotPos, 3))
  dotGeo.setAttribute('aGlow', new THREE.BufferAttribute(dotGlow, 1))
  const dotMat = new THREE.ShaderMaterial({
    uniforms: { uSize: { value: 2 }, uDim: { value: new THREE.Color(P.landDim) }, uLit: { value: new THREE.Color(P.landLit) } },
    vertexShader: /* glsl */ `
      uniform float uSize; attribute float aGlow; varying float vFacing; varying float vGlow;
      void main() {
        vFacing = normalize(normalMatrix * position).z;
        vGlow = aGlow;
        gl_PointSize = uSize * (1.0 + aGlow * 0.5);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uDim; uniform vec3 uLit; varying float vFacing; varying float vGlow;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        if (d > 0.5) discard;
        float edge = smoothstep(0.5, 0.2, d);
        float fade = smoothstep(0.0, 0.55, vFacing);
        vec3 col = mix(uDim, uLit, vGlow);
        gl_FragColor = vec4(col, edge * fade * (0.7 + 0.3 * vGlow));
      }`,
    transparent: true,
    depthWrite: false,
  })
  spin.add(new THREE.Points(dotGeo, dotMat))

  // ---- Soft glow sprite texture (arc heads) ----
  const glowCanvas = document.createElement('canvas')
  glowCanvas.width = glowCanvas.height = 64
  const g = glowCanvas.getContext('2d')
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.25, 'rgba(255,255,255,0.55)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 64, 64)
  const glowTex = new THREE.CanvasTexture(glowCanvas)

  // ---- Markers: home (London) and every lead city ----
  const up = new THREE.Vector3(0, 0, 1)
  const ringGeo = new THREE.RingGeometry(0.018, 0.026, 40)
  const orient = (mesh, normal) => mesh.quaternion.setFromUnitVectors(up, normal)

  const homeN = v3(latLonToXYZ(HOME.lat, HOME.lon))
  const homeRing = new THREE.Mesh(
    ringGeo,
    new THREE.MeshBasicMaterial({ color: P.marker, transparent: true, opacity: 0.7, depthWrite: false, side: THREE.DoubleSide }),
  )
  homeRing.position.copy(homeN).multiplyScalar(1.006)
  orient(homeRing, homeN)
  spin.add(homeRing)
  const homeDot = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: glowTex, color: P.marker, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
  )
  homeDot.position.copy(homeN).multiplyScalar(1.008)
  homeDot.scale.setScalar(0.06)
  spin.add(homeDot)

  const cityPos = new Float32Array(CITIES.length * 3)
  CITIES.forEach((c, i) => cityPos.set(latLonToXYZ(c.lat, c.lon, 1.006), i * 3))
  const cityGeo = new THREE.BufferGeometry()
  cityGeo.setAttribute('position', new THREE.BufferAttribute(cityPos, 3))
  const cityMat = new THREE.PointsMaterial({ color: P.city, size: 3.2, sizeAttenuation: false, transparent: true, opacity: 0.85, depthWrite: false })
  spin.add(new THREE.Points(cityGeo, cityMat))

  // ---- Arc geometry, one tube per city (reused by every email and reply to it) ----
  const arcVertex = /* glsl */ `
    varying float vT;
    void main() { vT = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`
  const arcFragment = /* glsl */ `
    uniform vec3 uColor; uniform float uHead; uniform float uTail; uniform float uTrail; uniform float uAlpha; uniform float uReverse;
    varying float vT;
    void main() {
      float t = uReverse > 0.5 ? 1.0 - vT : vT;
      float d = uHead - t;
      if (d < 0.0) discard;
      float comet = clamp(1.0 - d / uTail, 0.0, 1.0);
      float a = comet * comet + uTrail;
      gl_FragColor = vec4(uColor * (1.3 + comet), min(1.0, a) * uAlpha);
    }`
  const routes = CITIES.map((city) => {
    const pts = arcPoints(HOME, city, 72).map((p) => v3(p))
    const curve = new THREE.CatmullRomCurve3(pts)
    return { city, curve, geo: new THREE.TubeGeometry(curve, 128, 0.008, 6, false), normal: v3(latLonToXYZ(city.lat, city.lon)) }
  })

  const makeArcMat = (color, reverse) =>
    new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(color) },
        uHead: { value: 0 },
        uTail: { value: 0.32 },
        uTrail: { value: 0 },
        uAlpha: { value: 1 },
        uReverse: { value: reverse ? 1 : 0 },
      },
      vertexShader: arcVertex,
      fragmentShader: arcFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })

  const makeHead = (color) => {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
    )
    s.scale.setScalar(0.09)
    return s
  }

  const makeRipple = (color, normal) => {
    const m = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }),
    )
    m.position.copy(normal).multiplyScalar(1.007)
    orient(m, normal)
    m.visible = false
    return m
  }

  // ---- Labels (HTML overlay) ----
  const makeLabel = () => {
    const el = document.createElement('span')
    el.className = LABEL_CLASS
    el.style.opacity = '0'
    el.style.transition = 'opacity 0.35s ease'
    const dot = document.createElement('span')
    dot.className = DOT_CLASS
    const text = document.createElement('span')
    el.append(dot, text)
    overlay.appendChild(el)
    return { el, dot, text, tone: '', w: 0 }
  }
  const setLabel = (label, tone, copy) => {
    if (label.tone === tone && label.text.textContent === copy) return
    label.tone = tone
    label.dot.style.backgroundColor = P.tones[tone]
    label.text.textContent = copy
    label.w = 0
  }

  // ---- Event scheduler ----
  const events = []
  let clock = 0
  let nextLaunch = 0.2
  let cursor = 0
  const opening = ['New York', 'Berlin', 'São Paulo', 'Lagos'].map((n) => routes.find((r) => r.city.name === n))
  let slot = 0

  const facingAt = (normal, spinAngle) =>
    rotate([normal.x, normal.y, normal.z], spinAngle, VIEW.tilt * DEG)[2]

  const launch = () => {
    const busy = new Set(events.map((e) => e.route))
    const landSpin = spin.rotation.y + SPIN_SPEED * (FLY + 1)
    for (let tries = 0; tries < routes.length + opening.length; tries++) {
      // The first few emails echo the static globe, then Nova follows 09:42 round the world.
      const route = opening.length ? opening.shift() : routes[cursor]
      if (route === routes[cursor]) cursor = (cursor + 1) % routes.length
      if (busy.has(route) || facingAt(route.normal, landSpin) < 0.3) continue
      const roll = Math.random()
      const ev = {
        route,
        start: clock,
        reply: roll < 0.5,
        booked: roll < 0.28,
        slot: SLOTS[slot++ % SLOTS.length],
        sendMat: makeArcMat(P.tones.sent, false),
        replyMat: makeArcMat(P.tones.reply, true),
        sendHead: makeHead(P.tones.sent),
        replyHead: makeHead(P.tones.reply),
        ripple: makeRipple(P.tones.sent, route.normal),
        bookRipple: makeRipple(P.tones.booked, route.normal),
        label: makeLabel(),
      }
      ev.sendMesh = new THREE.Mesh(route.geo, ev.sendMat)
      ev.replyMesh = new THREE.Mesh(route.geo, ev.replyMat)
      ev.replyMesh.visible = false
      ev.replyHead.visible = false
      ev.end = FLY + (ev.booked ? REPLY + 4.6 : ev.reply ? REPLY + 3.6 : 3.4)
      spin.add(ev.sendMesh, ev.replyMesh, ev.sendHead, ev.replyHead, ev.ripple, ev.bookRipple)
      events.push(ev)
      return
    }
  }

  const disposeEvent = (ev) => {
    spin.remove(ev.sendMesh, ev.replyMesh, ev.sendHead, ev.replyHead, ev.ripple, ev.bookRipple)
    for (const m of [ev.sendMat, ev.replyMat, ev.sendHead.material, ev.replyHead.material, ev.ripple.material, ev.bookRipple.material]) m.dispose()
    ev.label.el.remove()
  }

  const ripple = (mesh, age, dur = 1.4) => {
    const k = age / dur
    mesh.visible = k >= 0 && k <= 1
    if (!mesh.visible) return
    mesh.scale.setScalar(1 + k * 3.2)
    mesh.material.opacity = (1 - k) * 0.9
  }

  const tmp = new THREE.Vector3()
  let width = 1
  let height = 1

  const updateEvent = (ev) => {
    const age = clock - ev.start
    const { curve, city, normal } = ev.route
    // Email out
    const head = headAt(Math.max(0, age), FLY)
    ev.sendMat.uniforms.uHead.value = head
    ev.sendMat.uniforms.uTrail.value = 0.6
    ev.sendMat.uniforms.uAlpha.value = clamp01((ev.end - age) / 1.2)
    ev.sendHead.visible = head < 1
    if (head < 1) ev.sendHead.position.copy(curve.getPointAt(head))
    ripple(ev.ripple, age - FLY)

    // Reply back
    const replyAt = FLY + 1.1
    if (ev.reply && age >= replyAt) {
      const r = headAt(age - replyAt, REPLY)
      ev.replyMesh.visible = true
      ev.replyMat.uniforms.uHead.value = r
      ev.replyMat.uniforms.uTrail.value = 0.3
      ev.replyMat.uniforms.uAlpha.value = clamp01((ev.end - age) / 1.2)
      ev.replyHead.visible = r < 1
      if (r < 1) ev.replyHead.position.copy(curve.getPointAt(1 - r))
    }
    const bookAt = replyAt + REPLY + 0.3
    if (ev.booked) ripple(ev.bookRipple, age - bookAt, 1.8)

    // Label copy follows the lead's state
    const home = text()
    const copy = home.globe.labels
    if (ev.booked && age >= bookAt) setLabel(ev.label, 'booked', fill(copy.bookedAt, { city: city.name, slot: localSlot(home, ev.slot) }))
    else if (ev.reply && age >= replyAt) setLabel(ev.label, 'reply', fill(copy.replied, { city: city.name }))
    else setLabel(ev.label, 'sent', fill(copy.sent, { city: city.name, time: '09:42' }))

    // Anchor the label near the city on screen; hide it on the far side.
    tmp.copy(normal).multiplyScalar(1.01).applyMatrix4(spin.matrixWorld)
    const facing = tmp.z
    tmp.project(camera)
    const x = ((tmp.x + 1) / 2) * width
    const y = ((1 - tmp.y) / 2) * height
    const shown = age >= FLY && age < ev.end - 0.6 && facing > 0.12
    ev.lx = x
    ev.ly = y
    ev.shown = shown
    ev.label.el.style.opacity = shown ? String(Math.min(1, (facing - 0.12) * 4)) : '0'
  }

  /** Place labels beside their cities, nudging later ones upwards so they never overlap. */
  const placeLabels = () => {
    const placed = []
    for (const ev of events) {
      const label = ev.label
      if (!label.w) label.w = label.el.offsetWidth
      const flip = ev.lx > width * 0.58
      const x = flip ? ev.lx - 10 - label.w : ev.lx + 10
      let y = ev.ly - 30
      if (ev.shown) {
        for (let k = 0; k < 6; k++) {
          const hit = placed.find((b) => x < b.x + b.w + 6 && x + label.w + 6 > b.x && Math.abs(y - b.y) < 26)
          if (!hit) break
          y = hit.y - 26
        }
        placed.push({ x, y, w: label.w })
      }
      label.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
    }
  }

  // ---- Pointer tilt (desktop only) ----
  const target = { x: 0, y: 0 }
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const onPointer = (e) => {
    const rect = host.getBoundingClientRect()
    const nx = (e.clientX - (rect.left + rect.width / 2)) / window.innerWidth
    const ny = (e.clientY - (rect.top + rect.height / 2)) / window.innerHeight
    target.y = Math.max(-1, Math.min(1, nx)) * 0.22
    target.x = Math.max(-1, Math.min(1, ny)) * 0.16
  }
  if (fine) window.addEventListener('pointermove', onPointer, { passive: true })

  // ---- Size ----
  const resize = () => {
    width = host.clientWidth || 1
    height = host.clientHeight || 1
    renderer.setSize(width, height, false)
    const aspect = width / height
    camera.left = -half * Math.max(1, aspect)
    camera.right = half * Math.max(1, aspect)
    camera.top = half / Math.min(1, aspect)
    camera.bottom = -half / Math.min(1, aspect)
    camera.updateProjectionMatrix()
    dotMat.uniforms.uSize.value = Math.max(1.8, (width / 400) * 2.6) * renderer.getPixelRatio()
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(host)

  // ---- Loop (paused off-screen and in hidden tabs) ----
  let raf = 0
  let last = 0
  let onScreen = true
  let ready = false
  const frame = (now) => {
    raf = requestAnimationFrame(frame)
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
    last = now
    clock += dt
    spin.rotation.y += SPIN_SPEED * dt
    tiltGroup.rotation.x += (target.x - tiltGroup.rotation.x) * Math.min(1, dt * 3)
    tiltGroup.rotation.y += (target.y - tiltGroup.rotation.y) * Math.min(1, dt * 3)
    const pulse = (clock % 2.4) / 2.4
    homeRing.scale.setScalar(1 + pulse * 1.6)
    homeRing.material.opacity = 0.75 * (1 - pulse)

    if (clock >= nextLaunch) {
      if (events.length < MAX_ACTIVE) launch()
      nextLaunch = clock + LAUNCH_EVERY
    }
    scene.updateMatrixWorld()
    for (let i = events.length - 1; i >= 0; i--) {
      const ev = events[i]
      if (clock - ev.start > ev.end) {
        disposeEvent(ev)
        events.splice(i, 1)
      } else updateEvent(ev)
    }
    placeLabels()
    renderer.render(scene, camera)
    if (!ready) {
      ready = true
      onReady?.()
    }
  }
  const sync = () => {
    const run = onScreen && document.visibilityState === 'visible'
    if (run && !raf) {
      last = 0
      raf = requestAnimationFrame(frame)
    } else if (!run && raf) {
      cancelAnimationFrame(raf)
      raf = 0
    }
  }
  const io = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    sync()
  })
  io.observe(host)
  document.addEventListener('visibilitychange', sync)
  sync()

  return {
    dispose() {
      cancelAnimationFrame(raf)
      raf = 0
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('pointermove', onPointer)
      for (const ev of events) disposeEvent(ev)
      events.length = 0
      routes.forEach((r) => r.geo.dispose())
      scene.traverse((obj) => {
        obj.geometry?.dispose()
        const mats = Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : []
        mats.forEach((m) => m.dispose())
      })
      glowTex.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
      overlay.replaceChildren()
    },
  }
}
