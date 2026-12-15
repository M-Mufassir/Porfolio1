import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion as Motion } from 'motion/react'
import {
  ArrowUpRight,
  Cpu,
  ExternalLink,
  Eye,
  Globe,
  Images,
  Layers,
  Sparkles,
  X,
} from 'lucide-react'
import { ProjectImageSlider } from './ProjectImageSlider'
import { SplitText } from './TextAnimations'

const SOFTWARE_SUBFILTERS = [
  { key: 'all', label: 'All Software' },
  { key: 'website', label: 'Live Websites' },
  { key: 'system', label: 'Desktop & Backend' },
]

const HARDWARE_SUBFILTERS = [
  { key: 'all', label: 'All Hardware' },
  { key: 'robotics', label: 'Robotics' },
  { key: 'embedded', label: 'Embedded & IoT' },
  { key: 'systems', label: 'Digital & Telecom' },
]

export function Projects({
  projectCards,
  selectedProject,
  setSelectedProject,
  defaultCategory = 'software',
  syncQueryParam = false,
  headingEyebrow = 'Engineered Works',
  headingTitle = 'Projects Showcase',
  headingSubtitle = 'Select a discipline below to explore production client websites & full-stack apps or bare-metal robotics, embedded firmware & IoT hardware.',
  showArchiveCta = false,
}) {
  const [searchParams, setSearchParams] = useSearchParams()
  const queryCategory = syncQueryParam ? searchParams.get('category') : null
  const [localCategory, setLocalCategory] = useState(defaultCategory)
  const activeCategory =
    syncQueryParam && (queryCategory === 'hardware' || queryCategory === 'software')
      ? queryCategory
      : localCategory

  const [subFilterState, setSubFilterState] = useState({
    category: activeCategory,
    key: 'all',
  })
  const subFilter =
    subFilterState.category === activeCategory ? subFilterState.key : 'all'

  const setSubFilter = (key) => {
    setSubFilterState({ category: activeCategory, key })
  }

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [selectedProject])

  const softwareProjects = useMemo(
    () => projectCards.filter((p) => p.category === 'software'),
    [projectCards]
  )
  const hardwareProjects = useMemo(
    () => projectCards.filter((p) => p.category === 'hardware'),
    [projectCards]
  )

  const liveWebCount = useMemo(
    () => softwareProjects.filter((p) => p.subCategory === 'website').length,
    [softwareProjects]
  )

  const handleSelectCategory = (cat) => {
    setLocalCategory(cat)
    setSubFilterState({ category: cat, key: 'all' })
    if (syncQueryParam) {
      setSearchParams({ category: cat }, { replace: true })
    }
  }

  const activeList = useMemo(() => {
    const base = activeCategory === 'software' ? softwareProjects : hardwareProjects
    if (subFilter === 'all') return base
    return base.filter((p) => p.subCategory === subFilter)
  }, [activeCategory, subFilter, softwareProjects, hardwareProjects])

  const subFilters =
    activeCategory === 'software' ? SOFTWARE_SUBFILTERS : HARDWARE_SUBFILTERS

  const subCounts = useMemo(() => {
    const base = activeCategory === 'software' ? softwareProjects : hardwareProjects
    const map = { all: base.length }
    base.forEach((p) => {
      map[p.subCategory] = (map[p.subCategory] || 0) + 1
    })
    return map
  }, [activeCategory, softwareProjects, hardwareProjects])

  return (
    <div className="section-open projects-hub-shell" id="projects-hub">
      {/* Header Row */}
      <div className="projects-hub-header">
        <div className="section-heading">
          <span className="section-eyebrow">{headingEyebrow}</span>
          <h2 className="section-title">
            <SplitText text={headingTitle} mode="words" />
          </h2>
          <p className="section-subtitle">{headingSubtitle}</p>
        </div>

        {showArchiveCta && (
          <Link to={`/projects?category=${activeCategory}`} className="btn-outline-clean">
            <span>Open Full Archive ({projectCards.length})</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        )}
      </div>

      {/* TWO-PILLAR INTERACTIVE DOMAIN SELECTOR: Software/Websites vs Hardware/Robotics */}
      <div
        className="domain-gateway-grid"
        role="tablist"
        aria-label="Choose project discipline: Software or Hardware"
      >
        {/* Pillar 1: Software & Live Websites */}
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'software'}
          onClick={() => handleSelectCategory('software')}
          className={`domain-gateway-card ${activeCategory === 'software' ? 'is-active is-software' : ''}`}
        >
          <div className="gateway-top-row">
            <span className="gateway-icon-box software" aria-hidden="true">
              <Globe size={22} />
            </span>
            <span className="gateway-count-pill">
              {softwareProjects.length} Projects • {liveWebCount} Live Sites
            </span>
          </div>

          <div className="gateway-body">
            <h3>Software &amp; Live Websites</h3>
            <p>
              Production client websites, interactive 3D showcases, trilingual EdTech, executive NFC cards, and POS/Spring Boot software.
            </p>
          </div>

          <div className="gateway-preview-strip" aria-hidden="true">
            {softwareProjects.slice(0, 4).map((item) => (
              <img
                key={item.slug}
                src={item.images[0]}
                alt=""
                loading="lazy"
                className="gateway-mini-thumb"
              />
            ))}
            <span className="gateway-mini-more">+{softwareProjects.length - 4}</span>
          </div>

          {activeCategory === 'software' && (
            <Motion.span
              layoutId="domain-gateway-indicator"
              className="gateway-active-bar"
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            />
          )}
        </button>

        {/* Pillar 2: Hardware, Robotics & Embedded IoT */}
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'hardware'}
          onClick={() => handleSelectCategory('hardware')}
          className={`domain-gateway-card ${activeCategory === 'hardware' ? 'is-active is-hardware' : ''}`}
        >
          <div className="gateway-top-row">
            <span className="gateway-icon-box hardware" aria-hidden="true">
              <Cpu size={22} />
            </span>
            <span className="gateway-count-pill">
              {hardwareProjects.length} Systems • Robotics &amp; IoT
            </span>
          </div>

          <div className="gateway-body">
            <h3>Hardware, Robotics &amp; Embedded</h3>
            <p>
              Bare-metal AVR Assembly robots, ESP32-CAM live streaming rovers, Raspberry Pi PID control, IoT security, PCBs &amp; telecom DSP.
            </p>
          </div>

          <div className="gateway-preview-strip" aria-hidden="true">
            {hardwareProjects.slice(0, 4).map((item) => (
              <img
                key={item.slug}
                src={item.images[0]}
                alt=""
                loading="lazy"
                className="gateway-mini-thumb"
              />
            ))}
            <span className="gateway-mini-more">+{hardwareProjects.length - 4}</span>
          </div>

          {activeCategory === 'hardware' && (
            <Motion.span
              layoutId="domain-gateway-indicator"
              className="gateway-active-bar coral"
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            />
          )}
        </button>
      </div>

      {/* Sub-Filter Strip + Active Track Indicator */}
      <div className="projects-subfilter-bar">
        <div className="subfilter-pills" role="group" aria-label="Filter within selected track">
          {subFilters.map((item) => {
            const isActive = subFilter === item.key
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setSubFilter(item.key)}
                className={`subfilter-pill ${isActive ? 'is-active' : ''}`}
              >
                <span>{item.label}</span>
                <span className="subfilter-count">{subCounts[item.key] || 0}</span>
              </button>
            )
          })}
        </div>

        <div className="subfilter-status-note">
          <Layers size={14} aria-hidden="true" />
          <span>
            Showing <strong>{activeList.length}</strong>{' '}
            {activeCategory === 'software' ? 'Software & Web' : 'Hardware & Embedded'}{' '}
            {activeList.length === 1 ? 'project' : 'projects'}
          </span>
        </div>
      </div>

      {/* Animated Project Cards Grid */}
      <AnimatePresence mode="wait">
        <Motion.div
          key={`${activeCategory}-${subFilter}`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="projects-showcase-grid"
        >
          {activeList.map((project, index) => {
            const isSoftware = project.category === 'software'
            const hasLiveSite = Boolean(project.liveUrl)
            const photoCount = project.images?.length || 1

            return (
              <Motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(index * 0.055, 0.32),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`project-showcase-card ${isSoftware ? 'card-software' : 'card-hardware'}`}
              >
                {/* Media Top Frame: Browser Bar for Websites / Engineering Telemetry Bar for Hardware */}
                <div className="card-media-shell">
                  {isSoftware ? (
                    <div className="browser-chrome-bar">
                      <span className="browser-dots" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="browser-url-pill">
                        {project.displayUrl || project.type}
                      </span>
                      {hasLiveSite && (
                        <span className="live-indicator-badge">
                          <span className="live-dot" aria-hidden="true" />
                          LIVE
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="hardware-chrome-bar">
                      <span className="hw-bar-code">
                        {String(index + 1).padStart(2, '0')} // {project.type}
                      </span>
                      {photoCount > 1 && (
                        <span className="hw-photo-count">
                          <Images size={12} aria-hidden="true" />
                          {photoCount}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Clickable Thumbnail Viewport */}
                  <button
                    type="button"
                    className="card-thumb-viewport"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect ${project.title}`}
                  >
                    <img
                      src={project.images?.[0] || '/images/projects/default.png'}
                      alt={project.title}
                      decoding="async"
                      className={`card-thumb-img ${isSoftware ? 'is-web-shot' : 'is-hw-shot'}`}
                      onError={(e) => {
                        e.target.src = '/images/projects/default.png'
                      }}
                    />
                    <span className="card-thumb-hover-overlay" aria-hidden="true">
                      <span className="overlay-inspect-pill">
                        <Eye size={14} />
                        <span>Quick Inspect</span>
                      </span>
                    </span>
                  </button>
                </div>

                {/* Structured Project Explanation Body */}
                <div className="card-body-content">
                  <div className="card-meta-line">
                    <span className="card-domain-tag">{project.domainLabel}</span>
                    <span className="card-type-sep" aria-hidden="true">•</span>
                    <span className="card-type-text">{project.type}</span>
                  </div>

                  <h3 className="card-project-title">
                    <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>

                  <p className="card-project-summary">{project.summary}</p>

                  {/* Flagship Architectural / UI Highlight */}
                  <div className="card-highlight-strip">
                    <Sparkles size={13} className="highlight-spark" aria-hidden="true" />
                    <span>{project.systemHighlight}</span>
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="card-stack-row">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span key={tech} className="card-stack-chip">
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="card-stack-chip is-more">
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Card Footer CTAs */}
                  <div className="card-actions-footer">
                    {hasLiveSite ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="card-btn-primary"
                      >
                        <span>Visit Live Site</span>
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="card-btn-primary"
                      >
                        <Eye size={14} aria-hidden="true" />
                        <span>Inspect Specs</span>
                      </button>
                    )}

                    <Link
                      to={`/projects/${project.slug}`}
                      className="card-btn-secondary"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Motion.article>
            )
          })}
        </Motion.div>
      </AnimatePresence>

      {/* Rich Project Architecture & UI Quick-Inspect Modal */}
      <AnimatePresence>
        {selectedProject && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="project-modal-layer"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <div
              className="modal-backdrop"
              onClick={() => setSelectedProject(null)}
              aria-hidden="true"
            />

            <Motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="modal-content-panel"
              data-surface="navy"
              data-lenis-prevent
              tabIndex={-1}
            >
              <div className="modal-mobile-handle" aria-hidden="true" />
              <div className="modal-header">
                <div className="modal-tags">
                  <span className="modal-domain-label">{selectedProject.domainLabel}</span>
                  <span className="modal-type-label">{selectedProject.type}</span>
                </div>
                <button
                  className="modal-close-btn"
                  type="button"
                  aria-label="Close project modal"
                  onClick={() => setSelectedProject(null)}
                >
                  <X size={19} aria-hidden="true" />
                </button>
              </div>

              <h3 id="modal-project-title" className="modal-title">
                {selectedProject.title}
              </h3>

              <div className="modal-media-wrapper">
                <ProjectImageSlider
                  images={selectedProject.images}
                  title={selectedProject.title}
                />
              </div>

              <div className="modal-body-content">
                <div className="modal-section">
                  <h4 className="modal-subheading">Project Overview</h4>
                  <p className="modal-summary">{selectedProject.summary}</p>
                </div>

                {selectedProject.architectureOverview && (
                  <div className="modal-section">
                    <h4 className="modal-subheading">Architecture &amp; Implementation</h4>
                    <p className="modal-summary">{selectedProject.architectureOverview}</p>
                  </div>
                )}

                <div className="modal-section">
                  <h4 className="modal-subheading">Technologies &amp; Hardware Stack</h4>
                  <div className="modal-stack-line">
                    {selectedProject.stack.map((tech) => (
                      <span key={tech} className="modal-stack-token">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="modal-section">
                  <h4 className="modal-subheading">Key Deliverables &amp; Highlights</h4>
                  <ul className="modal-points-list">
                    {selectedProject.points.map((point) => (
                      <li key={point} className="modal-point-item">
                        <span className="point-bullet" aria-hidden="true">✦</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedProject.systemHighlight && (
                  <div className="modal-note-box">
                    <Sparkles size={17} className="note-icon" aria-hidden="true" />
                    <div>
                      <span className="modal-note-title">Core Engineering Highlight</span>
                      <p>{selectedProject.systemHighlight}</p>
                    </div>
                  </div>
                )}

                <div className="modal-footer-cta">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="btn-dual-gradient"
                    >
                      <span>Open Live Website</span>
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  )}
                  {selectedProject.slug && (
                    <Link
                      to={`/projects/${selectedProject.slug}`}
                      onClick={() => setSelectedProject(null)}
                      className={selectedProject.liveUrl ? 'btn-outline-clean' : 'btn-dual-gradient'}
                    >
                      <span>Full Case Study Page</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
