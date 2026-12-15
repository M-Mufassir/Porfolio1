import { useRef } from 'react'
import { motion as Motion, useScroll, useSpring, useTransform } from 'motion/react'

/**
 * Architectural Two-Layered Section Wrapper with Innovative Scroll-Driven Transitions:
 * - Distinct alternating color bands (`navy` | `white` | `ash`)
 * - Precision SVG architectural contour divider (`bevel` | `curve` | `step` | `clean`)
 * - Scroll-driven luminous circuit trace seam that draws smoothly across layer boundaries
 * - Depth-reveal motion that elevates each incoming color band with silky spring physics
 */
export function LayeredSection({
  id,
  surface = 'white',
  prevSurface = 'navy',
  transition = 'bevel',
  sectionTag,
  className = '',
  children,
}) {
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start 0.25'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  })

  const traceScaleX = useTransform(smoothProgress, [0, 1], [0.06, 1])
  const contentY = useTransform(smoothProgress, [0, 1], [34, 0])
  const contentOpacity = useTransform(smoothProgress, [0, 0.65, 1], [0.78, 0.96, 1])

  return (
    <section
      ref={sectionRef}
      id={id}
      data-surface={surface}
      className={`layer-band layer-band--${surface} ${className}`}
    >
      {/* Top Architectural Transition Seam carving cleanly from previous layer */}
      {transition !== 'none' && (
        <div
          className={`layer-seam layer-seam--${transition}`}
          data-prev-surface={prevSurface}
          aria-hidden="true"
        >
          {transition === 'bevel' && (
            <svg
              className="layer-seam-svg"
              viewBox="0 0 1440 72"
              preserveAspectRatio="none"
            >
              <path
                d="M0,72 L0,52 L340,52 L404,12 L1036,12 L1100,52 L1440,52 L1440,72 Z"
                fill="var(--surface-bg)"
              />
              <path
                d="M0,52 L340,52 L404,12 L1036,12 L1100,52 L1440,52"
                fill="none"
                stroke="var(--accent-primary)"
                strokeOpacity="0.34"
                strokeWidth="1.5"
              />
            </svg>
          )}

          {transition === 'curve' && (
            <svg
              className="layer-seam-svg"
              viewBox="0 0 1440 72"
              preserveAspectRatio="none"
            >
              <path
                d="M0,72 L0,38 Q720,-24 1440,38 L1440,72 Z"
                fill="var(--surface-bg)"
              />
              <path
                d="M0,38 Q720,-24 1440,38"
                fill="none"
                stroke="var(--accent-primary)"
                strokeOpacity="0.32"
                strokeWidth="1.5"
              />
            </svg>
          )}

          {transition === 'step' && (
            <svg
              className="layer-seam-svg"
              viewBox="0 0 1440 64"
              preserveAspectRatio="none"
            >
              <path
                d="M0,64 L0,16 L520,16 L576,46 L1440,46 L1440,64 Z"
                fill="var(--surface-bg)"
              />
              <path
                d="M0,16 L520,16 L576,46 L1440,46"
                fill="none"
                stroke="var(--accent-secondary)"
                strokeOpacity="0.36"
                strokeWidth="1.5"
              />
            </svg>
          )}

          {transition === 'sweep' && (
            <svg
              className="layer-seam-svg"
              viewBox="0 0 1440 68"
              preserveAspectRatio="none"
            >
              <path
                d="M0,68 L0,54 L1440,8 L1440,68 Z"
                fill="var(--surface-bg)"
              />
              <path
                d="M0,54 L1440,8"
                fill="none"
                stroke="var(--accent-primary)"
                strokeOpacity="0.32"
                strokeWidth="1.5"
              />
            </svg>
          )}
        </div>
      )}

      {/* Scroll-Driven Luminous Kinetic Circuit Seam + Layer Coordinate Tag */}
      {sectionTag && (
        <div className="layer-kinetic-bar" aria-hidden="true">
          <div className="layer-kinetic-inner">
            <span className="layer-tag-pill">
              <span className="layer-tag-dot" />
              <span>{sectionTag}</span>
            </span>
            <div className="layer-trace-track">
              <Motion.span
                className="layer-trace-fill"
                style={{ scaleX: traceScaleX }}
              />
            </div>
            <span className="layer-surface-code">
              {surface.toUpperCase()} // LAYER
            </span>
          </div>
        </div>
      )}

      {/* Subtle architectural micro-grid scoped to this layer */}
      <div className="layer-grid-backdrop" aria-hidden="true" />

      {/* Elevated animated layer content container */}
      <Motion.div
        className="layer-band-inner"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        {children}
      </Motion.div>
    </section>
  )
}
