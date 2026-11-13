import { ArrowRight, Calendar, Phone } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import './Hero.css'

export default function Hero() {
  const { name, tagline, establishmentYear, experienceYears } = salonData.brand
  const { primaryPhoneTel, primaryPhoneDisplay } = salonData.contact
  const { navigate } = useNavigation()

  const handleBookVisit = (e) => {
    e.preventDefault()
    navigate('/contact', { scrollTo: 'appointment' })
  }

  const handleExploreTreatments = (e) => {
    e.preventDefault()
    navigate('/services')
  }

  const handleScrollDown = () => {
    const el = document.getElementById('about-intro')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="ss-hero" aria-label="Ajanta's Salon Introduction">
      {/* Background genuine salon photograph with atmospheric overlay */}
      <div className="ss-hero-bg">
        <img
          src="/images/salon/18.webp"
          alt="Ajanta's Salon for He & She interior styling stations, mirrors, and client chairs in Nashik"
          className="ss-hero-img"
          fetchPriority="high"
          loading="eager"
        />
        <div className="ss-hero-overlay" />
      </div>

      <div className="container ss-hero-container">
        {/* Established Eyebrow */}
        <div className="ss-hero-eyebrow">
          <span className="eyebrow-line" />
          <span className="eyebrow-text">ESTABLISHED {establishmentYear} • SHARANPUR ROAD, NASHIK</span>
          <span className="eyebrow-line" />
        </div>

        {/* Hero Main Headline (Inspired by reference: "Your best beauty ritual") */}
        <h1 className="ss-hero-title">
          Your best <br />
          <span className="italic">beauty ritual</span>
        </h1>

        {/* Subtitle */}
        <p className="ss-hero-subtitle">
          Thoughtful hair, skin and bridal artistry for he & she. A calm, welcoming sanctuary 
          crafting {experienceYears}+ years of personalized grooming in Nashik.
        </p>

        {/* Action Buttons */}
        <div className="ss-hero-actions">
          <a
            href="/contact"
            className="btn btn-primary btn-lg ss-hero-btn"
            onClick={handleBookVisit}
          >
            <Calendar size={15} aria-hidden="true" />
            <span>Book an Appointment</span>
          </a>

          <a
            href="/services"
            className="btn btn-secondary ss-hero-btn-secondary"
            onClick={handleExploreTreatments}
          >
            <span>Explore Treatments</span>
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>

        {/* Trust Badges Bar */}
        <div className="ss-hero-trust-bar">
          <div className="trust-item">
            <span className="trust-number">17+</span>
            <span className="trust-label">Years of Heritage</span>
          </div>
          <span className="trust-sep" />
          <div className="trust-item">
            <span className="trust-number">Unisex</span>
            <span className="trust-label">He & She Studios</span>
          </div>
          <span className="trust-sep" />
          <div className="trust-item">
            <span className="trust-number">Genuine</span>
            <span className="trust-label">Salon Products</span>
          </div>
          <span className="trust-sep" />
          <div className="trust-item">
            <span className="trust-number">Academy</span>
            <span className="trust-label">Practical Courses</span>
          </div>
        </div>
      </div>

      {/* Interactive Mouse Scroll Indicator (Inspired by ss.art4web.co) */}
      <button
        type="button"
        className="ss-mouse-scroll"
        onClick={handleScrollDown}
        aria-label="Scroll to discover more"
      >
        <div className="mouse-icon">
          <div className="wheel" />
        </div>
        <span className="scroll-caption">Discover Ajanta's</span>
      </button>
    </section>
  )
}
