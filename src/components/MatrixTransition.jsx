import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import './MatrixTransition.css'

/* Half-width katakana + latin/digits, the classic "digital rain" alphabet. */
const GLYPHS = 'アカサタナハマヤラワガザダバパ0123456789ABCDEF<>[]{}/*+-='
const FONT_SIZE = 16
const COLUMN_STEP = 16

/**
 * Decorative transition band between the Hero and Services sections:
 * a Matrix-style "digital rain" of mint glyphs on the onyx background.
 * Purely decorative (aria-hidden), paused while off-screen, and reduced to a
 * single static frame when the visitor prefers reduced motion.
 */
export default function MatrixTransition() {
  const canvasRef = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let running = false
    let width = 0
    let height = 0
    let columns = []

    const paintStatic = () => {
      ctx.fillStyle = '#01010D'
      ctx.fillRect(0, 0, width, height)
      ctx.font = `${FONT_SIZE}px 'Inter', ui-monospace, monospace`
      columns.forEach((_, i) => {
        for (let row = 0; row < height / COLUMN_STEP; row += 1) {
          if (Math.random() > 0.82) continue
          ctx.fillStyle = `rgba(136,249,192,${(0.06 + Math.random() * 0.4).toFixed(3)})`
          ctx.fillText(GLYPHS.charAt((i * 7 + row * 3) % GLYPHS.length), i * COLUMN_STEP, row * COLUMN_STEP)
        }
      })
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * ratio))
      canvas.height = Math.max(1, Math.floor(height * ratio))
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)

      columns = Array.from({ length: Math.ceil(width / COLUMN_STEP) }, () => ({
        y: Math.random() * height,
        speed: 0.5 + Math.random() * 1.1,
      }))

      if (reduce) {
        paintStatic()
      } else {
        ctx.fillStyle = '#01010D'
        ctx.fillRect(0, 0, width, height)
      }
    }

    const frame = () => {
      // translucent wipe leaves the fading tail behind each glyph
      ctx.fillStyle = 'rgba(1, 1, 13, 0.10)'
      ctx.fillRect(0, 0, width, height)
      ctx.font = `${FONT_SIZE}px 'Inter', ui-monospace, monospace`

      for (let i = 0; i < columns.length; i += 1) {
        const column = columns[i]
        const glyph = GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length))
        const isHead = Math.random() > 0.975
        ctx.fillStyle = isHead ? 'rgba(255, 255, 255, 0.92)' : 'rgba(136, 249, 192, 0.82)'
        ctx.fillText(glyph, i * COLUMN_STEP, column.y)

        column.y += column.speed * COLUMN_STEP * 0.6
        if (column.y > height + COLUMN_STEP * 2) {
          column.y = -Math.random() * height * 0.6
          column.speed = 0.5 + Math.random() * 1.1
        }
      }

      raf = requestAnimationFrame(frame)
    }

    const start = () => {
      if (running || reduce) return
      running = true
      raf = requestAnimationFrame(frame)
    }

    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    resize()
    window.addEventListener('resize', resize)

    // Only animate while the band is actually on screen.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) start()
        else stop()
      },
      { threshold: 0 }
    )
    observer.observe(canvas)

    return () => {
      stop()
      observer.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [reduce])

  return (
    <div className="matrix-transition" aria-hidden="true">
      <canvas ref={canvasRef} className="matrix-canvas" />
    </div>
  )
}
