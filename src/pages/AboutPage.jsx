import { salonData } from '../data/salonData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import About from '../components/About'
import TrustStrip from '../components/TrustStrip'

export default function AboutPage() {
  const { name, establishmentYear, experienceYears } = salonData.brand

  useScrollReveal()

  return (
    <div className="about-page-root page-transition">
      <div className="subpage-mobile-window" aria-hidden="true" />

      {/* Subpage Editorial Banner (#EDC9BD Peach) */}
      <section className="subpage-editorial-banner">
        <div className="ss-inner">
          <span className="section-eyebrow">ESTABLISHED {establishmentYear} &bull; NASHIK</span>
          <h1 className="subpage-title">
            About {name}
          </h1>
          <p className="subpage-subtitle">
            Providing attentive hair, beauty, and grooming care on Sharanpur Road for over {experienceYears} years.
          </p>
        </div>
      </section>

      {/* Trust Credibility Highlights Strip (#6A3332) */}
      <TrustStrip />

      {/* Full About Presentation & Salon Photography (#6A3332) */}
      <About />
    </div>
  )
}
