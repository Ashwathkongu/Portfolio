import { useEffect, useLayoutEffect, useRef, useState } from 'react'

export default function Corridor({ moving, direction }) {
  const canvas = useRef(null)
  const engine = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const surface = canvas.current
    let disposed = false
    const loseContext = (event) => {
      event.preventDefault()
      setReady(false)
    }
    surface.addEventListener('webglcontextlost', loseContext)

    import('three').then((THREE) => {
      if (disposed) return
      const context = surface.getContext('webgl2', { antialias: true })
      if (!context) return
      const renderer = new THREE.WebGLRenderer({ canvas: surface, context })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
      const scene = new THREE.Scene()
      scene.background = new THREE.Color('#161919')
      scene.fog = new THREE.FogExp2('#161919', .075)
      const camera = new THREE.PerspectiveCamera(57, 1, .1, 60)
      const geometry = new THREE.BoxGeometry()
      const stone = new THREE.MeshStandardMaterial({ color: '#8f7b65', roughness: .92 })
      const brass = new THREE.MeshStandardMaterial({ color: '#bd8c65', roughness: .38 })
      const floor = new THREE.MeshStandardMaterial({ color: '#655449', roughness: .6 })
      const beam = new THREE.MeshBasicMaterial({ color: '#efbd86' })

      function slab(material, x, y, z, width, height, depth) {
        const mesh = new THREE.Mesh(geometry, material)
        mesh.position.set(x, y, z)
        mesh.scale.set(width, height, depth)
        scene.add(mesh)
      }

      slab(floor, 0, -2.45, -13, 9, .3, 42)
      slab(stone, 0, 2.7, -13, 9, .3, 42)
      for (const side of [-1, 1]) {
        slab(stone, side * 4.3, 0, -13, .35, 5.3, 42)
        slab(brass, side * 4.12, -2.06, -13, .12, .06, 42)
        for (let z = 1; z >= -29; z -= 5) {
          slab(stone, side * 3.94, 0, z, .48, 5.2, .35)
          slab(beam, side * 3.68, 1.32, z - 1.4, .05, .72, .07)
          const light = new THREE.PointLight('#ffc58e', 27, 8)
          light.position.set(side * 3.45, 1.3, z - 1.4)
          scene.add(light)
        }
      }
      scene.add(new THREE.HemisphereLight('#efe3ca', '#4a3528', 1.3))

      function draw(progress = 0, direction = 1) {
        const travel = direction < 0 ? 1 - progress : progress
        camera.position.set(direction * Math.sin(Math.PI * travel) * .55, -.15, 4 - travel * 6)
        camera.lookAt(0, -.12, camera.position.z - 8)
        renderer.render(scene, camera)
      }
      function resize() {
        const { clientWidth, clientHeight } = surface
        if (!clientWidth || !clientHeight) return
        renderer.setSize(clientWidth, clientHeight, false)
        camera.aspect = clientWidth / clientHeight
        camera.updateProjectionMatrix()
        renderer.render(scene, camera)
      }
      const observer = new ResizeObserver(resize)
      observer.observe(surface)
      draw()
      resize()
      engine.current = {
        draw,
        dispose() {
          observer.disconnect()
          geometry.dispose()
          for (const material of [stone, brass, floor, beam]) material.dispose()
          renderer.dispose()
        },
      }
      setReady(true)
    }).catch(() => { if (!disposed) setReady(false) })

    return () => {
      disposed = true
      surface.removeEventListener('webglcontextlost', loseContext)
      engine.current?.dispose()
      engine.current = null
    }
  }, [])

  useLayoutEffect(() => {
    if (!ready || !moving) return
    engine.current?.draw(0, direction)
    const start = performance.now()
    let frame
    function draw(now) {
      const progress = Math.min(1, (now - start) / 700)
      engine.current?.draw(progress, direction)
      if (progress < 1) frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [ready, moving, direction])

  return <div className="corridor" aria-hidden="true"><canvas ref={canvas} data-ready={ready} /></div>
}
