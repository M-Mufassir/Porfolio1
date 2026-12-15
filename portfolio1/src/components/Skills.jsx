import { motion as Motion } from 'motion/react'
import { Cpu, Terminal } from 'lucide-react'
import { SplitText } from './TextAnimations'

/**
 * Technical specification & animated proficiency matrix for /about page.
 */
export function Skills({ skillSections, interestAreas }) {
  return (
    <div className="section-open" id="skills">
      <div className="section-heading">
        <span className="section-eyebrow">Technical Matrix</span>
        <h2 className="section-title">
          <SplitText text="Capabilities & Engineering Stack" mode="words" />
        </h2>
      </div>

      <div className="skills-meter-grid">
        {skillSections.map((section, secIdx) => {
          const isHw = section.group === 'hardware'
          return (
            <Motion.div
              key={section.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.42, delay: secIdx * 0.06 }}
              className="skill-cluster-card"
            >
              <div className="skill-cluster-head">
                <span className={`skill-cluster-icon ${isHw ? 'coral' : 'cyan'}`} aria-hidden="true">
                  {isHw ? <Cpu size={17} /> : <Terminal size={17} />}
                </span>
                <h3>{section.title}</h3>
              </div>

              <div className="skill-bars-list">
                {section.items.map((item, idx) => {
                  const label = typeof item === 'string' ? item : item.name
                  const level = typeof item === 'string' ? 88 : item.level
                  return (
                    <div key={label} className="skill-bar-row">
                      <div className="skill-bar-labels">
                        <span>{label}</span>
                        <span className="skill-pct">{level}%</span>
                      </div>
                      <div className="skill-bar-track" aria-hidden="true">
                        <Motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: level / 100 }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{
                            duration: 0.78,
                            delay: idx * 0.05,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className={`skill-bar-fill ${isHw ? 'is-coral' : 'is-cyan'}`}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </Motion.div>
          )
        })}
      </div>

      <div className="focus-domains-strip">
        <span className="focus-strip-label">R&amp;D FOCUS DOMAINS //</span>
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
  )
}
