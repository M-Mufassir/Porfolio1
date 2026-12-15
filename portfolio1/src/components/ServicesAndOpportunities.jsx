import { Link } from 'react-router-dom'
import { motion as Motion } from 'motion/react'
import { ArrowUpRight, Bot, Briefcase, CheckCircle2, Code2, Cpu, Sparkles, Wifi } from 'lucide-react'
import { SplitText } from './TextAnimations'

const SERVICE_ICONS = [Code2, Cpu, Wifi, Bot]

/**
 * Pure White Editorial Layer:
 * 1. Custom Engineering Services (Software & Websites, Hardware & Embedded, IoT, Robotics)
 * 2. Open Opportunities For Me (Internships / R&D Roles, Freelance Builds, TechTitude Prototyping, Workshops)
 */
export function ServicesAndOpportunities({
  freelanceTracks,
  opportunityCards,
  onSelectTopic,
}) {
  const handleJumpToInquiry = (topic) => {
    if (onSelectTopic) {
      onSelectTopic(topic)
    }
    const el = document.getElementById('inquiries')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="section-open services-opps-wrapper" id="services">
      {/* PART A: CUSTOM SERVICES */}
      <div className="services-block">
        <div className="projects-hub-header">
          <div className="section-heading">
            <span className="section-eyebrow">Custom Engineering Services</span>
            <h2 className="section-title">
              <SplitText text="Software, Hardware & IoT Solutions" mode="words" />
            </h2>
            <p className="section-subtitle">
              From production websites, interactive 3D showcases, and desktop POS software to bare-metal embedded firmware, ESP32 IoT automation, and custom robotics prototypes.
            </p>
          </div>
          <Link to="/freelance" className="btn-outline-clean">
            <span>Full Scope &amp; FAQ</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="services-card-grid">
          {freelanceTracks.map((track, idx) => {
            const Icon = SERVICE_ICONS[idx] || Cpu
            return (
              <Motion.article
                key={track.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.44, delay: idx * 0.07 }}
                className="service-feature-card"
              >
                <div className="service-card-top">
                  <span className="service-icon-box" aria-hidden="true">
                    <Icon size={21} />
                  </span>
                  <span className="service-badge-tag">{track.badge || track.topic}</span>
                </div>

                <h3>{track.title}</h3>
                <p className="service-card-desc">{track.description}</p>

                {track.deliverables && (
                  <ul className="service-deliverables-list">
                    {track.deliverables.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={14} className="deliverable-check" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="service-card-footer">
                  <button
                    type="button"
                    onClick={() => handleJumpToInquiry(track.topic)}
                    className="service-inquire-btn"
                  >
                    <span>Request {track.topic} Quote</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </Motion.article>
            )
          })}
        </div>
      </div>

      {/* PART B: OPPORTUNITIES & COLLABORATIONS FOR ME */}
      <div className="opportunities-block" id="opportunities">
        <div className="section-heading">
          <span className="section-eyebrow">
            <Sparkles size={13} className="inline-eyebrow-icon" aria-hidden="true" /> Open Opportunities &amp; Availability
          </span>
          <h2 className="section-title">
            <SplitText text="Opportunities & Collaborations" mode="words" />
          </h2>
          <p className="section-subtitle">
            Actively welcoming engineering roles, client software &amp; IoT commissions, startup R&amp;D partnerships, and technical speaking opportunities.
          </p>
        </div>

        <div className="opportunities-grid">
          {opportunityCards.map((opp, idx) => (
            <Motion.div
              key={opp.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.06 }}
              className="opportunity-card"
            >
              <div className="opp-head">
                <span className="opp-tag">
                  <Briefcase size={12} aria-hidden="true" />
                  {opp.tag}
                </span>
                <span className="opp-status-pill">
                  <span className="opp-pulse-dot" aria-hidden="true" />
                  {opp.status}
                </span>
              </div>

              <h3>{opp.title}</h3>
              <p>{opp.description}</p>

              <button
                type="button"
                onClick={() => handleJumpToInquiry(opp.ctaTopic)}
                className="opp-action-link"
              >
                <span>Reach Out About This</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>
            </Motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
