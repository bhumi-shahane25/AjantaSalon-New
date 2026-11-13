import { ArrowRight, Sparkles } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import ImageWithFallback from './ImageWithFallback'
import './About.css'

export default function About() {
  const { paragraphs } = salonData.about
  const { establishmentYear, experienceYears } = salonData.brand
  const { navigate } = useNavigation()

  // Four authentic interior photographs for the full-width gallery strip (inspired by ss.art4web.co)
  const salonGalleryImages = [
    {
      src: '/images/salon/16.webp',
      alt: "Ajanta's Salon interior mirror stations and styling area",
      caption: 'Salon Interior & Mirror Stations',
    },
    {
      src: '/images/salon/18.webp',
      alt: "Ajanta's Salon styling chairs and hair studio",
      caption: 'Hair Styling & Dressing Section',
    },
    {
      src: '/images/salon/15.webp',
      alt: "Ajanta's Salon private grooming lounge",
      caption: 'Private Treatment Suite',
    },
    {
      src: '/images/salon/19.webp',
      alt: "Ajanta's Salon premium hair wash and spa lounge",
      caption: 'Restorative Hair Spa Lounges',
    },
  ]

  const handleLearnMore = (e) => {
    e.preventDefault()
    navigate('/about')
  }

  return (
    <section id="about-intro" className="ss-about-section" aria-label="About Ajanta's Salon">
      {/* 1. Top Narrative Text (Exact layout and typographic style of ss.art4web.co) */}
      <div className="container">
        <div className="ss-about-top">
          <span className="section-eyebrow">ABOUT THE SALON</span>
          <p className="ss-about-lead">
            <span className="lead-highlight">The moments you deserve only for you.</span>{' '}
            Escape from everyday busy routine and treat your hair, skin and senses with 
            attentive care. Serving men and women in Nashik since {establishmentYear}, 
            Ajanta's Salon brings together premium professional formulations, hygiene standards 
            and experienced craftsmanship into an honest, welcoming sanctuary.
          </p>
        </div>
      </div>

      {/* 2. Full-Width Horizontal Salon Gallery Strip (Inspired by ss.art4web.co .gallery.full-width) */}
      <div className="ss-gallery-strip-wrapper" aria-label="Ajanta's Salon Interior Photography">
        <div className="ss-gallery-strip">
          {salonGalleryImages.map((img, idx) => (
            <div key={idx} className="ss-gallery-item">
              <div className="ss-gallery-img-box">
                <ImageWithFallback
                  src={img.src}
                  alt={img.alt}
                  className="ss-gallery-img"
                  loading="lazy"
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

      {/* 3. Bottom Heritage & Philosophy Block (Inspired by reference bottom section + signature) */}
      <div className="container">
        <div className="ss-about-bottom">
          <div className="ss-founder-quote-box">
            <div className="quote-mark">“</div>
            <p className="founder-quote">
              Since {establishmentYear}, we have dedicated ourselves to giving each individual who walks through our doors personalized attention, unhurried time, and genuine advice. We test and trust every treatment and professional product before recommending it to our clients.
            </p>
            <div className="quote-signature-row">
              <div className="signature-art">Ajanta's Heritage</div>
              <div className="founder-details">
                <span className="founder-name">Ajanta's Salon for He & She</span>
                <span className="founder-role">{experienceYears}+ Years of Trusted Service in Nashik</span>
              </div>
            </div>

            <div className="quote-cta">
              <a href="/about" className="editorial-link" onClick={handleLearnMore}>
                <span>Discover Our Heritage & Story</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="ss-about-pillars">
            <div className="pillar-item">
              <div className="pillar-num">01</div>
              <h4>Complete Unisex Care</h4>
              <p>Dedicated hair, beauty and skin care areas thoughtfully tailored for both men and women.</p>
            </div>
            <div className="pillar-item">
              <div className="pillar-num">02</div>
              <h4>Verified Formulations</h4>
              <p>We work exclusively with trusted salon-grade hair colours, skin peels and restorative products.</p>
            </div>
            <div className="pillar-item">
              <div className="pillar-num">03</div>
              <h4>Academy & Mastery</h4>
              <p>Sharing practical beauty and hair dressing techniques through hands-on foundation training.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
