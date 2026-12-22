import { useEffect, useRef } from 'react'

// فايرووركس خفيف وقصير: 3 انفجارات صغيرة، وبعدها بيتشال لوحده
export default function Fireworks({ onDone }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : null
    const width = Math.max(rect ? rect.width : window.innerWidth, 200)
    const height = Math.max(rect ? rect.height : 300, 160)

    canvas.width = width * dpr
    canvas.height = height * dpr
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    ctx.scale(dpr, dpr)

    const colors = ['#2f6bf0', '#5b4be8', '#7fb3ff', '#a48bff', '#ffffff']
    const bursts = [
      { x: width * 0.5, y: height * 0.34, at: 0, done: false },
      { x: width * 0.26, y: height * 0.42, at: 240, done: false },
      { x: width * 0.74, y: height * 0.4, at: 430, done: false },
    ]
    let particles = []

    const spawn = (burst) => {
      const count = 40
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2
        const speed = 1.5 + Math.random() * 2.4
        particles.push({
          x: burst.x,
          y: burst.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          radius: 1.3 + Math.random() * 1.5,
          color: colors[i % colors.length],
        })
      }
    }

    const start = performance.now()
    let raf = 0

    const frame = (now) => {
      const elapsed = now - start
      ctx.clearRect(0, 0, width, height)

      bursts.forEach((burst) => {
        if (!burst.done && elapsed >= burst.at) {
          burst.done = true
          spawn(burst)
        }
      })

      particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy
        particle.vy += 0.04
        particle.vx *= 0.984
        particle.vy *= 0.984
        particle.life -= 0.013
      })
      particles = particles.filter((particle) => particle.life > 0)

      particles.forEach((particle) => {
        ctx.globalAlpha = Math.max(particle.life, 0)
        ctx.fillStyle = particle.color
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.globalAlpha = 1

      if (elapsed < 2300) {
        raf = requestAnimationFrame(frame)
      } else {
        ctx.clearRect(0, 0, width, height)
        if (onDone) onDone()
      }
    }

    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return <canvas ref={ref} className="fireworks" aria-hidden="true" />
}
