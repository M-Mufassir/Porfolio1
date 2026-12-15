import { useEffect, useRef, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import Lenis from 'lenis'
import { Check } from 'lucide-react'
import './App.css'
import {
  aboutHighlights,
  brandProfile,
  contactLinks,
  education,
  educationMilestones,
  engineeringProcess,
  experience,
  experiences,
  freelanceExperience,
  freelanceFaqs,
  freelanceTracks,
  heroRoles,
  inlineMetrics,
  inquiryTopics,
  interestAreas,
  navigationItems,
  opportunityCards,
  projectCards,
  resumeLink,
  roboticsLearnings,
  skillSections,
  techRibbonItems,
} from './data/portfolio.js'
import {
  CommandMenu,
  Footer,
  Header,
  MagneticCursor,
  MobileBottomDock,
  Preloader,
} from './components'
import {
  AboutPage,
  ContactPage,
  ExperiencePage,
  FreelancePage,
  HomePage,
  ProjectDetailPage,
  ProjectsPage,
  RoboticsPage,
} from './pages'

function LegacyProjectRedirect() {
  const { slug } = useParams()
  const normalized = slug === 'pid' ? 'pid-motor-control' : slug
  return <Navigate to={normalized ? `/projects/${normalized}` : '/projects'} replace />
}

function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [commandOpen, setCommandOpen] = useState(false)
  const [copiedInfo, setCopiedInfo] = useState(null)
  const [assetsReady, setAssetsReady] = useState(false)
  const location = useLocation()
  const lenisRef = useRef(null)

  // Default to signature Two-Layered Navy ↔ White/Ash theme ("layered"); toggleable to Dual-Tone Navy ("dark")
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio-surface-theme')
    if (saved === 'layered' || saved === 'dark') return saved
    return 'layered'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('portfolio-surface-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'layered' ? 'dark' : 'layered'))
  }

  const handleCopyContact = (value, label = 'Contact') => {
    navigator.clipboard?.writeText(value)
    setCopiedInfo({ value, label })
    window.setTimeout(() => setCopiedInfo(null), 2600)
  }

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  // Smooth scrolling via Lenis
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    let rafId = 0
    const raf = (time) => {
      lenis.raf(time)
      rafId = window.requestAnimationFrame(raf)
    }
    rafId = window.requestAnimationFrame(raf)

    return () => {
      window.cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Pause Lenis while preloader, modal, or command dialog is active
  useEffect(() => {
    if (!lenisRef.current) return
    if (!assetsReady || selectedProject || commandOpen) {
      lenisRef.current.stop()
    } else {
      lenisRef.current.start()
    }
  }, [assetsReady, selectedProject, commandOpen])

  // Reset scroll position to top cleanly on every route navigation
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [location.pathname])

  const homeProps = {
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
    onCopyContact: handleCopyContact,
    copiedValue: copiedInfo?.value,
    theme,
  }

  return (
    <div className="site-shell">
      <Preloader onReady={() => setAssetsReady(true)} />
      <MagneticCursor />

      <Header
        brandProfile={brandProfile}
        navigationItems={navigationItems}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main className="page-layered-shell" id="top">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage {...homeProps} />} />
            <Route
              path="/about"
              element={
                <AboutPage
                  brandProfile={brandProfile}
                  resumeLink={resumeLink}
                  aboutHighlights={aboutHighlights}
                  inlineMetrics={inlineMetrics}
                  education={education}
                  skillSections={skillSections}
                  interestAreas={interestAreas}
                  engineeringProcess={engineeringProcess}
                />
              }
            />
            <Route
              path="/projects"
              element={
                <ProjectsPage
                  projectCards={projectCards}
                  selectedProject={selectedProject}
                  setSelectedProject={setSelectedProject}
                />
              }
            />
            <Route
              path="/projects/:slug"
              element={<ProjectDetailPage projectCards={projectCards} />}
            />
            <Route path="/project/pid" element={<Navigate to="/projects/pid-motor-control" replace />} />
            <Route path="/project/:slug" element={<LegacyProjectRedirect />} />
            <Route
              path="/robotics"
              element={
                <RoboticsPage
                  roboticsLearnings={roboticsLearnings}
                  projectCards={projectCards}
                />
              }
            />
            <Route
              path="/freelance"
              element={
                <FreelancePage
                  freelanceTracks={freelanceTracks}
                  opportunityCards={opportunityCards}
                  freelanceFaqs={freelanceFaqs}
                  contactLinks={contactLinks}
                  projectCards={projectCards}
                  onCopyContact={handleCopyContact}
                  copiedValue={copiedInfo?.value}
                />
              }
            />
            <Route
              path="/experience"
              element={
                <ExperiencePage
                  experiences={experiences}
                  experience={experience}
                  freelanceExperience={freelanceExperience}
                  resumeLink={resumeLink}
                />
              }
            />
            <Route
              path="/contact"
              element={
                <ContactPage
                  contactLinks={contactLinks}
                  inquiryTopics={inquiryTopics}
                  freelanceTracks={freelanceTracks}
                  brandProfile={brandProfile}
                  onCopyContact={handleCopyContact}
                  copiedValue={copiedInfo?.value}
                />
              }
            />
            <Route path="*" element={<HomePage {...homeProps} />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer brandProfile={brandProfile} navigationItems={navigationItems} />

      <MobileBottomDock
        theme={theme}
        toggleTheme={toggleTheme}
        resumeLink={resumeLink}
      />

      <CommandMenu
        open={commandOpen}
        setOpen={setCommandOpen}
        navigationItems={navigationItems}
        projectCards={projectCards}
        onSelectProject={setSelectedProject}
        resumeLink={resumeLink}
        contactLinks={contactLinks}
        theme={theme}
        toggleTheme={toggleTheme}
        onCopyEmail={handleCopyContact}
      />

      {copiedInfo && (
        <div className="toast-notification" role="status" aria-live="polite">
          <Check size={16} aria-hidden="true" />
          <span>{copiedInfo.label} copied to clipboard!</span>
        </div>
      )}
    </div>
  )
}

export default App
