import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight, Mail, Phone } from 'lucide-react'

export function Footer({ brandProfile, navigationItems }) {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="site-footer" data-surface="navy">
      <div className="footer-top-accent" aria-hidden="true" />
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" aria-label="MUFASSIR.dev - Home">
            <picture className="footer-logo-picture">
              <source srcSet="/images/mufassir-logo.webp" type="image/webp" />
              <img
                src="/images/mufassir-logo.png"
                alt="MUFASSIR.dev"
                className="footer-logo-img"
                loading="lazy"
              />
            </picture>
          </Link>
          <p className="footer-tagline">{brandProfile.tagline}</p>
          <div className="footer-quick-contacts">
            <a href="mailto:mufassirriswan@gmail.com">
              <Mail size={13} aria-hidden="true" />
              <span>mufassirriswan@gmail.com</span>
            </a>
            <a href="tel:+94774233426">
              <Phone size={13} aria-hidden="true" />
              <span>+94 77 423 3426</span>
            </a>
          </div>
        </div>

        <div className="footer-nav-columns">
          <div className="footer-col">
            <span className="footer-col-title">Navigation</span>
            <nav className="footer-routes" aria-label="Footer page links">
              {navigationItems.map((item) => (
                <Link key={item.to} to={item.to} className="footer-route-link">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="footer-col">
            <span className="footer-col-title">Project Tracks</span>
            <div className="footer-routes">
              <Link to="/projects?category=software" className="footer-route-link">
                Software &amp; Live Websites
              </Link>
              <Link to="/projects?category=hardware" className="footer-route-link">
                Hardware, Robotics &amp; IoT
              </Link>
              <Link to="/freelance" className="footer-route-link">
                Custom Services
              </Link>
              <a
                href="https://www.linkedin.com/in/mohamedmufassir"
                target="_blank"
                rel="noreferrer noopener"
                className="footer-route-link inline-ext"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/M-Mufassir/"
                target="_blank"
                rel="noreferrer noopener"
                className="footer-route-link inline-ext"
              >
                <span>GitHub</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <p className="footer-copy">
          © {currentYear} {brandProfile.name} • Computer Systems Engineering &amp; TechTitude Labs
        </p>
        <button
          className="back-to-top-btn"
          onClick={scrollToTop}
          aria-label="Scroll back to top of page"
          type="button"
        >
          <span>Back to Top</span>
          <ArrowUp size={15} aria-hidden="true" />
        </button>
      </div>
    </footer>
  )
}
