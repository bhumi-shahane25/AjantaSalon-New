import { ArrowRight } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import './HomeIntro.css'

export default function HomeIntro() {
  const { establishmentYear, experienceYears } = salonData.brand
  const { navigate } = useNavigation()

  const handleLearnMore = (e) => {
    e.preventDefault()
    navigate('/about')
  }

  return (
    <section className="ss-home-intro-section" aria-label="About Ajanta's Salon">
      <div className="container">
        <div className="ss-home-intro-inner">
          <span className="section-eyebrow reveal">ABOUT AJANTA'S SALON</span>
          <h2 className="home-intro-heading reveal reveal-delay-1">
            A welcoming sanctuary on Sharanpur Road, crafting over {experienceYears} years of personalized hair, skin and bridal care in Nashik.
          </h2>
          <p className="home-intro-lead reveal reveal-delay-2">
            Established in {establishmentYear}, Ajanta's Salon for He & She provides dedicated styling and treatment spaces for both women and men. We believe in honest consultations, unhurried appointments, and using authentic salon formulations we trust on ourselves.
          </p>
          <div className="home-intro-actions reveal reveal-delay-3">
            <a href="/about" className="editorial-link" onClick={handleLearnMore}>
              <span>Discover Our Story & Philosophy</span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
