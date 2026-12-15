import { useEffect, useState } from 'react'
import { motion as Motion } from 'motion/react'

const HOME_LAYERS = [
  { id: 'hero', num: '00', label: 'Hero', surface: 'navy' },
  { id: 'about', num: '01', label: 'About', surface: 'white' },
  { id: 'projects', num: '02', label: 'Projects', surface: 'ash' },
  { id: 'journey-band', num: '03', label: 'Journey', surface: 'navy' },
  { id: 'services-band', num: '04', label: 'Services', surface: 'white' },
  { id: 'inquiries', num: '05', label: 'Inquiries', surface: 'ash' },
]

/**
 * Floating Desktop Scroll-Layer Indicator Rail:
 * Tracks active color band in real time and enables smooth layer-to-layer jumps.
 */
export function ScrollLayerRail({ theme }) {
  const [activeId, setActiveId] = useState('hero')
  const [tone, setTone] = useState('dark')

  useEffect(() => {
    const updateActive = () => {
      const probeY = window.innerHeight * 0.42
      let current = HOME_LAYERS[0]

      for (const layer of HOME_LAYERS) {
        const el = document.getElementById(layer.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= probeY && rect.bottom >= probeY) {
          current = layer
          break
        }
      }

      setActiveId(current.id)
      if (theme === 'dark') {
        setTone('dark')
      } else {
        setTone(current.surface === 'navy' ? 'dark' : 'light')
      }
    }

    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive, { passive: true })
    updateActive()

    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [theme])

  const jumpTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <aside
      className="scroll-layer-rail"
      data-rail-tone={tone}
      aria-label="Page layer navigation"
    >
      <div className="scroll-rail-track">
        {HOME_LAYERS.map((layer) => {
          const isActive = activeId === layer.id
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => jumpTo(layer.id)}
              className={`scroll-rail-btn ${isActive ? 'is-active' : ''}`}
              aria-label={`Jump to ${layer.label} section`}
              aria-current={isActive ? 'true' : undefined}
            >
              <span className="scroll-rail-label">
                <em>{layer.num}</em> {layer.label}
              </span>
              <span className="scroll-rail-dot-wrap">
                {isActive && (
                  <Motion.span
                    layoutId="scroll-rail-halo"
                    className="scroll-rail-halo"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  />
                )}
                <span className="scroll-rail-dot" />
              </span>
            </button>
          )
        })}
      </div>
    </aside>
  )
}
