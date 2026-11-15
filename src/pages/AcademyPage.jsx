import { ArrowRight, MessageCircle } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useNavigation } from '../context/NavigationContext'
import Academy from '../components/Academy'

export default function AcademyPage() {
  const { whatsappNumber } = salonData.contact
  const { navigate } = useNavigation()

  useScrollReveal()

  const handleEnquireWhatsApp = () => {
    const text = encodeURIComponent("Hello Ajanta's Academy, I am interested in knowing more about your upcoming beauty, makeup, and hair courses.")
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  const handleBookVisit = (e) => {
    e.preventDefault()
    navigate('/contact', { scrollTo: 'appointment' })
  }

  return (
    <div className="academy-page-root page-transition">
      {/* Subpage Editorial Banner */}
      <section className="subpage-editorial-banner">
        <div className="container">
          <span className="section-eyebrow">VOCATIONAL BEAUTY EDUCATION &bull; NASHIK</span>
          <h1 className="subpage-title">
            Ajanta's Beauty Academy
          </h1>
          <p className="subpage-subtitle">
            Hands-on foundation and advanced vocational training in haircutting, bridal makeup, and beauty therapy in Nashik.
          </p>
        </div>
      </section>

      {/* Main Academy Courses Component */}
      <Academy />

      {/* Enrollment & Direct Consultation Banner */}
      <section className="section section-alt" aria-label="Academy Inquiries">
        <div className="container text-center reveal">
          <span className="section-eyebrow">ADMISSIONS & BATCHES</span>
          <h2 style={{ marginBottom: '1rem' }}>Begin Your Career in Beauty & Hair Mastery</h2>
          <p style={{ maxWidth: '640px', margin: '0 auto 2rem', color: 'var(--text-secondary)' }}>
            We maintain small batch sizes for personalized practical attention. Inquire about current batch schedules, fee structure, and kit requirements.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleEnquireWhatsApp}
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>Inquire on WhatsApp</span>
            </button>
            <a
              href="/contact"
              className="btn btn-secondary"
              onClick={handleBookVisit}
            >
              <span>Visit Our Nashik Academy</span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
