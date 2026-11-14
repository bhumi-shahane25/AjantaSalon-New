import { MessageCircle, Sparkles, Check, ArrowRight } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import ImageWithFallback from './ImageWithFallback'
import './SignatureSection.css'

export default function SignatureSection() {
  const { title, subtitle, description, highlights, imageAlt, enquiryMessage } = salonData.signature
  const { whatsappNumber } = salonData.contact
  const { navigate } = useNavigation()

  const handleBridalWhatsApp = () => {
    const text = encodeURIComponent(enquiryMessage)
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  const handleBookBridal = () => {
    navigate('/contact', { scrollTo: 'appointment', service: 'Bridal & Engagement Makeup' })
  }

  return (
    <section className="ss-signature-section" aria-label="Bridal Artistry & Occasions">
      <div className="container">
        <div className="ss-signature-grid">
          {/* Visual Presentation */}
          <div className="ss-signature-media-wrap reveal">
            <div className="media-frame">
              <ImageWithFallback
                src="/images/salon/IMG_5026_salon.jpg"
                alt={imageAlt || "Traditional wedding styling by Ajanta's Salon Nashik"}
                className="signature-photo"
              />
            </div>
            <div className="media-caption-tag">
              <span>Bridal Artistry &bull; Nashik Atelier</span>
            </div>
          </div>

          {/* Narrative Content */}
          <div className="ss-signature-content reveal reveal-delay-1">
            <span className="section-eyebrow">BRIDAL & OCCASIONS</span>
            <h2 className="signature-heading">
              Bridal Styling & Special Occasions
            </h2>
            <p className="signature-lead">Personalized wedding makeup, pre-bridal skin prep, and occasion hair styling in Nashik.</p>
            <p className="signature-desc">{description}</p>

            {/* Highlights List */}
            <ul className="signature-highlights-list">
              {highlights.map((item, idx) => (
                <li key={idx}>
                  <span className="highlight-dash" aria-hidden="true">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Actions */}
            <div className="signature-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleBookBridal}
              >
                Book Bridal Consultation
              </button>
              <button
                type="button"
                className="btn btn-whatsapp"
                onClick={handleBridalWhatsApp}
              >
                <MessageCircle size={15} />
                <span>WhatsApp Inquiry</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
