import { Link } from 'react-router-dom'
import { motion as Motion } from 'motion/react'
import { Activity, ArrowUpRight, Compass, Cpu, Download, Globe, GraduationCap, MapPin } from 'lucide-react'
import { NumberTicker, SplitText } from './TextAnimations'

const PILLAR_ICONS = [Cpu, Activity, Globe, Compass]

/**
 * Editorial Two-Column About Me Band (Inspired by Reference Images 2 & 3):
 * - Left: Framed cinematic portrait with precision corner ticks + credential badge
 * - Right: Narrative biography, 2x2 profile facts, animated KPI metrics & CTAs
 * - Bottom: 4 clean architectural capability pillars
 */
export function About({
  aboutHighlights,
  inlineMetrics,
  education,
  brandProfile,
  resumeLink,
  compact = false,
}) {
  return (
    <div className="section-open about-editorial-section">
      <div className="about-bio-grid">
        {/* Left Column: Cinematic Portrait Frame */}
        <Motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="about-portrait-col"
        >
          <div className="about-portrait-frame">
            <span className="frame-tick tick-tl" aria-hidden="true" />
            <span className="frame-tick tick-tr" aria-hidden="true" />
            <span className="frame-tick tick-bl" aria-hidden="true" />
            <span className="frame-tick tick-br" aria-hidden="true" />
            <img
              src="/images/Mufassir.png"
              alt="Mohamed Mufassir — Computer Systems Engineering Undergraduate and Co-Founder of TechTitude Labs"
              className="about-portrait-img"
              loading="lazy"
            />
            <div className="about-portrait-badge">
              <span className="badge-dot" aria-hidden="true" />
              <div>
                <strong>TechTitude Labs</strong>
                <span>Co-Founder &amp; Tech Lead</span>
              </div>
            </div>
          </div>
        </Motion.div>

        {/* Right Column: Editorial Bio, Profile Matrix & Metrics */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="about-story-col"
        >
          <span className="section-eyebrow">My Biography</span>
          <h2 className="section-title">
            <SplitText text="Hardware Rigor Meets Modern Software Design" mode="words" />
          </h2>
          <p className="about-editorial-text">
            I engineer deterministic bare-metal firmware, closed-loop autonomous robotics, connected ESP32 IoT devices, and production-grade web &amp; desktop software. Whether writing AVR Assembly at the register level, tuning Raspberry Pi PID loops, or launching interactive 3D websites and POS systems, I bridge physical hardware and digital experience cleanly.
          </p>

          {/* Clean 2x2 Profile Metadata Grid (Ref 3 John Watson style) */}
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

      {/* Animated Count-Up Metrics Bar */}
      <div className="about-metrics-band">
        {inlineMetrics.map((metric, idx) => (
          <Motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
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
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.44, delay: index * 0.07 }}
              className="about-pillar-card"
            >
              <div className="pillar-icon-badge" aria-hidden="true">
                <Icon size={20} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Motion.div>
          )
        })}
      </div>
    </div>
  )
}
