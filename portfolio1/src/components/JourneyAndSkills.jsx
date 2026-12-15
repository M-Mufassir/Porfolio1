import { Link } from 'react-router-dom'
import { motion as Motion } from 'motion/react'
import { ArrowUpRight, Briefcase, Cpu, Download, GraduationCap, Terminal } from 'lucide-react'
import { SplitText } from './TextAnimations'

/**
 * Midnight Navy Layer: "My Journey" Dual-Column Timeline (Education + Experience)
 * + "My Technical Stack" Animated Proficiency Matrix (Ref Image 2 Jacob Aiden inspired).
 */
export function JourneyAndSkills({
  educationMilestones,
  experiences,
  skillSections,
  interestAreas,
  resumeLink,
}) {
  return (
    <div className="section-open journey-skills-wrapper" id="journey">
      {/* PART 1: MY JOURNEY (Dual-Column Education & Experience Timeline) */}
      <div className="journey-block">
        <div className="projects-hub-header">
          <div className="section-heading">
            <span className="section-eyebrow">Education &amp; Career Trajectory</span>
            <h2 className="section-title">
              <SplitText text="My Engineering Journey" mode="words" />
            </h2>
            <p className="section-subtitle">
              Bridging Computer Systems Engineering academics at SLIIT, venture leadership at TechTitude Labs, telecom fiber operations, and real-world software engineering.
            </p>
          </div>
          {resumeLink && (
            <a href={resumeLink.href} download className="btn-outline-clean">
              <Download size={15} aria-hidden="true" />
              <span>{resumeLink.label}</span>
            </a>
          )}
        </div>

        <div className="journey-dual-grid">
          {/* Left Timeline Column: Education & Venture Foundations */}
          <div className="journey-column">
            <div className="journey-col-head">
              <GraduationCap size={18} className="journey-head-icon" aria-hidden="true" />
              <h3>Education &amp; R&amp;D Foundations</h3>
            </div>

            <div className="journey-timeline-rail">
              {educationMilestones.map((item, idx) => (
                <Motion.article
                  key={item.title}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="journey-timeline-card"
                >
                  <span className="timeline-dot" aria-hidden="true" />
                  <span className="timeline-period">{item.period}</span>
                  <h4>{item.title}</h4>
                  <span className="timeline-org">{item.institution}</span>
                  <p>{item.detail}</p>
                </Motion.article>
              ))}
            </div>
          </div>

          {/* Right Timeline Column: Professional & Venture Experience */}
          <div className="journey-column">
            <div className="journey-col-head">
              <Briefcase size={18} className="journey-head-icon coral" aria-hidden="true" />
              <h3>Industry &amp; Venture Experience</h3>
            </div>

            <div className="journey-timeline-rail">
              {experiences.map((item, idx) => (
                <Motion.article
                  key={`${item.role}-${item.period}`}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="journey-timeline-card"
                >
                  <span className="timeline-dot coral" aria-hidden="true" />
                  <div className="timeline-meta-row">
                    <span className="timeline-period">{item.period}</span>
                    <span className="timeline-cat-chip">{item.category}</span>
                  </div>
                  <h4>{item.role}</h4>
                  <span className="timeline-org">{item.company}</span>
                  <p>{item.summary}</p>
                </Motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* PART 2: TECHNICAL SKILLS MATRIX WITH ANIMATED PROFICIENCY METERS */}
      <div className="skills-matrix-block" id="skills">
        <div className="projects-hub-header">
          <div className="section-heading">
            <span className="section-eyebrow">Technical Capabilities</span>
            <h2 className="section-title">
              <SplitText text="Hardware & Software Stack" mode="words" />
            </h2>
          </div>
          <Link to="/robotics" className="btn-outline-clean">
            <span>Robotics &amp; Control Notes</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="skills-meter-grid">
          {skillSections.map((section, secIdx) => {
            const isHw = section.group === 'hardware'
            return (
              <Motion.div
                key={section.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: secIdx * 0.07 }}
                className="skill-cluster-card"
              >
                <div className="skill-cluster-head">
                  <span className={`skill-cluster-icon ${isHw ? 'coral' : 'cyan'}`} aria-hidden="true">
                    {isHw ? <Cpu size={17} /> : <Terminal size={17} />}
                  </span>
                  <h3>{section.title}</h3>
                </div>

                <div className="skill-bars-list">
                  {section.items.map((skill, idx) => (
                    <div key={skill.name} className="skill-bar-row">
                      <div className="skill-bar-labels">
                        <span>{skill.name}</span>
                        <span className="skill-pct">{skill.level}%</span>
                      </div>
                      <div className="skill-bar-track" aria-hidden="true">
                        <Motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: skill.level / 100 }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{
                            duration: 0.8,
                            delay: idx * 0.06,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className={`skill-bar-fill ${isHw ? 'is-coral' : 'is-cyan'}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Motion.div>
            )
          })}
        </div>

        {/* R&D Focus Domains Strip */}
        <div className="focus-domains-strip">
          <span className="focus-strip-label">CORE R&amp;D FOCUS //</span>
          <div className="focus-domains-pills">
            {interestAreas.map((area) => (
              <span key={area} className="focus-domain-pill">
                <span className="focus-dot" aria-hidden="true" />
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
