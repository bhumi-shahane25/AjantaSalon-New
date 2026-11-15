import { ArrowRight } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import ImageWithFallback from './ImageWithFallback'
import './FeaturedServices.css'

export default function FeaturedServices() {
  const { services } = salonData
  const { navigate } = useNavigation()

  // Display only 3 main service categories with single-line descriptions
  const featured = services.slice(0, 3).map((svc) => {
    let shortDesc = svc.summary
    if (svc.id === 'haircuts-styling') {
      shortDesc = 'Precision haircuts, beard grooming and blow-dry styling for he & she.'
    } else if (svc.id === 'hair-treatments-colour') {
      shortDesc = 'Keratin smoothing, dimensional balayage highlights and restorative hair spas.'
    } else if (svc.id === 'skin-facial-care') {
      shortDesc = 'Rejuvenating herbal facials, deep pore cleanups and gentle skin therapy.'
    }
    return { ...svc, shortDesc }
  })

  const handleSelectService = (service) => {
    navigate('/services')
  }

  const handleViewAll = (e) => {
    e.preventDefault()
    navigate('/services')
  }

  return (
    <section className="ss-featured-services-section" aria-label="Featured Salon Services">
      <div className="container">
        {/* Section Header */}
        <div className="featured-services-header text-center reveal">
          <span className="section-eyebrow">WHAT WE OFFER</span>
          <h2 className="featured-services-title">Featured Services</h2>
          <p className="featured-services-subtitle">
            Attentive hair, beauty, and grooming rituals tailored for both women and men.
          </p>
        </div>

        {/* 3 Main Categories with Authentic Photography & Staggered Reveal */}
        <div className="featured-services-grid">
          {featured.map((svc, idx) => (
            <div
              key={svc.id}
              className={`featured-service-item reveal reveal-delay-${idx + 1}`}
              onClick={() => handleSelectService(svc)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSelectService(svc)
              }}
            >
              <div className="featured-service-img-box">
                <ImageWithFallback
                  src={svc.image}
                  alt={svc.imageAlt || svc.title}
                  className="featured-service-img"
                  priority={idx < 3}
                />
              </div>

              <div className="featured-service-content">
                <div className="featured-service-top">
                  <span className="featured-service-num">0{idx + 1}</span>
                  <span className="featured-service-tag">{svc.tag}</span>
                </div>
                <h3 className="featured-service-name">{svc.title}</h3>
                <p className="featured-service-desc">{svc.shortDesc}</p>
                <div className="featured-service-link">
                  <span>Explore Service</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Explore All Services Link */}
        <div className="featured-services-footer text-center reveal reveal-delay-2">
          <a
            href="/services"
            className="btn btn-secondary featured-all-btn"
            onClick={handleViewAll}
          >
            <span>Explore All Services</span>
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
