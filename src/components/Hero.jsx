import { ArrowRight } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import './Hero.css'

export default function Hero() {
  const { establishmentYear } = salonData.brand
  const { navigate } = useNavigation()

  const handleBookVisit = (e) => {
    e.preventDefault()
    navigate('/contact', { scrollTo: 'appointment' })
  }

  const handleExploreServices = (e) => {
    e.preventDefault()
    navigate('/services')
  }

  const handleScrollToAbout = () => {
    const target = document.getElementById('home-about')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="ss-hero-stage" aria-label="Ajanta's Salon for He & She">
      {/* Transparent Top Window revealing the portrait / studio stage */}
      <div className="ss-hero-window" aria-hidden="true" />

      {/* Bottom-Right Deep Burgundy Block (Reference .content-box.intro) */}
      <div className="ss-hero-box">
        {/* Straddling Circular Scroll-Mouse Button */}
        <button
          type="button"
          className="ss-scroll-circle ss-hero-scroll-btn"
          onClick={handleScrollToAbout}
          aria-label="Scroll down to discover Ajanta's Salon"
        >
          <span className="ss-mouse-glyph" aria-hidden="true" />
        </button>

        <div className="ss-hero-inner">
          <span className="ss-hero-eyebrow">
            ESTABLISHED {establishmentYear} &bull; SHARANPUR ROAD, NASHIK
          </span>

          <h1 className="ss-hero-title">
            Hair &amp; beauty care,
            <br />
            <span className="italic">crafted with care</span>
          </h1>

          <p className="ss-hero-subtitle">
            Unisex hair styling, verified hair colour, revitalizing skin care and bridal artistry in Nashik.
          </p>

          <div className="ss-hero-actions">
            <a
              href="/contact"
              className="ss-link"
              onClick={handleBookVisit}
            >
              <span>Book an Appointment</span>
              <ArrowRight size={12} aria-hidden="true" />
            </a>
            <a
              href="/services"
              className="ss-link rose"
              onClick={handleExploreServices}
            >
              <span>View Services</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
