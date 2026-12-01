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
    <section id="home-about" className="ss-home-intro-section" aria-label="About Ajanta's Salon">
      <div className="ss-inner">
        <div className="reveal">
          <span className="ss-about-eyebrow">ABOUT AJANTA'S SALON</span>
          <p className="ss-about-narrative">
            <span className="editorial-lead">
              A welcoming sanctuary on Sharanpur Road, crafting over {experienceYears} years of personalized hair, skin and bridal care in Nashik.{' '}
            </span>
            Established in {establishmentYear}, Ajanta's Salon for He &amp; She provides dedicated styling and treatment spaces for both women and men. We believe in honest consultations, unhurried appointments, and using authentic salon formulations we trust on ourselves.
          </p>

          <div className="home-intro-actions">
            <a href="/about" className="ss-link" onClick={handleLearnMore}>
              <span>Discover Our Story &amp; Philosophy</span>
              <ArrowRight size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
