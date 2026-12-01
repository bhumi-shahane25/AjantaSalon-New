import { useState, useEffect } from 'react'
import { MapPin, ArrowUp } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const { name, establishmentYear } = salonData.brand
  const { primaryPhoneDisplay, primaryPhoneTel, whatsappNumber, instagramUrl, instagramHandle } =
    salonData.contact
  const { googleMapsUrl } = salonData.location
  const { currentPath, navigate } = useNavigation()

  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const seconds = currentTime.getSeconds()
  const minutes = currentTime.getMinutes()
  const hours = currentTime.getHours()

  const secondDeg = (seconds / 60) * 360
  const minuteDeg = ((minutes + seconds / 60) / 60) * 360
  const hourDeg = (((hours % 12) + minutes / 60) / 12) * 360

  // Salon hours: Tuesday to Sunday 10:00 AM - 8:30 PM (Monday closed = getDay() === 1)
  const day = currentTime.getDay()
  const currentHour = hours + minutes / 60
  const isOpen = day !== 1 && currentHour >= 10 && currentHour < 20.5

  const handleNavClick = (e, path) => {
    e.preventDefault()
    navigate(path)
  }

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const waHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello Ajanta's Salon, I would like to enquire about availability and services."
  )}`

  return (
    <footer id="kontakt" className="ss-footer" aria-label="Salon Information and Contact">
      {/* 1. Transparent Portrait Window before Contact Block on Homepage */}
      {currentPath === '/' && <div className="ss-blank-window" aria-hidden="true" />}

      {/* 2. Warm Ivory Contact Section (#FBF0EC — exact Salón Soňa composition) */}
      <div className="ss-contact-section">
        <div className="ss-inner">
          {/* Analog Clock straddling Opening Hours border */}
          <div className="ss-clock-block reveal">
            <div className="ss-clock-wrapper">
              <div className="ss-analog-clock" aria-hidden="true">
                {[...Array(12)].map((_, i) => {
                  const num = i === 0 ? 12 : i
                  const isCardinal = num % 3 === 0
                  return (
                    <div
                      key={num}
                      className={`clock-line ${isCardinal ? 'cardinal' : ''}`}
                      style={{ transform: `rotate(${i * 30}deg)` }}
                    />
                  )
                })}
                <div className="hand hour" style={{ transform: `rotate(${hourDeg}deg)` }} />
                <div className="hand minute" style={{ transform: `rotate(${minuteDeg}deg)` }} />
                <div className="hand second" style={{ transform: `rotate(${secondDeg}deg)` }} />
              </div>
            </div>

            <div className="ss-opening-hours">
              <div className={`open-status-line ${isOpen ? 'open' : 'closed'}`}>
                <span className="status-dot" />
                <span>
                  {isOpen
                    ? "We're currently open!"
                    : day === 1
                    ? 'Closed Mondays — Call for advance bookings'
                    : 'Currently closed — Open Tue to Sun'}
                </span>
              </div>
              <p className="hours-subline">
                Tuesday to Sunday: 10:00 AM &ndash; 8:30 PM
              </p>
            </div>
          </div>

          {/* 50/50 Direct Phone & WhatsApp Row */}
          <div className="ss-contact-links-row reveal reveal-delay-1">
            <div className="ss-contact-col">
              <a href={`tel:${primaryPhoneTel}`} className="ss-contact-link">
                {primaryPhoneDisplay}
              </a>
              <span className="ss-contact-sublabel">Reservations / Info</span>
            </div>

            <div className="ss-contact-col">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="ss-contact-link"
              >
                WhatsApp Studio
              </a>
              <span className="ss-contact-sublabel">Instant Consultation</span>
            </div>
          </div>

          {/* Where to find us? + Bordered Google Maps Card */}
          <div className="ss-where-row reveal reveal-delay-2">
            <div className="ss-where-title">
              <h2>
                Where to
                <br />
                find us?
              </h2>
            </div>

            <div className="ss-address-card">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ss-address-anchor"
              >
                <div className="address-space">
                  <span className="address-brand">Ajanta's Salon for He &amp; She</span>
                  <p>
                    Near SBI ATM, Near Shraddha Hospital,
                    <br />
                    Behind Kulkarni Garden, Sharanpur Road,
                    <br />
                    Nashik, Maharashtra 422005
                  </p>
                </div>

                <div className="address-map-bar">
                  <MapPin size={15} aria-hidden="true" />
                  <span>Google Maps</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Transparent Scroll-to-Top Window revealing Stage Portrait */}
      <div className="ss-scrolltop-section">
        <button
          type="button"
          className="ss-scroll-circle"
          onClick={handleScrollTop}
          aria-label="Scroll back to top"
        >
          <ArrowUp size={15} aria-hidden="true" />
        </button>
      </div>

      {/* 4. Deep Plum Copyright, Rotating SINCE 2007 Seal & Footer Links (#572437) */}
      <div className="ss-copyright-section">
        <div className="ss-inner text-center">
          <div className="ss-social-block">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ss-link ss-social-link"
            >
              <span>Instagram {instagramHandle}</span>
            </a>
            <span className="follow-label">Follow Us</span>
          </div>

          {/* Rotating Circular "SINCE 2007" Badge Interrupting Horizontal Hairline */}
          <div className="ss-since-wrapper" aria-label={`Serving Nashik since ${establishmentYear}`}>
            <div className="ss-since-mask">
              <svg
                className="ss-since-spinner"
                viewBox="0 0 100 100"
                width="76"
                height="76"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="sinceCirclePath"
                    d="M 50, 50 m -34, 0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0"
                  />
                </defs>
                <text fill="#FFFFFF" fontSize="9.5" fontWeight="700" letterSpacing="3.4">
                  <textPath href="#sinceCirclePath" startOffset="0%">
                    &bull; SINCE {establishmentYear} &bull; NASHIK &nbsp;
                  </textPath>
                </text>
              </svg>
            </div>
          </div>

          <div className="ss-footer-logo-wrap">
            <img
              src="/images/ajantas-salon-logo-light.png"
              alt={name}
              className="footer-logo-img"
              width="220"
              height="145"
              loading="lazy"
            />
          </div>

          <nav className="ss-footer-nav" aria-label="Footer Navigation">
            <a href="/" onClick={(e) => handleNavClick(e, '/')}>Home</a>
            <a href="/about" onClick={(e) => handleNavClick(e, '/about')}>About</a>
            <a href="/services" onClick={(e) => handleNavClick(e, '/services')}>Services</a>
            <a href="/gallery" onClick={(e) => handleNavClick(e, '/gallery')}>Gallery</a>
            <a href="/contact" onClick={(e) => handleNavClick(e, '/contact')}>Contact</a>
          </nav>

          <p className="ss-copyright-copy">
            &copy; {establishmentYear}&ndash;{currentYear} {name.toUpperCase()} | ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  )
}
