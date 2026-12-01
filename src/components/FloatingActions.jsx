import { useState, useEffect } from 'react'
import { MessageCircle, Phone, Calendar } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import './FloatingActions.css'

export default function FloatingActions() {
  const { whatsappNumber, primaryPhoneTel } = salonData.contact
  const { navigate } = useNavigation()
  const [scrolledPastHero, setScrolledPastHero] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolledPastHero(window.scrollY > 420)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleBookClick = () => {
    navigate('/contact', { scrollTo: 'appointment' })
  }

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello Ajanta's Salon, I would like to inquire about an appointment.")
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <aside className="ss-floating-wa" aria-label="WhatsApp quick chat">
        <button
          type="button"
          className="wa-circle-btn"
          onClick={handleWhatsApp}
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={21} />
          <span className="wa-tooltip">WhatsApp Ajanta's</span>
        </button>
      </aside>

      <div className={`ss-mobile-sticky-bar ${scrolledPastHero ? 'visible' : ''}`}>
        <a href={`tel:${primaryPhoneTel}`} className="mobile-bar-call" aria-label="Call salon">
          <Phone size={15} />
          <span>Call</span>
        </a>
        <button
          type="button"
          className="mobile-bar-book"
          onClick={handleBookClick}
          aria-label="Book appointment"
        >
          <Calendar size={15} />
          <span>Book Appointment</span>
        </button>
        <button
          type="button"
          className="mobile-bar-wa"
          onClick={handleWhatsApp}
          aria-label="WhatsApp enquiry"
        >
          <MessageCircle size={15} />
          <span>WhatsApp</span>
        </button>
      </div>
    </>
  )
}
