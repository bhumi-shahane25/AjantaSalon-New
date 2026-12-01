import { ArrowRight } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import ImageWithFallback from './ImageWithFallback'
import './HomeContactCTA.css'

export default function HomeContactCTA() {
  const { primaryPhoneDisplay, primaryPhoneTel, whatsappNumber } = salonData.contact
  const { navigate } = useNavigation()

  const handleBookVisit = (e) => {
    e.preventDefault()
    navigate('/contact', { scrollTo: 'appointment' })
  }

  const handleWhatsApp = (e) => {
    e.preventDefault()
    const text = encodeURIComponent("Hello Ajanta's Salon, I would like to book an appointment or enquire about gift vouchers.")
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="ss-gift-voucher-section" aria-label="Bridal Styling, Gift Vouchers & Appointments">
      <div className="ss-gift-media">
        <ImageWithFallback
          src="/images/salon/IMG_5026_salon.jpg"
          alt="Traditional bridal & occasion styling by Ajanta's Salon Nashik"
          className="ss-gift-img"
          objectPosition="center top"
          priority={true}
        />
      </div>

      <div className="ss-gift-content-col">
        <div className="ss-gift-content reveal">
          <h3>Bridal &amp; Gift Vouchers</h3>
          <p className="ss-gift-lead">
            <span className="editorial-lead">
              Reserve your visit or treat someone special.{' '}
            </span>
            Book with our senior stylists on Sharanpur Road for haircuts, verified hair colour, bridal styling, or custom gift vouchers redeemable on any salon service.
          </p>

          <div className="ss-gift-links">
            <a href="/contact" className="ss-link dark" onClick={handleBookVisit}>
              <span>Book an Appointment</span>
              <ArrowRight size={12} aria-hidden="true" />
            </a>
            <a
              href={`https://wa.me/${whatsappNumber}`}
              className="ss-link dark"
              onClick={handleWhatsApp}
            >
              <span>WhatsApp &amp; Gift Vouchers</span>
            </a>
          </div>

          <div className="ss-gift-meta">
            <span>Desk: <a href={`tel:${primaryPhoneTel}`}>{primaryPhoneDisplay}</a></span>
            <span>&bull; Tue &ndash; Sun: 10:00 AM &ndash; 8:30 PM</span>
          </div>
        </div>
      </div>
    </section>
  )
}
