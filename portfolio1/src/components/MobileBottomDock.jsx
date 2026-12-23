import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion as Motion } from 'motion/react'
import {
  Briefcase,
  Cpu,
  Download,
  FolderKanban,
  Globe,
  Home,
  Layers,
  LayoutGrid,
  MessageCircle,
  Moon,
  Phone,
  Send,
  Sparkles,
  User,
  X,
} from 'lucide-react'

const PRIMARY_DOCK_ITEMS = [
  { label: 'Home', to: '/', icon: Home, exact: true },
  { label: 'Projects', to: '/projects', icon: FolderKanban },
  { label: 'Services', to: '/freelance', icon: Sparkles },
  { label: 'Inquire', to: '/contact', icon: Send },
]

const SHEET_ROUTES = [
  { label: 'About & Stack', desc: 'Bio & skills', to: '/about', icon: User },
  { label: 'Robotics Lab', desc: 'PID & AVR notes', to: '/robotics', icon: Cpu },
  { label: 'Experience', desc: 'Career & labs', to: '/experience', icon: Briefcase },
  { label: 'Live Websites', desc: '10 software works', to: '/projects?category=software', icon: Globe },
  { label: 'Hardware & IoT', desc: '8 embedded builds', to: '/projects?category=hardware', icon: Layers },
]

/**
 * Innovative Mobile Floating Bottom Dock ("Footer-style Navigation Bar")
 * + Spring-Up App Drawer Sheet for thumb-friendly mobile ergonomics.
 */
export function MobileBottomDock({ theme, toggleTheme, resumeLink }) {
  const [sheetOpen, setSheetOpen] = useState(false)
  const [dockTone, setDockTone] = useState('dark')
  const location = useLocation()

  useEffect(() => {
    const detectBottomSurface = () => {
      if (theme === 'dark') {
        setDockTone('dark')
        return
      }
      const probeY = window.innerHeight - 56
      const bands = document.querySelectorAll('[data-surface]')
      let matched = 'navy'
      for (const band of bands) {
        const rect = band.getBoundingClientRect()
        if (rect.top <= probeY && rect.bottom >= probeY) {
          matched = band.getAttribute('data-surface') || 'navy'
          break
        }
      }
      setDockTone(matched === 'navy' ? 'dark' : 'light')
    }

    window.addEventListener('scroll', detectBottomSurface, { passive: true })
    window.addEventListener('resize', detectBottomSurface, { passive: true })
    const timer = window.setTimeout(detectBottomSurface, 80)
    detectBottomSurface()

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', detectBottomSurface)
      window.removeEventListener('resize', detectBottomSurface)
    }
  }, [theme, location.pathname])

  const isSecondaryRouteActive = ['/about', '/robotics', '/experience'].some((path) =>
    location.pathname.startsWith(path)
  )

  return (
    <div className="mobile-dock-root" data-dock-tone={dockTone}>
      {/* Spring-Up Quick Menu Sheet above the Bottom Dock */}
      <AnimatePresence>
        {sheetOpen && (
          <>
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mobile-sheet-backdrop"
              onClick={() => setSheetOpen(false)}
              aria-hidden="true"
            />

            <Motion.div
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 28, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              className="mobile-dock-sheet"
              role="dialog"
              aria-label="More navigation links and actions"
            >
              <div className="mobile-sheet-handle" aria-hidden="true" />

              <div className="mobile-sheet-head">
                <div>
                  <span className="sheet-eyebrow">MUFASSIR.DEV // NAVIGATOR</span>
                  <strong>Explore Portfolio &amp; Quick Actions</strong>
                </div>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  className="sheet-close-btn"
                  aria-label="Close navigation drawer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="mobile-sheet-grid">
                {SHEET_ROUTES.map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setSheetOpen(false)}
                      className="mobile-sheet-tile"
                    >
                      <span className="sheet-tile-icon" aria-hidden="true">
                        <Icon size={17} />
                      </span>
                      <div className="sheet-tile-text">
                        <strong>{item.label}</strong>
                        <small>{item.desc}</small>
                      </div>
                    </Link>
                  )
                })}

                {resumeLink && (
                  <a
                    href={resumeLink.href}
                    download
                    onClick={() => setSheetOpen(false)}
                    className="mobile-sheet-tile is-accent"
                  >
                    <span className="sheet-tile-icon coral" aria-hidden="true">
                      <Download size={17} />
                    </span>
                    <div className="sheet-tile-text">
                      <strong>Technical CV</strong>
                      <small>Download PDF</small>
                    </div>
                  </a>
                )}
              </div>

              {/* Instant Direct Contact + Theme Strip inside Sheet */}
              <div className="mobile-sheet-actions">
                <a
                  href="https://wa.me/94774233426"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="sheet-quick-pill wa"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a href="tel:+94774233426" className="sheet-quick-pill">
                  <Phone size={14} aria-hidden="true" />
                  <span>Call Direct</span>
                </a>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="sheet-quick-pill"
                >
                  {theme === 'dark' ? <Layers size={14} /> : <Moon size={14} />}
                  <span>{theme === 'dark' ? 'Layered' : 'Navy Dark'}</span>
                </button>
              </div>
            </Motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating Footer-Style Bottom Navigation Bar */}
      <nav className="mobile-bottom-dock" aria-label="Mobile bottom navigation">
        {PRIMARY_DOCK_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = item.exact
            ? location.pathname === '/'
            : location.pathname.startsWith(item.to)

          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setSheetOpen(false)}
              className={`dock-nav-item ${isActive && !sheetOpen ? 'is-active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              {isActive && !sheetOpen && (
                <Motion.span
                  layoutId="mobile-dock-pill"
                  className="dock-active-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <Icon size={18} className="dock-item-icon" aria-hidden="true" />
              <span className="dock-item-label">{item.label}</span>
            </Link>
          )
        })}

        {/* 5th Button: More / App Drawer Toggle */}
        <button
          type="button"
          onClick={() => setSheetOpen((prev) => !prev)}
          className={`dock-nav-item ${sheetOpen || isSecondaryRouteActive ? 'is-active' : ''}`}
          aria-expanded={sheetOpen}
          aria-label="Open more navigation pages and quick actions"
        >
          {(sheetOpen || isSecondaryRouteActive) && (
            <Motion.span
              layoutId="mobile-dock-pill"
              className="dock-active-pill"
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            />
          )}
          {sheetOpen ? (
            <X size={18} className="dock-item-icon" aria-hidden="true" />
          ) : (
            <LayoutGrid size={18} className="dock-item-icon" aria-hidden="true" />
          )}
          <span className="dock-item-label">{sheetOpen ? 'Close' : 'More'}</span>
        </button>
      </nav>
    </div>
  )
}
