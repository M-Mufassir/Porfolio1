import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion as Motion } from 'motion/react'
import {
  Activity,
  ArrowUpRight,
  Compass,
  Cpu,
  Download,
  Globe,
  GraduationCap,
  Layers,
  MapPin,
  Radio,
} from 'lucide-react'
import { NumberTicker, SplitText } from './TextAnimations'

const PILLAR_ICONS = [Cpu, Activity, Globe, Compass]

const ARCHITECTURE_NODES = [
  {
    id: 'silicon',
    step: 'L1',
    icon: Cpu,
    title: 'Silicon & Bare-Metal Firmware',
    chips: ['ATmega328P', 'AVR ASM', 'Embedded C', 'PCB Bring-Up'],
    signal: '16MHz • Register PWM • Interrupts',
    accent: 'coral',
  },
  {
    id: 'edge',
    step: 'L2',
    icon: Radio,
    title: 'Control Loops, Robotics & IoT Edge',
    chips: ['Raspberry Pi', 'PID Control', 'ESP32-CAM', 'UART / I2C'],
    signal: 'Closed-Loop RPM • Live MJPEG • FSM',
    accent: 'cyan',
  },
  {
    id: 'software',
    step: 'L3',
    icon: Layers,
    title: 'Production Web, 3D & Desktop Software',
    chips: ['React + TS', 'Three.js / WebGL', 'Electron POS', 'Spring Boot'],
    signal: 'Live Domains • Offline SQLite • REST APIs',
    accent: 'cyan',
  },
]

/**
 * Editorial About Me Band (Zero duplicate photo!):
 * - Left: Interactive Hardware-to-Software Architecture Blueprint Console
 * - Right: Biography, 2x2 profile facts & CTAs
 * - Bottom: Animated count-up metrics & 4 engineering capability pillars
 */
export function About({
  aboutHighlights,
  inlineMetrics,
  education,
  brandProfile,
  resumeLink,
  compact = false,
}) {
  const [activeNodeId, setActiveNodeId] = useState('edge')
  const activeNode =
    ARCHITECTURE_NODES.find((node) => node.id === activeNodeId) || ARCHITECTURE_NODES[1]

  return (
    <div className="section-open about-editorial-section">
      <div className="about-bio-grid">
        {/* Left Column: Interactive Systems Architecture Blueprint Console */}
        <Motion.div
          initial={{ opacity: 0, x: -26, y: 12 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="about-blueprint-col"
        >
          <div className="arch-console-card" data-surface="navy">
            <span className="frame-tick tick-tl" aria-hidden="true" />
            <span className="frame-tick tick-tr" aria-hidden="true" />
            <span className="frame-tick tick-bl" aria-hidden="true" />
            <span className="frame-tick tick-br" aria-hidden="true" />

            {/* Console Chrome Header */}
            <div className="arch-console-head">
              <div className="arch-console-title">
                <span className="arch-live-dot" aria-hidden="true" />
                <span>SYS.PROFILE // STACK ARCHITECTURE</span>
              </div>
              <span className="arch-console-rev">REV 2026</span>
            </div>

            {/* Interactive Vertical Signal Bus connecting Silicon -> Edge -> Software */}
            <div className="arch-nodes-stack" role="tablist" aria-label="Engineering architecture layers">
              <span className="arch-bus-rail" aria-hidden="true">
                <span className="arch-bus-pulse" />
              </span>

              {ARCHITECTURE_NODES.map((node) => {
                const Icon = node.icon
                const isActive = node.id === activeNodeId
                return (
                  <button
                    key={node.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveNodeId(node.id)}
                    onMouseEnter={() => setActiveNodeId(node.id)}
                    className={`arch-node-btn ${isActive ? 'is-active' : ''} accent-${node.accent}`}
                  >
                    <div className="arch-node-top">
                      <span className="arch-node-step">{node.step}</span>
                      <span className="arch-node-icon" aria-hidden="true">
                        <Icon size={16} />
                      </span>
                      <strong>{node.title}</strong>
                    </div>

                    <div className="arch-node-chips">
                      {node.chips.map((chip) => (
                        <span key={chip} className="arch-node-chip">
                          {chip}
                        </span>
                      ))}
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Live Signal Telemetry Footer */}
            <div className="arch-console-footer">
              <div className="arch-signal-readout">
                <span className="signal-kicker">ACTIVE BUS // {activeNode.step}</span>
                <code>{activeNode.signal}</code>
              </div>

              <div className="arch-venture-strip">
                <span className="badge-dot" aria-hidden="true" />
                <div>
                  <strong>TechTitude Labs</strong>
                  <span>Co-Founder &amp; Tech Lead • SLIIT CSE</span>
                </div>
              </div>
            </div>
          </div>
        </Motion.div>

        {/* Right Column: Editorial Bio, Profile Matrix & CTAs */}
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.58, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="about-story-col"
        >
          <span className="section-eyebrow">My Biography</span>
          <h2 className="section-title">
            <SplitText text="Hardware Rigor Meets Modern Software Design" mode="words" />
          </h2>
          <p className="about-editorial-text">
            I engineer deterministic bare-metal firmware, closed-loop autonomous robotics, connected ESP32 IoT devices, and production-grade web &amp; desktop software. Whether writing AVR Assembly at the register level, tuning Raspberry Pi PID loops, or launching interactive 3D websites and POS systems, I bridge physical hardware and digital experience cleanly.
          </p>

          {/* Clean 2x2 Profile Metadata Grid */}
          <div className="about-facts-grid">
            <div className="about-fact-cell">
              <span className="fact-label">Name</span>
              <strong>{brandProfile?.name || 'Mohamed Mufassir'}</strong>
            </div>
            <div className="about-fact-cell">
              <span className="fact-label">Location</span>
              <strong className="fact-inline">
                <MapPin size={14} aria-hidden="true" />
                {brandProfile?.location || 'Thihariya, Sri Lanka'}
              </strong>
            </div>
            <div className="about-fact-cell">
              <span className="fact-label">Degree</span>
              <strong className="fact-inline">
                <GraduationCap size={14} aria-hidden="true" />
                {education.degree}
              </strong>
              <small>{education.school} • {education.period}</small>
            </div>
            <div className="about-fact-cell">
              <span className="fact-label">Direct Contact</span>
              <strong>mufassirriswan@gmail.com</strong>
              <small>+94 77 423 3426 • +94 71 423 3425</small>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="about-cta-row">
            <Link to="/contact" className="btn-dual-gradient">
              <span>Hire / Collaborate</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            {resumeLink && (
              <a href={resumeLink.href} download className="btn-outline-clean">
                <Download size={15} aria-hidden="true" />
                <span>{resumeLink.label}</span>
              </a>
            )}
            {compact && (
              <Link to="/about" className="btn-text-link">
                <span>Full Engineering Stack</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            )}
          </div>
        </Motion.div>
      </div>

      {/* Animated Count-Up Metrics Bar (4-col desktop, crisp 2x2 mobile!) */}
      <div className="about-metrics-band">
        {inlineMetrics.map((metric, idx) => (
          <Motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 22, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.48, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
            className="about-metric-tile"
          >
            <div className="inline-metric-val">
              <NumberTicker value={metric.value} />
              <span className="inline-metric-suffix">{metric.suffix}</span>
            </div>
            <span className="inline-metric-label">{metric.label}</span>
          </Motion.div>
        ))}
      </div>

      {/* 4 Core Engineering Pillars */}
      <div className="about-pillars-grid">
        {aboutHighlights.map((item, index) => {
          const Icon = PILLAR_ICONS[index] || Cpu
          return (
            <Motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="about-pillar-card"
            >
              <div className="pillar-icon-badge" aria-hidden="true">
                <Icon size={20} />
              </div>
              <div className="pillar-copy">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </Motion.div>
          )
        })}
      </div>
    </div>
  )
}
