import { useState, useEffect } from 'react'
import { Phone, Calendar, ArrowRight } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import './Navbar.css'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  const { name, tagline, logoAlt, navbarLogo } = salonData.brand
  const { primaryPhoneTel, primaryPhoneDisplay } = salonData.contact
  const { currentPath, navigate } = useNavigation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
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

  const closeMenu = () => {
    setMobileMenuOpen(false)
  }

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
    { label: 'Treatments', path: '/services' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Contact', path: '/contact' },
  ]

  const isLinkActive = (path) => {
    if (path === '/') return currentPath === '/'
    return currentPath === path || currentPath.startsWith(path + '/')
  }

  return (
    <header className={`ss-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="ss-header-inner">
        {/* Salon Brand Logo */}
        <div className="ss-logo">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            aria-label={`${name} - Return to Homepage`}
          >
            <img
              src={navbarLogo || '/images/ajantas-salon-logo-transparent.png'}
              alt={logoAlt || name}
              className="ss-logo-img"
              width="100"
              height="65"
              loading="eager"
            />
          </a>
        </div>

        {/* Minimalist 4-line Burger Menu for Mobile inspired by ss.art4web.co */}
        <button
          type="button"
          className={`ss-burger ${mobileMenuOpen ? 'open' : ''}`}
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

        {/* Desktop Navigation */}
        <nav className="ss-nav" aria-label="Main Navigation">
          <ul className="ss-nav-list">
            {navLinks.map((link) => {
              const active = isLinkActive(link.path)
              return (
                <li key={link.path} className="ss-nav-item">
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

        {/* Direct Phone / Reservation Action */}
        <div className="ss-header-actions">
          <a
            href={`tel:${primaryPhoneTel}`}
            className="ss-reservation-link"
            aria-label={`Reservations / Inquiries: ${primaryPhoneDisplay}`}
          >
            <span className="res-prefix">Reservations :</span>
            <span className="res-number">{primaryPhoneDisplay}</span>
          </a>

          <a
            href="/contact"
            className="btn btn-primary ss-book-btn"
            onClick={handleBookClick}
          >
            <Calendar size={13} aria-hidden="true" />
            <span>Book Visit</span>
          </a>
        </div>
      </div>

      {/* Fullscreen Mobile Drawer */}
      <div className={`ss-mobile-drawer ${mobileMenuOpen ? 'open' : ''}`} aria-hidden={!mobileMenuOpen}>
        <div className="ss-mobile-drawer-content">
          <div className="ss-mobile-tagline">{tagline || "Salon for He & She"}</div>
          <nav className="ss-mobile-nav">
            <ul>
              {navLinks.map((link, idx) => (
                <li key={link.path} style={{ animationDelay: `${idx * 0.05}s` }}>
                  <a
                    href={link.path}
                    className={isLinkActive(link.path) ? 'active' : ''}
                    onClick={(e) => handleNavClick(e, link.path)}
                  >
                    <span>{link.label}</span>
                    <ArrowRight size={18} className="link-arrow" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ss-mobile-footer">
            <div className="ss-mobile-hours">
              <span className="open-badge">Open Daily</span>
              <p>Appointments & Inquiries</p>
              <a href={`tel:${primaryPhoneTel}`} className="mobile-tel">
                {primaryPhoneDisplay}
              </a>
            </div>

            <a
              href="/contact"
              className="btn btn-primary btn-lg"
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
