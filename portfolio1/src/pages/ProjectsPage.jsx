import { motion as Motion } from 'motion/react'
import { LayeredSection, PageSEO, Projects } from '../components'

export function ProjectsPage({ projectCards, selectedProject, setSelectedProject }) {
  return (
    <Motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      className="subpage-layered-flow"
    >
      <PageSEO
        title="Projects — Live Websites, Software, Robotics & Embedded | Mohamed Mufassir"
        description="Explore 17+ projects by Mohamed Mufassir split clearly across Software & Live Websites (Study Universe SL, M4R Constructions, Zahara Flora, HUTCH Executive NFC, POS) and Hardware, Robotics & Embedded Systems."
        path="/projects"
        keywords="Mohamed Mufassir projects, Study Universe SL, M4R Constructions, Zahara Flora, AVR assembly robot, ESP32-CAM car, Raspberry Pi PID motor control, IoT surveillance, Electron POS"
      />

      <section className="subpage-navy-hero" data-surface="navy">
        <div className="subpage-banner">
          <span className="section-eyebrow">02 / ENGINEERING &amp; SOFTWARE ARCHIVE</span>
          <h1 className="subpage-headline">
            Software <span className="hero-headline-dual-1">Websites</span> &amp;{' '}
            <span className="hero-headline-dual-2">Hardware</span> Systems
          </h1>
          <p className="detail-lead-copy">
            Choose between production client websites &amp; software platforms or bare-metal robotics, embedded firmware, IoT security, and digital systems builds.
          </p>
        </div>
      </section>

      <LayeredSection
        surface="ash"
        prevSurface="navy"
        transition="bevel"
        sectionTag="PROJECT DIRECTORY // SOFTWARE & HARDWARE"
      >
        <Projects
          projectCards={projectCards}
          selectedProject={selectedProject}
          setSelectedProject={setSelectedProject}
          defaultCategory="software"
          syncQueryParam
          headingEyebrow="Choose Your Discipline"
          headingTitle="Two Dedicated Engineering Tracks"
          headingSubtitle="Click Software & Live Websites or Hardware, Robotics & Embedded below to inspect thumbnails, live previews, specifications, and full case studies."
        />
      </LayeredSection>
    </Motion.div>
  )
}
