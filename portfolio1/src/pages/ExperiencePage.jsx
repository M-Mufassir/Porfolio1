import { motion as Motion } from 'motion/react'
import { Experience, LayeredSection, PageSEO } from '../components'

export function ExperiencePage({
  experiences,
  experience,
  freelanceExperience,
  resumeLink,
}) {
  return (
    <Motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      className="subpage-layered-flow"
    >
      <PageSEO
        title="Experience & Technical CV | Mohamed Mufassir — TechTitude Labs"
        description="Career ledger of Mohamed Mufassir: Fiber Project Management Intern, Co-Founder & Tech Lead at TechTitude Labs, Software Engineering Intern at ZILLIT Technologies, and Freelance Full-Stack Developer."
        path="/experience"
        keywords="Mohamed Mufassir experience, TechTitude Labs Co-Founder, ZILLIT Technologies, Fiber Project Management, Technical CV"
      />

      <section className="subpage-navy-hero" data-surface="navy">
        <div className="subpage-banner">
          <span className="section-eyebrow">03 / CAREER LEDGER</span>
          <h1 className="subpage-headline">
            Venture Leadership &amp; <span className="hero-headline-dual-1">Field Ops</span>
          </h1>
          <p className="detail-lead-copy">
            Optical fiber telecom project coordination, hardware-software R&amp;D leadership at TechTitude Labs, ZILLIT Technologies software internship, and production freelance launches.
          </p>
        </div>
      </section>

      <LayeredSection
        surface="white"
        prevSurface="navy"
        transition="bevel"
        sectionTag="CAREER TIMELINE & TECHNICAL CV"
      >
        <Experience
          experiences={experiences}
          experience={experience}
          freelanceExperience={freelanceExperience}
          resumeLink={resumeLink}
        />
      </LayeredSection>
    </Motion.div>
  )
}
