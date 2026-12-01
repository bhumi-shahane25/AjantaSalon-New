import { MessageCircle, ArrowRight } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import ImageWithFallback from './ImageWithFallback'
import './SignatureSection.css'

export default function SignatureSection() {
  const { title, subtitle, description, highlights, image, imageAlt, enquiryMessage } = salonData.signature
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
      <div className="ss-inner">
        <div className="ss-signature-grid">
          <div className="ss-signature-media-wrap reveal">
            <div className="media-frame">
              <ImageWithFallback
                src={image || '/images/salon/IMG_5026_salon.jpg'}
                alt={imageAlt || "Traditional wedding styling by Ajanta's Salon Nashik"}
                className="signature-photo"
                objectPosition="center top"
              />
            </div>
            <div className="media-caption-tag">
              <span>Bridal Artistry &bull; Nashik Atelier</span>
            </div>
          </div>

          <div className="ss-signature-content reveal reveal-delay-1">
            <span className="signature-eyebrow">SIGNATURE SHOWCASE</span>
            <h2 className="signature-heading">{title}</h2>
            <p className="signature-desc">
              <span className="editorial-lead">{subtitle} </span>
              {description}
            </p>

            <ul className="signature-highlights-list">
              {highlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <div className="signature-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleBookBridal}
              >
                <span>Book Bridal Consultation</span>
                <ArrowRight size={13} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn-whatsapp"
                onClick={handleBridalWhatsApp}
              >
                <MessageCircle size={14} aria-hidden="true" />
                <span>WhatsApp Inquiry</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
