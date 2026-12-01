import { useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import ImageWithFallback from './ImageWithFallback'
import './About.css'

export default function About() {
  const { establishmentYear, experienceYears } = salonData.brand
  const { paragraphs } = salonData.about
  const { navigate } = useNavigation()
  const stripRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const dragState = useRef({ startX: 0, scrollLeft: 0 })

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

  const handleMouseDown = (e) => {
    if (!stripRef.current) return
    setIsDragging(true)
    dragState.current = {
      startX: e.pageX - stripRef.current.offsetLeft,
      scrollLeft: stripRef.current.scrollLeft,
    }
  }

  const handleMouseMove = (e) => {
    if (!isDragging || !stripRef.current) return
    e.preventDefault()
    const x = e.pageX - stripRef.current.offsetLeft
    stripRef.current.scrollLeft = dragState.current.scrollLeft - (x - dragState.current.startX) * 1.2
  }

  const stopDragging = () => setIsDragging(false)

  return (
    <section id="about-intro" className="ss-about-section" aria-label="About Ajanta's Salon">
      {/* 1. Top Narrative (Reference uppercase serif lead + clean body) */}
      <div className="ss-inner ss-about-top reveal">
        <span className="ss-about-eyebrow">{salonData.about.tag}</span>
        <p className="ss-about-lead">
          <span className="editorial-lead">
            {salonData.about.heading}{' '}
          </span>
          {paragraphs[0]}
        </p>
        <p className="ss-about-body">{paragraphs[1]}</p>
        <p className="ss-about-body">{paragraphs[2]}</p>
      </div>

      {/* 2. Draggable Horizontal Salon Interior Photography Strip */}
      <div
        ref={stripRef}
        className={`ss-gallery-strip-wrapper reveal reveal-delay-1 ${isDragging ? 'down' : ''}`}
        aria-label="Ajanta's Salon Interior Photography"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
      >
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
                <span className="photo-num">0{idx + 1}.</span>
                <span className="photo-caption">{img.caption}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Quote + Framed Portrait Card + 3 Editorial Pillars */}
      <div className="ss-inner ss-about-bottom-wrap">
        <div className="ss-about-bottom reveal reveal-delay-1">
          <div className="ss-founder-quote-box">
            <p className="founder-quote">
              “Every client deserves honest advice, attentive time, and care that actually suits their hair texture and skin tone. We only use professional products we trust on ourselves.”
            </p>
            <div className="quote-cta">
              <a
                href="/contact"
                className="ss-link"
                onClick={(e) => {
                  e.preventDefault()
                  navigate('/contact', { scrollTo: 'appointment' })
                }}
              >
                <span>Schedule a Consultation</span>
                <ArrowRight size={12} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="ss-founder-card">
            <div className="ss-founder-avatar">
              <ImageWithFallback
                src={salonData.about.images.secondary}
                alt={salonData.about.images.secondaryAlt}
                objectPosition="center top"
              />
            </div>
            <div className="ss-founder-meta">
              <span className="founder-card-name">AJANTA'S SALON</span>
              <span className="founder-card-role">{experienceYears}+ YEARS &bull; NASHIK</span>
            </div>
          </div>
        </div>

        <div className="ss-about-pillars reveal reveal-delay-2">
          <div className="pillar-item">
            <span className="pillar-num">01</span>
            <div>
              <h4>Unisex Styling Spaces</h4>
              <p>Thoughtfully arranged styling, wash, and treatment areas designed for the comfort of both women and men.</p>
            </div>
          </div>
          <div className="pillar-item">
            <span className="pillar-num">02</span>
            <div>
              <h4>Genuine Products</h4>
              <p>Directly sourced salon formulations from trusted brands including L’Oréal Professionnel, Matrix and Lotus Professional.</p>
            </div>
          </div>
          <div className="pillar-item">
            <span className="pillar-num">03</span>
            <div>
              <h4>Practical Academy</h4>
              <p>Hands-on foundation training in haircutting, bridal makeup and skin treatments for aspiring salon professionals.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
