import { Calendar, MessageCircle, ArrowRight } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import './HomeContactCTA.css'

export default function HomeContactCTA() {
  const { primaryPhoneDisplay, primaryPhoneTel, whatsappNumber } = salonData.contact
  const { navigate } = useNavigation()

  const handleBookVisit = (e) => {
    e.preventDefault()
    navigate('/contact', { scrollTo: 'appointment' })
  }

  const handleViewContact = (e) => {
    e.preventDefault()
    navigate('/contact')
  }

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello Ajanta's Salon, I would like to book an appointment.")
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="ss-home-contact-section" aria-label="Appointments & Contact">
      <div className="container">
        <div className="home-contact-card text-center">
          <span className="section-eyebrow reveal">RESERVATIONS & VISITS</span>
          <h2 className="home-contact-heading reveal reveal-delay-1">Book an Appointment</h2>
          <p className="home-contact-lead reveal reveal-delay-2">
            Reserve time with our senior stylists on Sharanpur Road for haircuts, verified hair coloring, skin care, or bridal consultations.
          </p>

          <div className="home-contact-actions reveal reveal-delay-3">
            <a href="/contact" className="btn btn-primary" onClick={handleBookVisit}>
              <Calendar size={15} aria-hidden="true" />
              <span>Book an Appointment</span>
            </a>
            <button
              type="button"
              className="btn btn-secondary home-wa-btn"
              onClick={handleWhatsApp}
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </button>
          </div>

          <div className="home-contact-meta reveal reveal-delay-4">
            <span className="contact-meta-item">
              Direct Desk: <a href={`tel:${primaryPhoneTel}`} className="meta-tel-link">{primaryPhoneDisplay}</a>
            </span>
            <span className="meta-sep" aria-hidden="true">&bull;</span>
            <span className="contact-meta-item">Open Daily: 10:00 AM &ndash; 8:30 PM</span>
            <span className="meta-sep" aria-hidden="true">&bull;</span>
            <a href="/contact" className="meta-contact-link" onClick={handleViewContact}>
              <span>Location & Directions</span>
              <ArrowRight size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
