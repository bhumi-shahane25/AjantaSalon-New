import { ArrowRight, Calendar, Phone } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import './Hero.css'

export default function Hero() {
  const { establishmentYear } = salonData.brand
  const { primaryPhoneTel, primaryPhoneDisplay } = salonData.contact
  const { navigate } = useNavigation()

  const handleBookVisit = (e) => {
    e.preventDefault()
    navigate('/contact', { scrollTo: 'appointment' })
  }

  const handleExploreServices = (e) => {
    e.preventDefault()
    navigate('/services')
  }

  return (
    <section className="ss-hero" aria-label="Ajanta's Salon for He & She">
      {/* Background genuine salon photograph with quiet contrast overlay */}
      <div className="ss-hero-bg">
        <img
          src="/images/salon/18.webp"
          alt="Ajanta's Salon styling stations, mirrors, and client chairs in Nashik"
          className="ss-hero-img"
          loading="eager"
          decoding="async"
        />
        <div className="ss-hero-overlay" />
      </div>

      <div className="container ss-hero-container">
        <span className="ss-hero-eyebrow">
          ESTABLISHED {establishmentYear} &bull; SHARANPUR ROAD, NASHIK
        </span>

        <h1 className="ss-hero-title">
          Hair & beauty care, <br />
          <span className="italic">crafted with care</span>
        </h1>

        <p className="ss-hero-subtitle">
          Unisex hair styling, verified hair color, revitalizing skin treatments and bridal artistry. Serving Nashik families with unhurried appointments and genuine salon products.
        </p>

        <div className="ss-hero-actions">
          <a
            href="/contact"
            className="btn btn-primary ss-hero-btn"
            onClick={handleBookVisit}
          >
            <Calendar size={15} aria-hidden="true" />
            <span>Book an Appointment</span>
          </a>

          <a
            href="/services"
            className="btn btn-secondary ss-hero-btn-secondary"
            onClick={handleExploreServices}
          >
            <span>View Services</span>
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

