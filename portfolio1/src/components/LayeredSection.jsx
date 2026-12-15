import { useRef } from 'react'
import { motion as Motion, useScroll, useSpring, useTransform } from 'motion/react'

const SEAM_PATHS = {
  bevel: 'M0,18 L320,18 L392,2 L1048,2 L1120,18 L1440,18',
  curve: 'M0,18 Q720,-8 1440,18',
  step: 'M0,4 L510,4 L572,18 L1440,18',
  sweep: 'M0,18 L1440,2',
}

/**
 * Architectural Two-Layered Section Wrapper with Multi-Plane Scroll Choreography:
 * - Outer band seamlessly continues the PREVIOUS layer's background color
 * - Inner architectural sheet rises & unfolds edge-to-edge on scroll (scale 0.955 -> 1, top radius 36px -> 0px)
 * - Real-time SVG pathLength neon trace draws along the architectural crest as you scroll in
 * - Parallax blueprint micro-grid + kinetic layer coordinate bar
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

  const { scrollYProgress: enterProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start 0.14'],
  })

  const { scrollYProgress: travelProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const smoothEnter = useSpring(enterProgress, {
    stiffness: 125,
    damping: 26,
    restDelta: 0.001,
  })

  const sheetScale = useTransform(smoothEnter, [0, 1], [0.955, 1])
  const sheetRadius = useTransform(smoothEnter, [0, 0.82, 1], [38, 12, 0])
  const sheetY = useTransform(smoothEnter, [0, 1], [24, 0])
  const contentY = useTransform(smoothEnter, [0, 1], [48, 0])
  const contentOpacity = useTransform(smoothEnter, [0, 0.45, 1], [0.42, 0.92, 1])
  const traceScaleX = useTransform(smoothEnter, [0, 1], [0.05, 1])
  const seamPathLength = useTransform(smoothEnter, [0.05, 0.96], [0, 1])
  const tagX = useTransform(smoothEnter, [0, 1], [-18, 0])
  const gridParallaxY = useTransform(travelProgress, [0, 1], [-30, 30])

  const contourPath = SEAM_PATHS[transition] || SEAM_PATHS.bevel

  return (
    <section
      ref={sectionRef}
      id={id}
      data-surface={surface}
      data-prev-surface={prevSurface}
      className={`layer-band layer-band--${surface} ${className}`}
    >
      {/* Unfolding Architectural Sheet Rising Smoothly Over the Previous Layer */}
      <Motion.div
        className="layer-unfold-sheet"
        style={{
          scale: sheetScale,
          y: sheetY,
          borderTopLeftRadius: sheetRadius,
          borderTopRightRadius: sheetRadius,
        }}
      >
        {/* Luminous Scroll-Drawn Contour Line along Top Crest */}
        {transition !== 'none' && (
          <div className="layer-crest-line" aria-hidden="true">
            <svg viewBox="0 0 1440 22" preserveAspectRatio="none" className="layer-crest-svg">
              <path
                d={contourPath}
                fill="none"
                stroke="var(--hairline)"
                strokeWidth="1.2"
              />
              <Motion.path
                d={contourPath}
                fill="none"
                stroke={transition === 'step' ? 'var(--accent-secondary)' : 'var(--accent-primary)'}
                strokeWidth="2.4"
                strokeOpacity="0.9"
                style={{ pathLength: seamPathLength }}
              />
            </svg>
          </div>
        )}

        {/* Parallax Micro-Grid Backdrop */}
        <Motion.div
          className="layer-grid-backdrop"
          style={{ y: gridParallaxY }}
          aria-hidden="true"
        />

        {/* Scroll-Driven Luminous Kinetic Circuit Seam + Layer Coordinate Tag */}
        {sectionTag && (
          <div className="layer-kinetic-bar" aria-hidden="true">
            <div className="layer-kinetic-inner">
              <Motion.span className="layer-tag-pill" style={{ x: tagX }}>
                <span className="layer-tag-dot" />
                <span>{sectionTag}</span>
              </Motion.span>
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

        {/* Elevated Animated Layer Content Container */}
        <Motion.div
          className="layer-band-inner"
          style={{ y: contentY, opacity: contentOpacity }}
        >
          {children}
        </Motion.div>
      </Motion.div>
    </section>
  )
}
