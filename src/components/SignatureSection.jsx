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
          <div className="ss-signature-media-wrap">
            <div className="media-frame">
              <ImageWithFallback
                src="/images/salon/IMG_5026_salon.jpg"
                alt={imageAlt || "Traditional wedding styling by Ajanta's Salon Nashik"}
                className="signature-photo"
                loading="lazy"
              />
              <div className="media-caption-tag">
                <span>Bridal Artistry &bull; Nashik</span>
              </div>
            </div>
          </div>

          {/* Narrative Content */}
          <div className="ss-signature-content">
            <span className="section-eyebrow">SIGNATURE SPECIALTY</span>
            <h2 className="signature-heading">
              Bridal Styling & <span className="italic">Celebrations</span>
            </h2>
            <p className="signature-lead">{subtitle}</p>
            <p className="signature-desc">{description}</p>

            {/* Highlights List */}
            <ul className="signature-highlights-list">
              {highlights.map((item, idx) => (
                <li key={idx}>
                  <div className="highlight-bullet">
                    <Check size={13} aria-hidden="true" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Actions */}
            <div className="signature-actions">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={handleBookBridal}
              >
                Schedule Bridal Consultation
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
