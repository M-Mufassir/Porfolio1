import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion as Motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight, Cpu, Download } from 'lucide-react'
import { ElectronicsStageFX } from './ElectronicsStageFX'
import { ScrambleText, SplitText } from './TextAnimations'

/**
 * Full-bleed Midnight Navy Hero Stage featuring:
 * - Pure Electronics, Robotics & Embedded Systems PCB/Oscilloscope FX
 * - Lowered hand-height dual-layer solid+stroke overlay typography so face & upper torso stay clear
 * - Interactive pointer parallax + smooth scroll-exit depth recession into Layer 2
 */
export function Hero({ brandProfile, heroRoles, techRibbonItems, resumeLink }) {
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 })
  const heroRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const copyParallaxY = useTransform(scrollYProgress, [0, 1], [0, -52])
  const visualParallaxY = useTransform(scrollYProgress, [0, 1], [0, 38])
  const heroFadeOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.9, 0.68])

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setPointerOffset({ x: nx * 16, y: ny * 8 })
  }

  const resetPointer = () => setPointerOffset({ x: 0, y: 0 })

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      ref={heroRef}
      className="hero-open-stage"
      id="hero"
      data-surface="navy"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="hero-navy-ambient" aria-hidden="true" />
      <div className="hero-grid-overlay" aria-hidden="true" />

      <Motion.div className="hero-open-inner" style={{ opacity: heroFadeOpacity }}>
        {/* Left Column: Open Editorial Typography with Scroll Parallax */}
        <Motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: copyParallaxY }}
          className="hero-editorial-col"
        >
          <div className="hero-status-line">
            <span className="status-pulse-dot" aria-hidden="true" />
            <span>{brandProfile.availability}</span>
          </div>

          <div className="hero-greeting-row">
            <span className="hero-hello">
              Hello<span className="accent-dot">.</span>
            </span>
            <div className="hero-name-line">
              <span className="hero-dash" aria-hidden="true" />
              <span>I&apos;m {brandProfile.name}</span>
            </div>
          </div>

          <h1 className="hero-main-headline">
            <SplitText text="Embedded Systems" immediate stagger={0.022} />
            <br />
            <span className="hero-headline-dual-1">&amp; Robotics</span>{' '}
            <span className="hero-headline-dual-2">Enthusiast</span>
          </h1>

          <div className="hero-role-scramble">
            <Cpu size={14} className="role-cpu-icon" aria-hidden="true" />
            <span className="role-prefix">SYS //</span>
            <ScrambleText phrases={heroRoles} />
          </div>

          <p className="hero-open-summary">{brandProfile.summary}</p>

          <div className="hero-open-actions">
            <button
              type="button"
              className="btn-dual-gradient"
              onClick={() => scrollToSection('projects-hub')}
            >
              <span>Explore Projects</span>
              <ArrowDown size={16} aria-hidden="true" />
            </button>

            <a className="btn-outline-clean" href={resumeLink.href} download>
              <Download size={16} aria-hidden="true" />
              <span>Technical CV</span>
            </a>

            <Link className="btn-text-link" to="/contact">
              <span>Custom Inquiries</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </Motion.div>

        {/* Right Composition: Cutout + Electronics FX + Hand-Height Lowered Dual-Color Overlay */}
        <Motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: visualParallaxY }}
          className="hero-visual-col"
        >
          <ElectronicsStageFX />

          {/* Layer 1 (BEHIND Cutout): Lowered Solid Dual-Tone Typography at Hands Height */}
          <div
            className="dual-type-layer dual-type-back"
            aria-hidden="true"
            style={{
              transform: `translate3d(${(-pointerOffset.x * 0.4).toFixed(1)}px, ${(-pointerOffset.y * 0.35).toFixed(1)}px, 0)`,
            }}
          >
            <span className="overlay-word-cyan">EMBEDDED</span>
            <span className="overlay-word-coral">ROBOTICS</span>
            <span className="overlay-word-sub">ENTHUSIAST</span>
          </div>

          {/* Layer 2 (MIDDLE): Mufassir's Real Portrait Cutout */}
          <div
            className="hero-cutout-stage"
            style={{
              transform: `translate3d(${pointerOffset.x.toFixed(1)}px, ${(pointerOffset.y * 0.4).toFixed(1)}px, 0)`,
            }}
          >
            <picture className="hero-cutout-picture">
              <source srcSet="/images/mufassir-cutout.webp" type="image/webp" />
              <img
                src="/images/mufassir-cutout.png"
                alt="Mohamed Mufassir — Embedded Systems, Robotics and Software Engineer"
                className="hero-cutout-portrait"
                width="1122"
                height="1402"
                loading="eager"
                fetchPriority="high"
              />
            </picture>
          </div>

          {/* Layer 3 (IN FRONT OF Cutout): Lowered Hand-Height Hollow Neon Stroke Overlay */}
          <div
            className="dual-type-layer dual-type-front"
            aria-hidden="true"
            style={{
              transform: `translate3d(${(-pointerOffset.x * 0.4).toFixed(1)}px, ${(-pointerOffset.y * 0.35).toFixed(1)}px, 0)`,
            }}
          >
            <span className="stroke-word-cyan">EMBEDDED</span>
            <span className="stroke-word-coral">ROBOTICS</span>
            <span className="stroke-word-dual">ENTHUSIAST</span>
          </div>
        </Motion.div>
      </Motion.div>

      {/* Hardware Telemetry Seam Divider */}
      <div className="hero-telemetry-seam" aria-hidden="true">
        <span className="seam-node" />
        <span className="seam-code">EMBEDDED SYSTEMS • ROBOTICS • IOT • SOFTWARE</span>
        <span className="seam-node coral" />
      </div>

      {/* Full-Width Open Tech Stack Ribbon */}
      <div className="tech-ribbon-band" aria-label="Core engineering technologies">
        <div className="tech-ribbon-track">
          {[...techRibbonItems, ...techRibbonItems].map((item, idx) => (
            <span key={`${item}-${idx}`} className="tech-ribbon-item">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Quick scroll nudge */}
      <div className="hero-scroll-cue-row">
        <button
          type="button"
          className="hero-scroll-cue-btn"
          onClick={() => scrollToSection('about')}
          aria-label="Scroll down to About section"
        >
          <span>Scroll to explore layers</span>
          <ArrowUpRight size={13} className="cue-arrow" aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
