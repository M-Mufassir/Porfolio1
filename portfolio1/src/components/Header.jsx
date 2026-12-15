import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion as Motion, useScroll, useSpring } from 'motion/react'
import { Command, Layers, Menu, Moon, X } from 'lucide-react'

export function Header({
  brandProfile,
  navigationItems,
  theme,
  toggleTheme,
  onOpenCommand,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [headerTone, setHeaderTone] = useState('dark')
  const location = useLocation()

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    const detectHeaderSurface = () => {
      const y = window.scrollY
      setScrolled(y > 24)

      if (theme === 'dark') {
        setHeaderTone('dark')
        return
      }

      // Inspect which layered surface band sits behind the navbar vertical midpoint
      const probeY = 44
      const bands = document.querySelectorAll('[data-surface]')
      let matchedSurface = 'navy'
      for (const band of bands) {
        const rect = band.getBoundingClientRect()
        if (rect.top <= probeY && rect.bottom >= probeY) {
          matchedSurface = band.getAttribute('data-surface') || 'navy'
          break
        }
      }
      setHeaderTone(matchedSurface === 'navy' ? 'dark' : 'light')
    }

    window.addEventListener('scroll', detectHeaderSurface, { passive: true })
    window.addEventListener('resize', detectHeaderSurface, { passive: true })
    const timer = window.setTimeout(detectHeaderSurface, 60)
    detectHeaderSurface()

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', detectHeaderSurface)
      window.removeEventListener('resize', detectHeaderSurface)
    }
  }, [theme, location.pathname])

  return (
    <header
      className={`site-header ${scrolled ? 'is-scrolled' : ''}`}
      data-header-tone={headerTone}
    >
      <Motion.div className="scroll-progress-line" style={{ scaleX }} aria-hidden="true" />

      <div className="header-inner">
        <Link className="brand-lockup" to="/" aria-label={`${brandProfile.name} - Home`}>
          <picture className="brand-logo-picture">
            <source srcSet="/images/mufassir-logo.webp" type="image/webp" />
            <img
              src="/images/mufassir-logo.png"
              alt="MUFASSIR.dev"
              className="brand-logo-img"
            />
          </picture>
        </Link>

        {/* Primary Multi-Page Navigation with Shared Spring Underline */}
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigationItems.map((item) => {
            const isActive =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to)

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`nav-link ${isActive ? 'is-active' : ''}`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <Motion.span
                    layoutId="nav-underline"
                    className="nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </NavLink>
            )
          })}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-action-btn cmdk-btn"
            onClick={onOpenCommand}
            aria-label="Open quick navigation menu (Ctrl+K)"
            title="Quick Jump (Ctrl+K)"
          >
            <Command size={14} aria-hidden="true" />
            <span>K</span>
          </button>

          <button
            className="icon-action-btn theme-mode-btn"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Switch to Layered Navy & Ash contrast mode'
                : 'Switch to Dual-Tone Deep Navy dark mode'
            }
            title={
              theme === 'dark'
                ? 'Switch to Layered Navy & Ash Mode'
                : 'Switch to Deep Navy Dark Mode'
            }
            type="button"
          >
            {theme === 'dark' ? (
              <Layers size={15} aria-hidden="true" />
            ) : (
              <Moon size={15} aria-hidden="true" />
            )}
          </button>

          <Link className="header-cta" to="/contact">
            Let&apos;s Work
          </Link>

          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            type="button"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <Motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="mobile-nav-drawer"
            aria-label="Mobile navigation"
          >
            {navigationItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `mobile-nav-link ${isActive ? 'is-active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </Motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
