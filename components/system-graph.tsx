"use client"

import { useEffect, useRef } from "react"

type Tech = { name: string; category: string; level: number; description: string }

// Where each technology sits in the request path: client on the left, API and workers in the middle, data on the right, infra underneath.
const LAYOUT: Record<string, [number, number, number]> = {
  "Tailwind CSS": [-6.2, 2.0, -1.4],
  React: [-5.2, 0.9, 0.8],
  "Next.js": [-5.0, -0.6, -0.8],
  "React Native": [-5.4, -1.9, 0.6],
  TypeScript: [-2.8, 2.9, 0.4],
  Python: [0.2, 3.1, -0.8],
  Django: [-0.6, 0.9, 0],
  "Node.js": [-1.8, -1.1, 0.8],
  "Express.js": [0.4, -1.5, -0.6],
  Celery: [1.8, 1.5, 0.9],
  Go: [2.2, -0.5, 1.8],
  "Spring Boot": [-0.8, -2.7, 1.6],
  Java: [-1.4, 3.9, -1.4],
  RabbitMQ: [2.6, 0.3, -1.8],
  Kafka: [1.8, -2.4, -1.4],
  MySQL: [3.8, 0.5, -0.6],
  MongoDB: [3.5, -1.7, 0.5],
  Redis: [4.0, 2.4, 1.0],
  Docker: [0.6, -3.5, 0.5],
  AWS: [3.2, -3.4, -1.0],
}

const EDGES: [string, string][] = [
  ["Tailwind CSS", "React"],
  ["React", "Next.js"],
  ["Next.js", "Node.js"],
  ["React", "Django"],
  ["React Native", "Express.js"],
  ["TypeScript", "Node.js"],
  ["TypeScript", "Next.js"],
  ["Python", "Django"],
  ["Python", "Celery"],
  ["Node.js", "Express.js"],
  ["Express.js", "MongoDB"],
  ["Django", "MySQL"],
  ["Django", "Celery"],
  ["Django", "Redis"],
  ["Celery", "Redis"],
  ["Celery", "MySQL"],
  ["Docker", "Django"],
  ["Docker", "Node.js"],
  ["AWS", "Docker"],
  ["AWS", "Django"],
  ["Go", "Redis"],
  ["Go", "MySQL"],
  ["Docker", "Go"],
  ["Java", "Spring Boot"],
  ["Spring Boot", "MySQL"],
  ["Spring Boot", "Kafka"],
  ["Go", "Kafka"],
  ["Django", "RabbitMQ"],
  ["Celery", "RabbitMQ"],
  ["Node.js", "RabbitMQ"],
  ["Docker", "Spring Boot"],
]

const CLIENT_SIDE = new Set(["frontend", "mobile"])

// three.Color cannot parse oklch, so let the browser paint the token and read the pixel back.
function tokenColor(name: string) {
  const c = document.createElement("canvas")
  c.width = c.height = 1
  const ctx = c.getContext("2d")!
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "#888"
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return (r << 16) | (g << 8) | b
}

export function SystemGraph({
  techs,
  active,
  shown,
  onHover,
}: {
  techs: Tech[]
  active?: string
  shown: string[]
  onHover: (name: string) => void
}) {
  const hostRef = useRef<HTMLDivElement>(null)
  const labelsRef = useRef<HTMLDivElement>(null)
  const state = useRef({ active, shown, onHover })
  state.current = { active, shown, onHover }

  useEffect(() => {
    const host = hostRef.current
    const labelHost = labelsRef.current
    if (!host || !labelHost) return
    let disposed = false
    let cleanup = () => {}

    import("three").then((THREE) => {
      if (disposed) return
      let renderer: InstanceType<typeof THREE.WebGLRenderer>
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      } catch {
        return // no WebGL: the bar list beside the figure carries the same data
      }
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      const accent = tokenColor("--color-accent")
      const focus = tokenColor("--color-focus")
      const muted = tokenColor("--color-muted")
      const rule = tokenColor("--color-rule-strong")
      const signal = tokenColor("--color-code-string")

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.domElement.setAttribute("aria-hidden", "true")
      host.prepend(renderer.domElement)

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
      camera.position.set(0, 1.4, 13)
      const world = new THREE.Group()
      scene.add(world)

      const floor = new THREE.GridHelper(26, 26, rule, rule)
      floor.position.y = -4.6
      ;(floor.material as InstanceType<typeof THREE.Material>).transparent = true
      ;(floor.material as InstanceType<typeof THREE.Material>).opacity = 0.35
      world.add(floor)

      const starPos = new Float32Array(600 * 3)
      for (let i = 0; i < 600; i++) {
        const v = new THREE.Vector3().randomDirection().multiplyScalar(18 + Math.random() * 14)
        starPos.set([v.x, v.y, v.z], i * 3)
      }
      const starGeo = new THREE.BufferGeometry()
      starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3))
      const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: muted, size: 0.05, transparent: true, opacity: 0.6 }))
      scene.add(stars)

      const nodes = techs
        .filter((t) => LAYOUT[t.name])
        .map((t) => {
          const client = CLIENT_SIDE.has(t.category)
          const r = (0.22 + ((t.level - 60) / 100) * 0.9) * (client ? 0.75 : 1)
          const g = new THREE.Group()
          g.position.set(...LAYOUT[t.name])
          const shellMat = new THREE.LineBasicMaterial({ color: client ? muted : accent, transparent: true, opacity: client ? 0.45 : 0.9 })
          const shell = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(r, client ? 0 : 1)), shellMat)
          const coreMat = new THREE.MeshBasicMaterial({ color: client ? muted : accent, transparent: true, opacity: client ? 0.4 : 1 })
          const core = new THREE.Mesh(new THREE.SphereGeometry(r * 0.32, 16, 16), coreMat)
          const hit = new THREE.Mesh(new THREE.SphereGeometry(r * 1.6, 8, 8), new THREE.MeshBasicMaterial({ visible: false }))
          hit.userData.name = t.name
          g.add(shell, core, hit)
          world.add(g)
          const label = document.createElement("span")
          label.className = client ? "graph-label graph-label-dim" : "graph-label"
          label.textContent = t.name
          labelHost.append(label)
          return { name: t.name, client, g, shell, shellMat, coreMat, hit, label, base: client ? 0.45 : 0.9 }
        })
      const byName = new Map(nodes.map((n) => [n.name, n]))

      const edges = EDGES.filter(([a, b]) => byName.has(a) && byName.has(b)).map(([a, b]) => {
        const from = byName.get(a)!.g.position
        const to = byName.get(b)!.g.position
        const mat = new THREE.LineBasicMaterial({ color: rule, transparent: true, opacity: 0.7 })
        const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([from, to]), mat)
        world.add(line)
        return { a, b, from, to, mat, speed: 0.12 + Math.random() * 0.18, offset: Math.random() }
      })

      // two packets per link, moving from caller to callee
      const packetPos = new Float32Array(edges.length * 2 * 3)
      const packetGeo = new THREE.BufferGeometry()
      packetGeo.setAttribute("position", new THREE.BufferAttribute(packetPos, 3))
      world.add(new THREE.Points(packetGeo, new THREE.PointsMaterial({ color: signal, size: 0.14, transparent: true, opacity: 0.95 })))

      const ray = new THREE.Raycaster()
      const pointer = new THREE.Vector2()
      const hits = nodes.map((n) => n.hit)
      let yaw = -0.35
      let pitch = 0.12
      let targetYaw = yaw
      let targetPitch = pitch
      let drag: { x: number; y: number } | null = null

      const onDown = (e: PointerEvent) => {
        drag = { x: e.clientX, y: e.clientY }
        host.setPointerCapture(e.pointerId)
      }
      const onUp = (e: PointerEvent) => {
        drag = null
        if (host.hasPointerCapture(e.pointerId)) host.releasePointerCapture(e.pointerId)
      }
      const onMove = (e: PointerEvent) => {
        if (drag) {
          targetYaw += (e.clientX - drag.x) * 0.006
          targetPitch = Math.max(-0.5, Math.min(0.6, targetPitch + (e.clientY - drag.y) * 0.004))
          drag = { x: e.clientX, y: e.clientY }
          return
        }
        const rect = host.getBoundingClientRect()
        pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1)
        ray.setFromCamera(pointer, camera)
        const hit = ray.intersectObjects(hits, false)[0]
        host.style.cursor = hit ? "pointer" : "grab"
        if (hit) state.current.onHover(hit.object.userData.name)
      }
      host.addEventListener("pointerdown", onDown)
      host.addEventListener("pointermove", onMove)
      host.addEventListener("pointerup", onUp)
      host.addEventListener("pointercancel", onUp)

      const resize = () => {
        const { width, height } = host.getBoundingClientRect()
        renderer.setSize(width, height, false)
        camera.aspect = width / height
        // pull back on narrow screens so the whole topology stays in frame
        camera.position.z = width < 560 ? 19 : 13
        camera.updateProjectionMatrix()
      }
      const ro = new ResizeObserver(resize)
      ro.observe(host)
      resize()

      let onScreen = true
      const io = new IntersectionObserver(([entry]) => (onScreen = entry.isIntersecting))
      io.observe(host)

      const v = new THREE.Vector3()
      const clock = new THREE.Clock()
      let raf = 0
      const frame = () => {
        raf = requestAnimationFrame(frame)
        if (!onScreen) return
        const dt = Math.min(clock.getDelta(), 0.05)
        const t = still ? 0.5 : clock.elapsedTime
        if (!still && !drag) targetYaw += dt * 0.08
        yaw += (targetYaw - yaw) * 0.08
        pitch += (targetPitch - pitch) * 0.08
        world.rotation.set(pitch, yaw, 0)
        stars.rotation.y = yaw * 0.2

        const { active, shown } = state.current
        const { width, height } = host.getBoundingClientRect()
        for (const n of nodes) {
          const on = n.name === active
          const visible = shown.includes(n.name)
          const s = on ? 1.4 : 1
          n.g.scale.setScalar(n.g.scale.x + (s - n.g.scale.x) * 0.15)
          if (!still) n.shell.rotation.y += dt * (on ? 1.2 : 0.3)
          n.shellMat.color.setHex(on ? focus : n.client ? muted : accent)
          n.shellMat.opacity = visible ? (on ? 1 : n.base) : 0.12
          n.coreMat.opacity = visible ? (n.client ? 0.4 : 1) : 0.1
          n.g.getWorldPosition(v).project(camera)
          n.label.style.transform = `translate(${((v.x + 1) / 2) * width}px, ${((1 - v.y) / 2) * height}px)`
          n.label.dataset.active = on ? "true" : ""
          n.label.dataset.dim = visible ? "" : "true"
        }
        edges.forEach((e, i) => {
          const lit = e.a === active || e.b === active
          e.mat.color.setHex(lit ? accent : rule)
          e.mat.opacity = lit ? 1 : 0.6
          for (let k = 0; k < 2; k++) {
            const p = (t * e.speed + e.offset + k * 0.5) % 1
            v.lerpVectors(e.from, e.to, p)
            packetPos.set([v.x, v.y, v.z], (i * 2 + k) * 3)
          }
        })
        packetGeo.attributes.position.needsUpdate = true
        renderer.render(scene, camera)
      }
      frame()

      cleanup = () => {
        cancelAnimationFrame(raf)
        ro.disconnect()
        io.disconnect()
        host.removeEventListener("pointerdown", onDown)
        host.removeEventListener("pointermove", onMove)
        host.removeEventListener("pointerup", onUp)
        host.removeEventListener("pointercancel", onUp)
        scene.traverse((o) => {
          const m = o as InstanceType<typeof THREE.Mesh>
          m.geometry?.dispose()
          ;(Array.isArray(m.material) ? m.material : [m.material]).forEach((mat) => mat?.dispose())
        })
        renderer.dispose()
        renderer.domElement.remove()
        labelHost.replaceChildren()
      }
    })

    return () => {
      disposed = true
      cleanup()
    }
    // techs is static data defined in the parent; the scene is built once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div ref={hostRef} className="graph">
      <div ref={labelsRef} className="graph-labels" aria-hidden="true" />
    </div>
  )
}
