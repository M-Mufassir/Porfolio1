import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion as Motion, useScroll, useSpring } from 'motion/react'
import { Command, Layers, Moon, Search } from 'lucide-react'

export function Header({
  brandProfile,
  navigationItems,
  theme,
  toggleTheme,
  onOpenCommand,
}) {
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

        {/* Desktop Multi-Page Navigation (Mobile moves to Floating Bottom Dock!) */}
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
            aria-label="Open quick search & navigation (Ctrl+K)"
            title="Quick Jump (Ctrl+K)"
          >
            <Command size={14} className="desktop-only-icon" aria-hidden="true" />
            <Search size={15} className="mobile-only-icon" aria-hidden="true" />
            <span className="cmdk-key-label">K</span>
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

          <Link className="header-cta desktop-only-cta" to="/contact">
            Let&apos;s Work
          </Link>
        </div>
      </div>
    </header>
  )
}
