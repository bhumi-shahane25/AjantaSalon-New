import { useState, useEffect } from 'react'
import { Phone, ArrowRight } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import './Navbar.css'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  const { name, tagline, establishmentYear, logoAlt } = salonData.brand
  const { primaryPhoneTel, primaryPhoneDisplay } = salonData.contact
  const { currentPath, navigate } = useNavigation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const closeMenu = () => setMobileMenuOpen(false)

  const handleNavClick = (e, path) => {
    e.preventDefault()
    navigate(path)
    closeMenu()
  }

  const handleBookClick = (e) => {
    e.preventDefault()
    navigate('/contact', { scrollTo: 'appointment' })
    closeMenu()
  }

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Contact', path: '/contact' },
  ]

  const isLinkActive = (path) => {
    if (path === '/') return currentPath === '/'
    return currentPath === path || currentPath.startsWith(path + '/')
  }

  return (
    <header
      id="header"
      className={`ss-header ${isScrolled ? 'backgrounded' : ''} ${mobileMenuOpen ? 'menu-open' : ''}`}
    >
      <div className="ss-header-wrapper">
        {/* Top-Left Brand Logo & Spaced Wordmark */}
        <div className="ss-logo">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            aria-label={`${name} - Return to Homepage`}
          >
            <span className="ss-logo-emblem">
              <img
                src="/images/ajantas-salon-logo-light.png"
                alt={logoAlt || name}
                className="ss-logo-img"
                width="108"
                height="71"
                loading="eager"
              />
            </span>
            <span className="ss-logo-wordmark">
              <span className="wordmark-main">AJANTA'S SALON</span>
              <span className="wordmark-sub">FOR HE &amp; SHE &bull; EST. {establishmentYear}</span>
            </span>
          </a>
        </div>

        {/* Desktop Left-Aligned Vertical Navigation (with — dash slide-in) */}
        <nav className="ss-navigation" aria-label="Main Navigation">
          <ul className="ss-nav-list">
            {navLinks.map((link) => {
              const active = isLinkActive(link.path)
              return (
                <li key={link.path}>
                  <a
                    href={link.path}
                    className={`ss-nav-link ${active ? 'active' : ''}`}
                    onClick={(e) => handleNavClick(e, link.path)}
                    aria-current={active ? 'page' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Bottom-Left Double-Bordered Reservation CTA (Desktop) & Phone Icon (Mobile) */}
        <div className="ss-header-bottom">
          <a
            href={`tel:${primaryPhoneTel}`}
            className="ss-reservation"
            aria-label={`Reservations: ${primaryPhoneDisplay}`}
          >
            <Phone size={18} className="res-mobile-icon" aria-hidden="true" />
            <span className="res-desktop-text">
              Reservations &mdash; {primaryPhoneDisplay}
            </span>
          </a>

          <a
            href="/contact"
            className="ss-book-text-link"
            onClick={handleBookClick}
          >
            <span>Book an Appointment</span>
            <ArrowRight size={12} aria-hidden="true" />
          </a>
        </div>

        {/* Mobile 4-Line Burger Menu (<=1025px) */}
        <button
          type="button"
          className={`ss-burger ${mobileMenuOpen ? 'close' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <div className="lines">
            <span className="line" />
            <span className="line" />
            <span className="line" />
            <span className="line" />
          </div>
        </button>
      </div>

      {/* Reference-Style Right-Aligned Warm Taupe Mobile Drawer Overlay */}
      <div
        className={`ss-mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="ss-mobile-drawer-backdrop" onClick={closeMenu} />
        <div className="ss-mobile-drawer-panel">
          <div className="ss-mobile-tagline">{tagline || 'Salon for He & She'}</div>

          <nav className="ss-mobile-nav" aria-label="Mobile Navigation">
            <ul>
              {navLinks.map((link) => {
                const active = isLinkActive(link.path)
                return (
                  <li key={link.path}>
                    <a
                      href={link.path}
                      className={active ? 'active' : ''}
                      onClick={(e) => handleNavClick(e, link.path)}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="ss-mobile-footer">
            <div className="ss-mobile-hours">
              <span className="open-badge">Open Tue &ndash; Sun</span>
              <p>10:00 AM &ndash; 8:30 PM &bull; Sharanpur Rd, Nashik</p>
              <a href={`tel:${primaryPhoneTel}`} className="mobile-tel">
                {primaryPhoneDisplay}
              </a>
            </div>

            <a
              href="/contact"
              className="btn btn-primary"
              onClick={handleBookClick}
            >
              Book an Appointment
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
