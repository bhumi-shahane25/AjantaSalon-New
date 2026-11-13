import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import { useScrollReveal } from '../hooks/useScrollReveal'
import About from '../components/About'
import TrustStrip from '../components/TrustStrip'
import Academy from '../components/Academy'

export default function AboutPage() {
  const { navigate } = useNavigation()
  const { name, establishmentYear, experienceYears } = salonData.brand

  useScrollReveal()

  return (
    <div className="about-page-root page-transition">
      {/* Subpage Editorial Banner */}
      <section className="subpage-editorial-banner">
        <div className="container">
          <span className="section-eyebrow">ESTABLISHED {establishmentYear} • NASHIK</span>
          <h1 className="subpage-title">
            About <span className="italic">{name}</span>
          </h1>
          <p className="subpage-subtitle">
            A serene sanctuary dedicated to attentive unisex hair, beauty, and wellness care for over {experienceYears} years.
          </p>
        </div>
      </section>

      {/* Trust Credibility Highlights Strip */}
      <TrustStrip />

      {/* Full About Presentation & Salon Photography */}
      <About />

      {/* Academy Section */}
      <Academy />
    </div>
  )
}
