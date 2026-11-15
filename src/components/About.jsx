import { ArrowRight, Sparkles } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import ImageWithFallback from './ImageWithFallback'
import './About.css'

export default function About() {
  const { establishmentYear, experienceYears } = salonData.brand
  const { navigate } = useNavigation()

  // Four authentic interior photographs showing styling chairs, mirror stations and treatment areas
  const salonGalleryImages = [
    {
      src: '/images/salon/16.webp',
      alt: "Ajanta's Salon styling mirror stations and interior in Nashik",
      caption: 'Styling Stations & Mirrors',
    },
    {
      src: '/images/salon/18.webp',
      alt: "Ajanta's Salon styling chairs and hair studio",
      caption: 'Hair Studio & Chairs',
    },
    {
      src: '/images/salon/15.webp',
      alt: "Ajanta's Salon private grooming area",
      caption: 'Private Grooming Suite',
    },
    {
      src: '/images/salon/19.webp',
      alt: "Ajanta's Salon hair wash and spa stations",
      caption: 'Hair Wash & Spa Area',
    },
  ]

  const handleLearnMore = (e) => {
    e.preventDefault()
    navigate('/about')
  }

  return (
    <section id="about-intro" className="ss-about-section" aria-label="About Ajanta's Salon">
      {/* 1. Top Narrative — Natural, grounded salon introduction */}
      <div className="container">
        <div className="ss-about-top reveal">
          <span className="section-eyebrow">ABOUT AJANTA'S SALON</span>
          <p className="ss-about-lead">
            Established in {establishmentYear} on Sharanpur Road, Ajanta's Salon for He & She 
            provides attentive hair, beauty and skin care for Nashik families. 
            We focus on honest consultations, genuine professional products, and unhurried appointments.
          </p>
        </div>
      </div>

      {/* 2. Authentic Salon Interior Photography Reel */}
      <div className="ss-gallery-strip-wrapper reveal reveal-delay-1" aria-label="Ajanta's Salon Interior Photography">
        <div className="ss-gallery-strip">
          {salonGalleryImages.map((img, idx) => (
            <div key={idx} className="ss-gallery-item">
              <div className="ss-gallery-img-box">
                <ImageWithFallback
                  src={img.src}
                  alt={img.alt}
                  className="ss-gallery-img"
                  priority={true}
                />
              </div>
              <div className="ss-gallery-meta">
                <span className="photo-num">0{idx + 1}</span>
                <span className="photo-caption">{img.caption}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Bottom Heritage & Practical Highlights */}
      <div className="container">
        <div className="ss-about-bottom">
          <div className="ss-founder-quote-box reveal">
            <p className="founder-quote">
              “Every client deserves honest advice, attentive time, and care that actually suits their hair texture and skin tone. We only use professional products we trust on ourselves.”
            </p>
            <div className="quote-signature-row">
              <span className="founder-name">Ajanta's Salon for He & She</span>
              <span className="founder-role">{experienceYears}+ Years Serving Nashik &bull; Sharanpur Road</span>
            </div>

            <div className="quote-cta">
              <a
                href="/contact"
                className="editorial-link"
                onClick={(e) => {
                  e.preventDefault()
                  navigate('/contact', { scrollTo: 'appointment' })
                }}
              >
                <span>Schedule a Consultation</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="ss-about-pillars reveal reveal-delay-2">
            <div className="pillar-item">
              <span className="pillar-num">01</span>
              <h4>Unisex Styling Spaces</h4>
              <p>Thoughtfully arranged styling, wash, and treatment areas designed for the comfort of both women and men.</p>
            </div>
            <div className="pillar-item">
              <span className="pillar-num">02</span>
              <h4>Genuine Products</h4>
              <p>Directly sourced salon formulations from trusted brands including L’Oréal Professionnel, Matrix and Lotus Professional.</p>
            </div>
            <div className="pillar-item">
              <span className="pillar-num">03</span>
              <h4>Practical Academy</h4>
              <p>Hands-on foundation training in haircutting, bridal makeup and skin treatments for aspiring salon professionals.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
