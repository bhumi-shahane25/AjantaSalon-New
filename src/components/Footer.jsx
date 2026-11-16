import { useState, useEffect } from 'react'
import { MapPin, Phone, MessageCircle, Clock, ExternalLink } from 'lucide-react'
import { InstagramIcon } from './Icons'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const { name, establishmentYear, tagline, footerLogo } = salonData.brand
  const { primaryPhoneDisplay, primaryPhoneTel, whatsappNumber, instagramUrl, instagramHandle } = salonData.contact
  const { primaryAddress, googleMapsUrl } = salonData.location
  const { navigate } = useNavigation()

  // Real-time Salon Clock calculation (Nashik IST: UTC+5:30)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Clock hands rotation
  const seconds = currentTime.getSeconds()
  const minutes = currentTime.getMinutes()
  const hours = currentTime.getHours()

  const secondDeg = (seconds / 60) * 360
  const minuteDeg = ((minutes + seconds / 60) / 60) * 360
  const hourDeg = (((hours % 12) + minutes / 60) / 12) * 360

  // Check if open (10:00 AM to 8:30 PM)
  const currentHour = hours + minutes / 60
  const isOpen = currentHour >= 10 && currentHour < 20.5

  const handleNavClick = (e, path) => {
    e.preventDefault()
    navigate(path)
  }

  return (
    <footer id="contact" className="ss-footer" aria-label="Salon Information and Contact">
      <div className="container">
        {/* 1. Working Clock and Opening Status (Exact design of ss.art4web.co) */}
        <div className="ss-clock-block reveal">
          <div className="ss-analog-clock" aria-hidden="true">
            <div className="clock-dial">
              {[...Array(12)].map((_, i) => (
                <div key={i} className={`clock-point point-${i + 1}`} />
              ))}
              <div
                className="hand hour"
                style={{ transform: `rotate(${hourDeg}deg)` }}
              />
              <div
                className="hand minute"
                style={{ transform: `rotate(${minuteDeg}deg)` }}
              />
              <div
                className="hand second"
                style={{ transform: `rotate(${secondDeg}deg)` }}
              />
              <div className="center-dot" />
            </div>
          </div>

          <div className="ss-opening-info">
            <div className={`status-pill ${isOpen ? 'open' : 'closed'}`}>
              <span className="dot" />
              <span>{isOpen ? "We're currently open!" : 'Salon currently closed for appointments'}</span>
            </div>
            <p className="hours-detail">
              Tuesday to Sunday: 10:00 AM – 8:30 PM &bull; Call ahead for immediate slot confirmation
            </p>
          </div>
        </div>

        {/* 2. Direct Large Phone & Inquiries (Counterpart to ss.art4web.co .mobile-mail row) */}
        <div className="ss-contact-row reveal reveal-delay-1">
          <div className="contact-col left">
            <span className="col-label">Reservations & Appointments</span>
            <a href={`tel:${primaryPhoneTel}`} className="contact-headline-link">
              {primaryPhoneDisplay}
            </a>
          </div>

          <div className="contact-col right">
            <span className="col-label">Instant WhatsApp Consultation</span>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Hello Ajanta's Salon, I would like to enquire about availability and services."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-headline-link wa-accent"
            >
              Chat on WhatsApp <span className="wa-arrow">&rarr;</span>
            </a>
          </div>
        </div>

        {/* 3. Where to Find Us (Counterpart to ss.art4web.co .where-to-find row) */}
        <div className="ss-location-row reveal reveal-delay-2">
          <div className="where-title">
            <h2>
              Where to find us
            </h2>
          </div>

          <div className="where-address">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="address-map-card"
            >
              <div className="address-text">
                <span className="brand-title">Ajanta's Salon for He & She</span>
                <p>
                  Near SBI ATM, Near Shraddha Hospital,<br />
                  Behind Kulkarni Garden, Sharanpur Road,<br />
                  Nashik, Maharashtra 422005
                </p>
              </div>

              <div className="map-badge">
                <MapPin size={15} />
                <span>Open in Google Maps</span>
                <ExternalLink size={12} />
              </div>
            </a>
          </div>
        </div>

        {/* 4. Editorial Bottom Navigation and Copyright */}
        <div className="ss-footer-bottom">
          <div className="footer-brand-meta">
            <img
              src="/images/ajantas-salon-footer-logo.png"
              alt={name}
              className="footer-logo-img"
              width="130"
              height="40"
              loading="lazy"
            />
            <p className="footer-tagline">
              Unisex Hair, Beauty, Nail Studio & Academy &bull; Nashik since {establishmentYear}
            </p>
          </div>

          <nav className="footer-nav">
            <a href="/" onClick={(e) => handleNavClick(e, '/')}>Home</a>
            <a href="/about" onClick={(e) => handleNavClick(e, '/about')}>About</a>
            <a href="/services" onClick={(e) => handleNavClick(e, '/services')}>Services</a>
            <a href="/gallery" onClick={(e) => handleNavClick(e, '/gallery')}>Gallery</a>
            <a href="/contact" onClick={(e) => handleNavClick(e, '/contact')}>Contact</a>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
              Instagram {instagramHandle}
            </a>
          </nav>

          <div className="footer-copyright">
            <p>&copy; {currentYear} {name}. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
