import { motion as Motion } from 'motion/react'
import { About, LayeredSection, PageSEO, ProcessTimeline, Skills } from '../components'

export function AboutPage({
  brandProfile,
  resumeLink,
  aboutHighlights,
  inlineMetrics,
  education,
  skillSections,
  interestAreas,
  engineeringProcess,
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
        title="About & Engineering Stack | Mohamed Mufassir — SLIIT & TechTitude Labs"
        description="Technical philosophy, embedded C & AVR Assembly skills, closed-loop PID robotics, full-stack software engineering, optical telecom infrastructure, and 5-step engineering workflow of Mohamed Mufassir."
        path="/about"
        keywords="Mohamed Mufassir skills, AVR Assembly, Embedded C, PID Control, Optical Fiber, SLIIT Computer Systems Engineering"
      />

      <section className="subpage-navy-hero" data-surface="navy">
        <div className="subpage-banner">
          <span className="section-eyebrow">01 / PROFILE &amp; DISCIPLINES</span>
          <h1 className="subpage-headline">
            Systems Architecture, <span className="hero-headline-dual-1">Firmware</span> &amp;{' '}
            <span className="hero-headline-dual-2">Software</span>
          </h1>
          <p className="detail-lead-copy">
            Computer Systems Engineering undergraduate at SLIIT &amp; Co-Founder of TechTitude Labs — delivering bare-metal hardware, IoT systems, and modern web applications.
          </p>
        </div>
      </section>

      <LayeredSection
        surface="white"
        prevSurface="navy"
        transition="bevel"
        sectionTag="01 // BIOGRAPHY & PILLARS"
      >
        <About
          aboutHighlights={aboutHighlights}
          inlineMetrics={inlineMetrics}
          education={education}
          brandProfile={brandProfile}
          resumeLink={resumeLink}
        />
      </LayeredSection>

      <LayeredSection
        surface="navy"
        prevSurface="white"
        transition="curve"
        sectionTag="02 // TECHNICAL MATRIX"
      >
        <Skills skillSections={skillSections} interestAreas={interestAreas} />
      </LayeredSection>

      <LayeredSection
        surface="ash"
        prevSurface="navy"
        transition="step"
        sectionTag="03 // ENGINEERING WORKFLOW"
      >
        <ProcessTimeline engineeringProcess={engineeringProcess} />
      </LayeredSection>
    </Motion.div>
  )
}
