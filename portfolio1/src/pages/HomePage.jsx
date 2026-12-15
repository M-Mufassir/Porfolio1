import { useState } from 'react'
import { motion as Motion } from 'motion/react'
import {
  About,
  Contact,
  Hero,
  JourneyAndSkills,
  LayeredSection,
  PageSEO,
  Projects,
  ScrollLayerRail,
  ServicesAndOpportunities,
} from '../components'

/**
 * Full-Setup Two-Layered Landing Home Page:
 * Band 1: Deep Midnight Navy   -> Hero (Lowered hand-height overlay + Electronics FX + Tech Ribbon)
 * Band 2: Pure Studio White    -> About Me Biography, Profile Facts, Metrics & 4 Pillars
 * Band 3: Architectural Ash    -> Projects Showcase (Software & Live Websites vs Hardware & Robotics)
 * Band 4: Deep Midnight Navy   -> Engineering Journey Timeline + Technical Stack Meters
 * Band 5: Pure Studio White    -> Custom Services (Software, Hardware, IoT, Robotics) + Open Opportunities
 * Band 6: Architectural Ash    -> Direct Inquiries Form & Contact Channels
 * Band 7: Deep Midnight Navy   -> Footer
 */
export function HomePage({
  brandProfile,
  heroRoles,
  techRibbonItems,
  resumeLink,
  aboutHighlights,
  inlineMetrics,
  education,
  educationMilestones,
  experiences,
  skillSections,
  interestAreas,
  projectCards,
  selectedProject,
  setSelectedProject,
  freelanceTracks,
  opportunityCards,
  inquiryTopics,
  contactLinks,
  onCopyContact,
  copiedValue,
  theme,
}) {
  const [selectedInquiryTopic, setSelectedInquiryTopic] = useState(null)

  return (
    <Motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      className="home-layered-flow"
    >
      <ScrollLayerRail theme={theme} />
      <PageSEO
        title="Mohamed Mufassir | Embedded Systems, Robotics, IoT & Software Engineer"
        description="Portfolio of Mohamed Mufassir (MUFASSIR.dev) — Embedded Systems & Robotics Enthusiast, Computer Systems Engineering undergraduate at SLIIT & Co-Founder of TechTitude Labs. Live client websites, IoT, Embedded & Robotics builds."
        path="/"
        keywords="Mohamed Mufassir, MUFASSIR.dev, Embedded Systems, Autonomous Robotics, TechTitude Labs, SLIIT, Freelance Software IoT Robotics Sri Lanka, Study Universe SL, M4R Constructions, Zahara Flora"
      />

      {/* LAYER 1: DEEP MIDNIGHT NAVY — HERO STAGE */}
      <Hero
        brandProfile={brandProfile}
        heroRoles={heroRoles}
        techRibbonItems={techRibbonItems}
        resumeLink={resumeLink}
      />

      {/* LAYER 2: PURE STUDIO WHITE — ABOUT ME & CORE CAPABILITIES */}
      <LayeredSection
        id="about"
        surface="white"
        prevSurface="navy"
        transition="bevel"
        sectionTag="01 // ABOUT & BIOGRAPHY"
      >
        <About
          aboutHighlights={aboutHighlights}
          inlineMetrics={inlineMetrics}
          education={education}
          brandProfile={brandProfile}
          resumeLink={resumeLink}
          compact
        />
      </LayeredSection>

      {/* LAYER 3: ARCHITECTURAL ASH — PROJECTS HUB (SOFTWARE & WEBSITES vs HARDWARE & ROBOTICS) */}
      <LayeredSection
        id="projects"
        surface="ash"
        prevSurface="white"
        transition="step"
        sectionTag="02 // SOFTWARE & HARDWARE SHOWCASE"
      >
        <Projects
          projectCards={projectCards}
          selectedProject={selectedProject}
          setSelectedProject={setSelectedProject}
          defaultCategory="software"
          headingEyebrow="Featured Works & Live Previews"
          headingTitle="Software Websites & Hardware Systems"
          headingSubtitle="Switch cleanly between live client websites & software applications or bare-metal hardware, robotics, embedded firmware & IoT builds."
          showArchiveCta
        />
      </LayeredSection>

      {/* LAYER 4: DEEP MIDNIGHT NAVY — ENGINEERING JOURNEY & TECHNICAL STACK */}
      <LayeredSection
        id="journey-band"
        surface="navy"
        prevSurface="ash"
        transition="curve"
        sectionTag="03 // JOURNEY & TECHNICAL STACK"
      >
        <JourneyAndSkills
          educationMilestones={educationMilestones}
          experiences={experiences}
          skillSections={skillSections}
          interestAreas={interestAreas}
          resumeLink={resumeLink}
        />
      </LayeredSection>

      {/* LAYER 5: PURE STUDIO WHITE — CUSTOM SERVICES & OPPORTUNITIES FOR ME */}
      <LayeredSection
        id="services-band"
        surface="white"
        prevSurface="navy"
        transition="bevel"
        sectionTag="04 // CUSTOM SERVICES & OPPORTUNITIES"
      >
        <ServicesAndOpportunities
          freelanceTracks={freelanceTracks}
          opportunityCards={opportunityCards}
          onSelectTopic={setSelectedInquiryTopic}
        />
      </LayeredSection>

      {/* LAYER 6: ARCHITECTURAL ASH — DIRECT INQUIRIES & CONTACT */}
      <LayeredSection
        id="inquiries"
        surface="ash"
        prevSurface="white"
        transition="sweep"
        sectionTag="05 // INQUIRIES & DIRECT CONTACT"
      >
        <Contact
          contactLinks={contactLinks}
          inquiryTopics={inquiryTopics}
          freelanceTracks={freelanceTracks}
          brandProfile={brandProfile}
          onCopyContact={onCopyContact}
          copiedValue={copiedValue}
          selectedTopicOverride={selectedInquiryTopic}
          onTopicChange={setSelectedInquiryTopic}
          showScopeStrip={false}
        />
      </LayeredSection>
    </Motion.div>
  )
}
